import { journalData } from "./journal-data.js";
import { getTradingAccountSnapshot } from "../pertumbuhan-akun/trading.js";
import { tradingData } from "../pertumbuhan-akun/trading-data.js";
import { getTrades as getStoredTrades, saveTrades, getKursInfo, hitungPnl, autoRate } from "../core/trading-store.js";

const $ = id => document.getElementById(id);

const settings = journalData.settings || {};

const currency = "IDR";
const maxSL = Number(settings.maxDailyStopLoss) || 3;
const maxRisk = Number(settings.maxRiskPerTrade) || 1;
const dailyLimitPercent = Number(tradingData.growthSettings?.dailyLossLimit) || Number(settings.dailyLossLimitPercent) || 3;

let filters = {
  search: "",
  direction: "ALL",
  result: "ALL",
  period: "ALL"
};

let zoneTab = "ACTIVE";

// Tampilan daftar zona saja (pagination & filter). Data zona tidak diubah.
const PAGE_SIZES = [5, 10];
const PAGE_SIZE_KEY = "cp:zone-page-size";
const zonePages = { ACTIVE: 1, HISTORY: 1 };
let zoneDirection = "ALL";
let zonePageSize = readPageSize();

function readPageSize() {
  try {
    const saved = Number(localStorage.getItem(PAGE_SIZE_KEY));
    return PAGE_SIZES.includes(saved) ? saved : PAGE_SIZES[0];
  } catch {
    return PAGE_SIZES[0];
  }
}
let eventsBound = false;

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function number(value) {
  const result = Number(value);
  return Number.isFinite(result) ? result : 0;
}

function fmt(value, digits = 2) {
  return new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: digits
  }).format(number(value));
}

function money(value) {
  try {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency,
      maximumFractionDigits: 0
    }).format(number(value));
  } catch {
    return `${fmt(value)} ${currency}`;
  }
}

function getToday() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: settings.timeZone || "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());
}

function dateLabel(value) {
  if (!value) return "—";

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return escapeHTML(value);
  }

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(date);
}

function getTrades() {
  return getStoredTrades()
    .filter(Boolean)
    .map(trade => ({
      ...trade,
      direction: String(trade.direction || "").toUpperCase(),
      result: String(trade.result || "").toUpperCase(),
      pnl: number(trade.pnl),
      pips: number(trade.pips),
      riskPercent: number(trade.riskPercent)
    }))
    .filter(trade =>
      ["BUY", "SELL"].includes(trade.direction) &&
      ["WIN", "LOSS", "BE"].includes(trade.result) &&
      trade.date
    )
    .sort((a, b) =>
      String(a.closeDate || a.date).localeCompare(
        String(b.closeDate || b.date)
      )
    );
}

function getStats(trades) {
  const wins = trades.filter(t => t.result === "WIN");
  const losses = trades.filter(t => t.result === "LOSS");
  const breakeven = trades.filter(t => t.result === "BE");

  const grossProfit = wins.reduce(
    (sum, trade) => sum + Math.max(0, trade.pnl),
    0
  );

  const grossLoss = losses.reduce(
    (sum, trade) => sum + Math.abs(Math.min(0, trade.pnl)),
    0
  );

  const totalPnl = trades.reduce(
    (sum, trade) => sum + trade.pnl,
    0
  );

  const totalPips = trades.reduce(
    (sum, trade) => sum + trade.pips,
    0
  );

  const profitFactor = grossLoss > 0
    ? grossProfit / grossLoss
    : grossProfit > 0
      ? Infinity
      : 0;

  const best = [...trades].sort((a, b) => b.pnl - a.pnl)[0] || null;
  const worst = [...trades].sort((a, b) => a.pnl - b.pnl)[0] || null;
  const averageWin = wins.length ? grossProfit / wins.length : 0;
  const averageLoss = losses.length ? grossLoss / losses.length : 0;
  const rewardRisk = averageLoss > 0 ? averageWin / averageLoss : 0;
  const setupTotals = new Map();
  const weekdayTotals = new Map();
  trades.forEach(trade => {
    const setup = String(trade.setup || "Tanpa setup").trim();
    setupTotals.set(setup, (setupTotals.get(setup) || 0) + trade.pnl);
    const date = new Date(`${trade.closeDate || trade.date}T00:00:00`);
    const weekday = Number.isNaN(date.getTime()) ? "Tidak diketahui" : new Intl.DateTimeFormat("id-ID", { weekday: "long" }).format(date);
    weekdayTotals.set(weekday, (weekdayTotals.get(weekday) || 0) + trade.pnl);
  });
  const bestSetup = [...setupTotals].sort((a,b) => b[1]-a[1])[0];
  const bestWeekday = [...weekdayTotals].sort((a,b) => b[1]-a[1])[0];
  const mistakeCounts = new Map();
  trades.map(t => String(t.mistake || "").trim()).filter(Boolean).forEach(m => mistakeCounts.set(m, (mistakeCounts.get(m) || 0) + 1));
  const commonMistake = [...mistakeCounts].sort((a,b) => b[1]-a[1])[0];

  return {
    total: trades.length,
    wins: wins.length,
    losses: losses.length,
    breakeven: breakeven.length,
    winRate: trades.length
      ? wins.length / trades.length * 100
      : 0,
    grossProfit,
    grossLoss,
    totalPnl,
    totalPips,
    profitFactor,
    averageWin,
    averageLoss,
    rewardRisk,
    bestSetup,
    bestWeekday,
    commonMistake,
    best,
    worst
  };
}

function renderOverview() {
  const trades = getTrades();
  const stats = getStats(trades);

  const cards = [
    {
      label: "TOTAL TRADES",
      value: stats.total,
      note: "Jumlah transaksi selesai"
    },
    {
      label: "WIN RATE",
      value: `${fmt(stats.winRate)}%`,
      note: "Persentase kemenangan"
    },
    {
      label: "WIN",
      value: stats.wins,
      note: "Transaksi profit"
    },
    {
      label: "LOSS",
      value: stats.losses,
      note: "Transaksi rugi"
    },
    {
      label: "BREAKEVEN",
      value: stats.breakeven,
      note: "Transaksi impas"
    },
    {
      label: "TOTAL PIPS",
      value: `${stats.totalPips > 0 ? "+" : ""}${fmt(stats.totalPips)}`,
      note: "Akumulasi pips"
    },
    {
      label: "NET PROFIT / LOSS",
      value: money(stats.totalPnl),
      note: "Hasil bersih transaksi"
    },
    {
      label: "PROFIT FACTOR",
      value: stats.profitFactor === Infinity
        ? "∞"
        : fmt(stats.profitFactor),
      note: "Gross profit ÷ gross loss"
    },
    { label: "AVERAGE WIN", value: money(stats.averageWin), note: "Rata-rata transaksi profit" },
    { label: "AVERAGE LOSS", value: money(stats.averageLoss), note: "Rata-rata nilai kerugian" },
    { label: "RISK : REWARD", value: stats.rewardRisk ? `1 : ${fmt(stats.rewardRisk)}` : "—", note: "Average win ÷ average loss" },
    { label: "MAX DRAWDOWN", value: money(getDrawdown(trades)), note: "Penurunan puncak ke lembah" },
    { label: "SETUP TERBAIK", value: stats.bestSetup ? escapeHTML(stats.bestSetup[0]) : "—", note: stats.bestSetup ? money(stats.bestSetup[1]) : "Belum tersedia" },
    { label: "HARI TERBAIK", value: stats.bestWeekday ? escapeHTML(stats.bestWeekday[0]) : "—", note: stats.bestWeekday ? money(stats.bestWeekday[1]) : "Belum tersedia" },
    { label: "KESALAHAN TERULANG", value: stats.commonMistake ? escapeHTML(stats.commonMistake[0]) : "—", note: stats.commonMistake ? `${stats.commonMistake[1]} kali tercatat` : "Belum ada catatan kesalahan" }
  ];

  $("journalOverview").innerHTML = cards.map(card => `
    <article class="journal-stat-card">
      <span>${card.label}</span>
      <strong>${card.value}</strong>
      <small>${card.note}</small>
    </article>
  `).join("");

  $("journalBestWorst").innerHTML = `
    <article class="journal-highlight-card positive">
      <span>BEST TRADE</span>
      <strong>${stats.best ? money(stats.best.pnl) : "—"}</strong>
      <small>
        ${stats.best
          ? `${escapeHTML(stats.best.direction)} • ${dateLabel(stats.best.closeDate || stats.best.date)}`
          : "Belum ada transaksi"}
      </small>
    </article>

    <article class="journal-highlight-card negative">
      <span>WORST TRADE</span>
      <strong>${stats.worst ? money(stats.worst.pnl) : "—"}</strong>
      <small>
        ${stats.worst
          ? `${escapeHTML(stats.worst.direction)} • ${dateLabel(stats.worst.closeDate || stats.worst.date)}`
          : "Belum ada transaksi"}
      </small>
    </article>
  `;

  $("journalTradeCount").textContent =
    `${stats.total} TRANSAKSI`;
}

function getWeekStart(dateString) {
  const parts = String(dateString || "").split("-").map(Number);

  if (
    parts.length !== 3 ||
    parts.some(value => !Number.isFinite(value))
  ) {
    return null;
  }

  const [year, month, day] = parts;
  const date = new Date(year, month - 1, day);

  if (Number.isNaN(date.getTime())) return null;

  date.setDate(date.getDate() - ((date.getDay() + 6) % 7));

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");
}

function filteredTrades() {
  let trades = getTrades();

  if (filters.period !== "ALL") {
    const today = getToday();
    const month = today.slice(0, 7);
    const weekStart = getWeekStart(today);

    trades = trades.filter(trade => {
      const date = trade.closeDate || trade.date;

      if (filters.period === "TODAY") {
        return date === today;
      }

      if (filters.period === "MONTH") {
        return date.slice(0, 7) === month;
      }

      if (filters.period === "WEEK") {
        return weekStart &&
          date >= weekStart &&
          date <= today;
      }

      return true;
    });
  }

  if (filters.direction !== "ALL") {
    trades = trades.filter(
      trade => trade.direction === filters.direction
    );
  }

  if (filters.result !== "ALL") {
    trades = trades.filter(
      trade => trade.result === filters.result
    );
  }

  if (filters.search) {
    const query = filters.search.toLowerCase();

    trades = trades.filter(trade =>
      [
        trade.id,
        trade.symbol,
        trade.direction,
        trade.setup,
        trade.session,
        trade.note
      ].some(value =>
        String(value || "").toLowerCase().includes(query)
      )
    );
  }

  return trades.reverse();
}

// Riwayat transaksi ditampilkan per halaman seperti buku. Halaman 1 = transaksi terbaru.
const TRADES_PER_PAGE = 20;
let tradePage = 1;

function renderTrades() {
  const trades = filteredTrades();
  const totalPages = Math.max(1, Math.ceil(trades.length / TRADES_PER_PAGE));
  tradePage = Math.min(Math.max(1, tradePage), totalPages);
  const start = (tradePage - 1) * TRADES_PER_PAGE;
  const visible = trades.slice(start, start + TRADES_PER_PAGE);

  $("journalTradePager").innerHTML = trades.length ? `
    <div class="zone-footer">
      <p class="zone-summary">Menampilkan ${start + 1}–${start + visible.length} dari ${trades.length} transaksi</p>
      ${zonePagination(tradePage, totalPages, "data-trade-page", "Halaman riwayat transaksi")}
    </div>
  ` : "";

  $("journalTradeRows").innerHTML = trades.length
    ? visible.map(trade => `
      <tr>
        <td>${dateLabel(trade.closeDate || trade.date)}</td>

        <td>
          <span class="journal-direction ${trade.direction.toLowerCase()}">
            ${escapeHTML(trade.direction)}
          </span>
          <small class="journal-sub">
            ${escapeHTML(trade.symbol || "XAUUSD")}
          </small>
        </td>

        <td>
          ${trade.entry ? fmt(trade.entry) : "—"} / ${trade.exit ? fmt(trade.exit) : "—"}
        </td>

        <td>
          ${trade.stopLoss ? fmt(trade.stopLoss) : "—"} / ${trade.takeProfit ? fmt(trade.takeProfit) : "—"}
        </td>

        <td>${fmt(trade.lot)}</td>

        <td>
          <span class="journal-badge ${trade.result.toLowerCase()}">
            ${trade.result}
          </span>
        </td>

        <td class="${trade.pips >= 0 ? "positive-text" : "negative-text"}">
          ${trade.pips > 0 ? "+" : ""}${fmt(trade.pips)}
        </td>

        <td class="${trade.pnl >= 0 ? "positive-text" : "negative-text"}">
          ${money(trade.pnl)}
          <small class="journal-sub">${fmt(trade.usc)} USC</small>
        </td>

        <td>${fmt(trade.riskPercent)}%</td>
      </tr>

      ${(trade.setup || trade.note) ? `
        <tr class="journal-note-row">
          <td colspan="9">
            ${trade.setup ? `<strong>${escapeHTML(trade.setup)}</strong>` : ""}
            ${trade.note ? ` — ${escapeHTML(trade.note)}` : ""}
            ${trade.entryReason ? `<br><small>Alasan: ${escapeHTML(trade.entryReason)}</small>` : ""}
            ${trade.psychology ? `<br><small>Psikologi: ${escapeHTML(trade.psychology)}</small>` : ""}
            ${trade.mistake ? `<br><small>Kesalahan: ${escapeHTML(trade.mistake)}</small>` : ""}
            ${trade.review ? `<br><small>Evaluasi: ${escapeHTML(trade.review)}</small>` : ""}
          </td>
        </tr>
      ` : ""}
    `).join("")
    : `
      <tr>
        <td colspan="9" class="journal-no-data">
          Belum ada transaksi yang cocok.
        </td>
      </tr>
    `;

  $("journalTradeCount").textContent =
    `${trades.length} TRANSAKSI`;
}

function groupTrades(trades, mode) {
  const groups = new Map();

  trades.forEach(trade => {
    const date = trade.closeDate || trade.date;

    if (!date) return;

    let key = date;

    if (mode === "week") {
      key = getWeekStart(date);
    }

    if (mode === "month") {
      key = date.slice(0, 7);
    }

    if (!key) return;

    groups.set(
      key,
      (groups.get(key) || 0) + trade.pnl
    );
  });

  return [...groups.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-10)
    .map(([label, value]) => ({
      label: mode === "week"
        ? dateLabel(label)
        : label,
      value
    }));
}

function drawChart(canvasId, emptyId, data) {
  const canvas = $(canvasId);
  const empty = $(emptyId);

  if (!canvas || !empty) return;

  const width = Math.max(
    260,
    Math.floor(canvas.clientWidth || 400)
  );

  const height = 210;
  const ratio = window.devicePixelRatio || 1;

  canvas.width = width * ratio;
  canvas.height = height * ratio;

  const ctx = canvas.getContext("2d");

  if (!ctx) return;

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);

  empty.hidden = data.length > 0;

  if (!data.length) return;

  const pad = {
    left: 38,
    right: 12,
    top: 22,
    bottom: 43
  };

  const chartHeight = height - pad.top - pad.bottom;
  const middle = pad.top + chartHeight / 2;

  const maxValue = Math.max(
    1,
    ...data.map(item => Math.abs(item.value))
  );

  const scale = (chartHeight / 2 - 10) / maxValue;
  const slot = (width - pad.left - pad.right) / data.length;
  const barWidth = Math.min(30, slot * 0.55);

  ctx.strokeStyle = "rgba(255,255,255,.16)";
  ctx.beginPath();
  ctx.moveTo(pad.left, middle);
  ctx.lineTo(width - pad.right, middle);
  ctx.stroke();

  data.forEach((item, index) => {
    const x = pad.left +
      index * slot +
      (slot - barWidth) / 2;

    const barHeight = Math.abs(item.value) * scale;

    const y = item.value >= 0
      ? middle - barHeight
      : middle;

    ctx.fillStyle = item.value >= 0
      ? "#54c99a"
      : "#e47d82";

    ctx.fillRect(
      x,
      y,
      barWidth,
      Math.max(2, barHeight)
    );

    ctx.fillStyle = "#b6bac4";
    ctx.font = "10px sans-serif";
    ctx.textAlign = "center";

    ctx.fillText(
      new Intl.NumberFormat("id-ID", { notation: "compact", maximumFractionDigits: 1 }).format(item.value),
      x + barWidth / 2,
      item.value >= 0
        ? y - 6
        : y + barHeight + 12
    );

    ctx.save();

    ctx.translate(
      x + barWidth / 2,
      height - 7
    );

    ctx.rotate(-0.35);
    ctx.fillStyle = "#9298a5";
    ctx.fillText(item.label, 0, 0);

    ctx.restore();
  });
}

function renderCharts() {
  const trades = getTrades();

  drawChart(
    "journalDailyChart",
    "journalDailyEmpty",
    groupTrades(trades, "day")
  );

  drawChart(
    "journalWeeklyChart",
    "journalWeeklyEmpty",
    groupTrades(trades, "week")
  );

  drawChart(
    "journalMonthlyChart",
    "journalMonthlyEmpty",
    groupTrades(trades, "month")
  );
}

function zoneGroup(zone) {
  const status = String(zone.status || "").toUpperCase();
  if (status === "ACTIVE") return "ACTIVE";
  return ["TP", "DONE", "SL"].includes(status) ? "HISTORY" : null;
}

function zoneCard(zone) {
  const direction = String(zone.direction || "").toUpperCase();
  const status = String(zone.status || "").toUpperCase();
  const directionClass = direction === "BUY" ? "buy" : direction === "SELL" ? "sell" : "";
  const statusClass = status.toLowerCase();
  const hasTp = zone.takeProfit !== null && zone.takeProfit !== undefined && zone.takeProfit !== "";

  // Zona aktif: estimasi risiko dari entry terjauh ke SL. Zona selesai: hasil dari pips.
  const entry = Number(direction === "BUY" ? zone.entryHigh : zone.entryLow);
  const slPips = Math.round(Math.abs(entry - Number(zone.stopLoss)) * 10);
  let pips = Number(zone.pips) || 0;
  if (status === "TP") pips = Math.abs(pips);
  if (status === "SL") pips = -Math.abs(pips);
  const hasil = hitungPnl(status === "ACTIVE" ? slPips : pips, zone.lot, zone.kurs || (status === "ACTIVE" ? 0 : autoRate(zone.closeDate || zone.date)));
  const hasilLabel = status === "ACTIVE" ? `Risiko SL (${fmt(slPips)} pips)` : `Hasil (${fmt(pips)} pips)`;
  const hasilClass = status === "ACTIVE" ? "" : hasil.idr > 0 ? "positive-text" : hasil.idr < 0 ? "negative-text" : "";

  return `
    <li class="journal-zone-card ${directionClass}">
      <div class="zone-head">
        <span class="journal-direction ${directionClass}">${escapeHTML(direction || "—")}</span>
        <span class="zone-pair">${escapeHTML(zone.symbol || zone.pair || "XAUUSD")}</span>
        <span class="journal-badge ${escapeHTML(statusClass)}">${escapeHTML(status || "—")}</span>
        ${zone.date ? `<span class="zone-date">${dateLabel(zone.date)}${zone.closeDate && zone.closeDate !== zone.date ? ` – ${dateLabel(zone.closeDate)}` : ""}</span>` : ""}
      </div>
      <div class="zone-area">
        <span class="zone-label">Area harga</span>
        <strong class="journal-zone-range">${fmt(zone.entryLow)}–${fmt(zone.entryHigh)}</strong>
      </div>
      <div class="zone-levels">
        <span><span class="zone-label">Stop loss</span><strong class="negative-text">${fmt(zone.stopLoss)}</strong></span>
        ${hasTp ? `<span><span class="zone-label">Take profit</span><strong class="positive-text">${fmt(zone.takeProfit)}</strong></span>` : ""}
      </div>
      <div class="zone-lot">
        <span class="zone-label">Lot</span>
        <strong>${fmt(hasil.lot)}</strong>
      </div>
      <div class="zone-result">
        <span class="zone-label">${hasilLabel}</span>
        <strong class="${hasilClass}">${money(hasil.idr)}</strong>
        <small>${fmt(hasil.usc)} USC</small>
      </div>
      ${zone.note ? `<p class="journal-zone-note">${escapeHTML(zone.note)}</p>` : ""}
    </li>
  `;
}

// Nomor halaman ringkas: maksimal 7 kotak, mis. 1 … 4 5 6 … 12
function pageNumbers(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 4) return [1, 2, 3, 4, 5, "…", total];
  if (current >= total - 3) return [1, "…", total - 4, total - 3, total - 2, total - 1, total];
  return [1, "…", current - 1, current, current + 1, "…", total];
}

function zonePagination(current, total, attr = "data-zone-page", label = "Halaman zona") {
  if (total <= 1) return "";

  return `
    <nav class="zone-pagination" aria-label="${label}">
      <button type="button" class="zone-prev" ${attr}="${current - 1}" ${current === 1 ? "disabled" : ""}>Sebelumnya</button>
      <div class="zone-pages">
        ${pageNumbers(current, total).map(page => page === "…"
          ? `<span class="zone-gap">…</span>`
          : `<button type="button" ${attr}="${page}" aria-label="Halaman ${page}" ${page === current ? `class="active" aria-current="page"` : ""}>${page}</button>`
        ).join("")}
      </div>
      <button type="button" class="zone-next" ${attr}="${current + 1}" ${current === total ? "disabled" : ""}>Berikutnya</button>
    </nav>
  `;
}

function renderZones() {
  const container = $("journalZones");
  if (!container) return;

  const zones = (Array.isArray(journalData.zones) ? journalData.zones : [])
    .filter(Boolean)
    .sort((a, b) =>
      String(b.date || "").localeCompare(String(a.date || ""))
    );

  // Jumlah zona pada tombol tab
  document.querySelectorAll("[data-journal-zone]").forEach(tab => {
    const group = tab.dataset.journalZone;
    const label = group === "ACTIVE" ? "Zona Aktif" : "Riwayat Zona";
    tab.innerHTML = `${label} <span class="zone-count">${zones.filter(z => zoneGroup(z) === group).length}</span>`;
    tab.setAttribute("aria-pressed", String(group === zoneTab));
  });

  const inTab = zones.filter(zone => zoneGroup(zone) === zoneTab);
  const filtered = zoneDirection === "ALL"
    ? inTab
    : inTab.filter(zone => String(zone.direction || "").toUpperCase() === zoneDirection);

  const totalPages = Math.max(1, Math.ceil(filtered.length / zonePageSize));
  const page = Math.min(Math.max(1, zonePages[zoneTab]), totalPages);
  zonePages[zoneTab] = page;

  const start = (page - 1) * zonePageSize;
  const visible = filtered.slice(start, start + zonePageSize);
  const noun = zoneTab === "ACTIVE" ? "zona" : "riwayat zona";

  const emptyTitle = inTab.length
    ? `Tidak ada ${noun} ${zoneDirection}`
    : zoneTab === "ACTIVE" ? "Belum Ada Zona Aktif" : "Belum Ada Riwayat Zona";
  const emptyText = inTab.length
    ? "Pilih Semua untuk melihat zona lainnya."
    : zoneTab === "ACTIVE" ? "Zona baru akan tampil di sini." : "Zona yang sudah TP, SL, atau selesai akan tampil di sini.";

  container.innerHTML = `
    <div class="zone-toolbar">
      <div class="zone-filter" role="group" aria-label="Filter arah zona">
        ${[["ALL", "Semua"], ["BUY", "BUY"], ["SELL", "SELL"]].map(([value, label]) =>
          `<button type="button" data-zone-direction="${value}" class="${value.toLowerCase()}${value === zoneDirection ? " active" : ""}" aria-pressed="${value === zoneDirection}">${label}</button>`
        ).join("")}
      </div>
      <label class="zone-size">
        Per halaman
        <select data-zone-size>
          ${PAGE_SIZES.map(size => `<option value="${size}" ${size === zonePageSize ? "selected" : ""}>${size}</option>`).join("")}
        </select>
      </label>
    </div>

    ${visible.length
      ? `<ul class="journal-zone-list">${visible.map(zoneCard).join("")}</ul>`
      : `<div class="journal-empty"><h3>${emptyTitle}</h3><p>${emptyText}</p></div>`}

    ${filtered.length ? `
      <div class="zone-footer">
        <p class="zone-summary" aria-live="polite">Menampilkan ${start + 1}–${start + visible.length} dari ${filtered.length} ${noun}</p>
        ${zonePagination(page, totalPages)}
      </div>
    ` : ""}
  `;
}

// Satu listener untuk semua kontrol di dalam daftar zona (isinya dirender ulang).
function bindZoneControls() {
  const container = $("journalZones");
  if (!container) return;

  container.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button || button.disabled) return;

    let focusSelector;
    if (button.dataset.zonePage) {
      zonePages[zoneTab] = Number(button.dataset.zonePage);
      focusSelector = ".zone-pages .active";
    } else if (button.dataset.zoneDirection) {
      zoneDirection = button.dataset.zoneDirection;
      zonePages.ACTIVE = zonePages.HISTORY = 1;
      focusSelector = `[data-zone-direction="${zoneDirection}"]`;
    } else {
      return;
    }

    renderZones();
    container.querySelector(focusSelector)?.focus({ preventScroll: true });

    // Bila awal daftar sudah terlewat di layar, kembali ke atas panel.
    const panel = container.closest(".journal-panel");
    if (panel && panel.getBoundingClientRect().top < 0) panel.scrollIntoView({ block: "start" });
  });

  container.addEventListener("change", event => {
    if (!event.target.matches("[data-zone-size]")) return;

    zonePageSize = Number(event.target.value);
    zonePages.ACTIVE = zonePages.HISTORY = 1;
    try { localStorage.setItem(PAGE_SIZE_KEY, String(zonePageSize)); } catch { /* penyimpanan diblokir */ }

    renderZones();
    container.querySelector("[data-zone-size]")?.focus({ preventScroll: true });
  });
}

function getDrawdown(trades) {
  let balance = 0;
  let peak = 0;
  let maxDrawdown = 0;

  trades.forEach(trade => {
    balance += trade.pnl;
    peak = Math.max(peak, balance);

    maxDrawdown = Math.max(
      maxDrawdown,
      peak - balance
    );
  });

  return maxDrawdown;
}

function renderRisk() {
  const trades = getTrades();
  const today = getToday();

  const dailyTrades = trades.filter(
    trade => (trade.closeDate || trade.date) === today
  );

  const stopLossCount = dailyTrades.filter(
    trade => trade.result === "LOSS"
  ).length;

  const dailyLoss = dailyTrades.reduce(
    (sum, trade) => sum + Math.max(0, -trade.pnl),
    0
  );

  // Batas harian dihitung dari saldo awal hari ini.
  const account = getTradingAccountSnapshot();
  const openingBalance = account.transactions
    .filter(item => String(item.date || "").slice(0, 10) < today)
    .reduce((sum, item) => sum + Number(item.amount) * (["loss", "withdrawal"].includes(item.type) ? -1 : 1), account.initial);
  const dailyLimit = Math.max(0, openingBalance * dailyLimitPercent / 100);

  const drawdown = getDrawdown(trades);

  const lastRisk = [...trades]
    .reverse()
    .find(trade => trade.riskPercent > 0);

  let alertClass = "safe";
  let alertTitle = "RISK MONITORING AKTIF";
  let alertText =
    "Tetap ikuti trading plan dan batas risiko yang sudah kamu tetapkan.";

  if (stopLossCount >= maxSL) {
    alertClass = "danger";
    alertTitle = "BATAS STOP LOSS HARIAN TERCAPAI";
    alertText =
      `Sudah ${stopLossCount} transaksi LOSS hari ini. Hentikan aktivitas trading sampai hari berikutnya.`;
  } else if (stopLossCount === maxSL - 1) {
    alertClass = "warning";
    alertTitle = "MENDEKATI BATAS STOP LOSS";
    alertText =
      `Kamu sudah mengalami ${stopLossCount} transaksi LOSS hari ini. Satu loss lagi akan mencapai batas harian.`;
  }

  if (
    dailyLoss >= dailyLimit &&
    dailyLimit > 0
  ) {
    alertClass = "danger";
    alertTitle = "BATAS KERUGIAN HARIAN TERCAPAI";
    alertText =
      "Kerugian harian sudah mencapai batas nominal yang ditentukan. Hentikan aktivitas trading hari ini.";
  }

  $("journalRiskAlert").innerHTML = `
    <div class="journal-risk-alert ${alertClass}">
      <strong>${alertTitle}</strong>
      <p>${alertText}</p>
    </div>
  `;

  const cards = [
    {
      label: "LOSS HARI INI",
      value: `${stopLossCount} / ${maxSL}`,
      note: "Jumlah transaksi loss"
    },
    {
      label: "KERUGIAN HARI INI",
      value: money(dailyLoss),
      note: `Batas harian: ${money(dailyLimit)}`
    },
    {
      label: "RISIKO TRANSAKSI TERAKHIR",
      value: lastRisk ? `${fmt(lastRisk.riskPercent)}%` : "—",
      note: `Panduan maksimal ${fmt(maxRisk)}%`
    },
    {
      label: "MAX DRAWDOWN",
      value: money(drawdown),
      note: "Penurunan dari puncak hasil kumulatif"
    }
  ];

  $("journalRiskCards").innerHTML = cards.map(card => `
    <article class="journal-risk-card">
      <span>${card.label}</span>
      <strong>${card.value}</strong>
      <small>${card.note}</small>
    </article>
  `).join("");
}

function bindEvents() {
  // Semua transaksi diinput melalui journal-trading/journal-data.js.
  // Tidak ada form input transaksi pada antarmuka website.

  $("journalTradePager")?.addEventListener("click", event => {
    const button = event.target.closest("[data-trade-page]");
    if (!button) return;
    tradePage = Number(button.getAttribute("data-trade-page"));
    renderTrades();
  });

  $("journalSearch")?.addEventListener("input", event => {
    filters.search = event.target.value.trim().toLowerCase();
    tradePage = 1;
    renderTrades();
  });

  $("journalDirectionFilter")?.addEventListener("change", event => {
    filters.direction = event.target.value;
    tradePage = 1;
    renderTrades();
  });

  $("journalResultFilter")?.addEventListener("change", event => {
    filters.result = event.target.value;
    tradePage = 1;
    renderTrades();
  });

  $("journalPeriodFilter")?.addEventListener("change", event => {
    filters.period = event.target.value;
    tradePage = 1;
    renderTrades();
  });

  bindZoneControls();

  document.querySelectorAll("[data-journal-zone]").forEach(button => {
    button.addEventListener("click", () => {
      zoneTab = button.dataset.journalZone;

      document.querySelectorAll("[data-journal-zone]").forEach(tab => {
        tab.classList.toggle("active", tab === button);
      });

      renderZones();
    });
  });
}

export function renderTradingJournal() {
  if (!$("journalOverview")) return;

  if (!eventsBound) {
    bindEvents();
    eventsBound = true;
  }

  const kurs = getKursInfo();
  const kursNode = $("journalKurs");
  if (kursNode) kursNode.textContent = `Kurs 1 USD = ${money(kurs.rate)} • ${kurs.date ? dateLabel(kurs.date) : "cadangan"}`;

  renderOverview();
  renderTrades();
  renderCharts();
  renderZones();
  renderRisk();
}

window.addEventListener("resize", () => {
  const page = $("trading-journal");

  if (page?.classList.contains("active")) {
    renderCharts();
  }
});

window.addEventListener("cp:trades-updated", () => {
  if ($("trading-journal")?.classList.contains("active")) renderTradingJournal();
});
