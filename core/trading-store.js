import { journalData } from "../journal-trading/journal-data.js";
import { tradingData } from "../pertumbuhan-akun/trading-data.js";

const KEYS = {
  trades: "chokyPinky.trades.v2",
  growth: "chokyPinky.growth.v2",
  ui: "chokyPinky.ui.v1"
};

function read(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.warn("Choky Pinky: data lokal tidak dapat dibaca", error);
    return fallback;
  }
}
function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error("Choky Pinky: penyimpanan gagal", error);
    window.dispatchEvent(new CustomEvent("cp:storage-error"));
    return false;
  }
}

// Kurs USD/IDR otomatis dari Frankfurter (diambil setiap halaman dibuka).
// Disimpan di perangkat sebagai cadangan bila layanan atau internet bermasalah.
const FX_KEY = "chokyPinky.fx.v1";
let fxRates = read(FX_KEY, {});   // { "YYYY-MM-DD": kurs }

// Kurs pada tanggal transaksi (atau hari kerja terakhir sebelumnya), agar riwayat tidak berubah-ubah.
export function autoRate(date) {
  const days = Object.keys(fxRates).sort().filter(day => day <= String(date || "9999-12-31").slice(0, 10));
  return days.length ? fxRates[days[days.length - 1]] : 0;
}

export function getKursInfo() {
  const days = Object.keys(fxRates).sort();
  const date = days[days.length - 1];
  return date
    ? { rate: fxRates[date], date }
    : { rate: Number(journalData.settings?.kursUsdIdr) || 18440, date: null };
}

async function refreshRates() {
  const dates = getTrades().map(t => String(t.date || "").slice(0, 10)).filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort();
  const start = new Date();
  if (dates.length && new Date(dates[0]) < start) start.setTime(new Date(dates[0]).getTime());
  start.setDate(start.getDate() - 10);
  try {
    const response = await fetch(`https://api.frankfurter.dev/v1/${start.toISOString().slice(0, 10)}..?base=USD&symbols=IDR`, { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const fresh = {};
    for (const [day, value] of Object.entries(data.rates || {})) {
      if (Number(value.IDR) > 0) fresh[day] = Number(value.IDR);
    }
    if (!Object.keys(fresh).length) return;
    fxRates = { ...fxRates, ...fresh };
    write(FX_KEY, fxRates);
    window.dispatchEvent(new CustomEvent("cp:trades-updated"));
  } catch (error) {
    console.warn("Choky Pinky: kurs otomatis gagal diambil, memakai kurs cadangan", error);
  }
}

// P/L dihitung otomatis dalam Rupiah dari pips dan lot.
// Akun cent  : lot 0.01, 10 pips XAUUSD = 1 USC (0,01 USD).
// Akun standar: lot 0.01, 10 pips XAUUSD = 1 USD.
export function hitungPnl(pips, lot, rate) {
  const settings = journalData.settings || {};
  const cent = settings.accountType === "cent";
  const lotPakai = Number(lot) || Number(settings.defaultLot) || 0.01;
  const kurs = Number(rate) || getKursInfo().rate;
  const nilai = (Number(pips) || 0) / 10 * (lotPakai / 0.01); // USC bila cent, USD bila standar
  const usd = cent ? nilai / 100 : nilai;
  return { lot: lotPakai, usc: cent ? nilai : nilai * 100, idr: Math.round(usd * kurs) };
}

function withPnl(trade) {
  const settings = journalData.settings || {};
  const pips = Number(trade.pips) || 0;
  const rate = Number(trade.kurs) || autoRate(trade.date) || Number(settings.kursUsdIdr) || 18440;
  const { lot, usc, idr } = hitungPnl(pips, trade.lot, rate);
  return {
    ...trade,
    lot,
    pips,
    result: trade.result || (pips > 0 ? "WIN" : pips < 0 ? "LOSS" : "BE"),
    usc,
    pnl: idr
  };
}

// Zona yang selesai (TP / SL / DONE) otomatis menjadi Riwayat Transaksi.
// Tidak disimpan terpisah: selalu dibaca dari zones di journal-data.js.
function zoneTrades(existing) {
  const recorded = new Set(existing.flatMap(t => [t?.zoneId, t?.id]).filter(Boolean));
  return (journalData.zones || []).flatMap(zone => {
    const status = String(zone?.status || "").toUpperCase();
    if (!["TP", "SL", "DONE"].includes(status) || recorded.has(zone.id)) return [];
    let pips = Number(zone.pips) || 0;
    if (status === "TP") pips = Math.abs(pips);
    if (status === "SL") pips = -Math.abs(pips);
    return [{
      id: zone.id,
      zoneId: zone.id,
      fromZone: true,
      date: zone.closeDate || zone.date,
      direction: zone.direction,
      pips,
      lot: zone.lot,
      kurs: zone.kurs,
      riskPercent: zone.riskPercent,
      setup: zone.setup,
      note: zone.note,
      result: status === "TP" ? "WIN" : status === "SL" ? "LOSS" : undefined
    }];
  });
}

export function getTrades() {
  const saved = read(KEYS.trades, null);
  const trades = Array.isArray(saved) ? saved : [...(journalData.trades || [])];
  // Transaksi sebelum tanggal mulai tidak dihitung.
  return [...trades, ...zoneTrades(trades.filter(Boolean))]
    .filter(trade => trade && String(trade.date || "") >= (tradingData.startDate || ""))
    .map(withPnl);
}
export function saveTrades(trades) {
  const ok = write(KEYS.trades, trades.filter(trade => !trade?.fromZone));
  if (ok) window.dispatchEvent(new CustomEvent("cp:trades-updated"));
  return ok;
}
export function getGrowthSettings() {
  // Konfigurasi Growth dikendalikan langsung dari pertumbuhan-akun/trading-data.js.
  return { ...(tradingData.growthSettings || {}), initialBalance: Number(tradingData.growthSettings?.initialBalance ?? tradingData.initialBalance) || 0 };
}
export function saveGrowthSettings() {
  // Pengaturan Growth sengaja tidak disimpan dari website. Edit trading-data.js.
  return false;
}
export function getUiSettings() { return read(KEYS.ui, { theme: "dark", compactSidebar: false }); }
export function saveUiSettings(settings) { return write(KEYS.ui, settings); }
export function getSeedGrowthTransactions() { return (tradingData.transactions || []).filter(item => String(item?.date || "") >= (tradingData.startDate || "")); }

refreshRates();
