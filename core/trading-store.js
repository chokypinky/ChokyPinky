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

export function getTrades() {
  const saved = read(KEYS.trades, null);
  return Array.isArray(saved) ? saved : [...(journalData.trades || [])];
}
export function saveTrades(trades) {
  const ok = write(KEYS.trades, trades);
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
export function getSeedGrowthTransactions() { return [...(tradingData.transactions || [])]; }
