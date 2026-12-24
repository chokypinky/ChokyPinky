
import { journalData } from "./journal-data.js";
import { getTrades as getStoredTrades, saveTrades } from "../core/trading-store.js";

const $ = id => document.getElementById(id);

const settings = journalData.settings || {};

const currency = settings.currency || "USD";
const maxSL = Number(settings.maxDailyStopLoss) || 3;
const maxRisk = Number(settings.maxRiskPerTrade) || 1;
const dailyLimitPercent = Number(settings.dailyLossLimitPercent) || 3;

let filters = {
  search: "",
  direction: "ALL",
  result: "ALL",
  period: "ALL"
};

let zoneTab = "ACTIVE";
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
      maximumFractionDigits: 2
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

function renderTrades() {
  const trades = filteredTrades();

  $("journalTradeRows").innerHTML = trades.length
    ? trades.map(trade => `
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
          ${fmt(trade.entry)} / ${fmt(trade.exit)}
        </td>

        <td>
          ${fmt(trade.stopLoss)} / ${fmt(trade.takeProfit)}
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
    `${trades.length} TRANSAKSI DITAMPILKAN`;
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
      fmt(item.value, 0),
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

function renderZones() {
  const zones = Array.isArray(journalData.zones)
    ? journalData.zones
    : [];

  const filtered = zones
    .filter(Boolean)
    .filter(zone => {
      const status = String(zone.status || "").toUpperCase();

      return zoneTab === "ACTIVE"
        ? status === "ACTIVE"
        : ["TP", "DONE", "SL"].includes(status);
    })
    .sort((a, b) =>
      String(b.date || "").localeCompare(String(a.date || ""))
    );

  $("journalZones").innerHTML = filtered.length
    ? `
      <div class="journal-zone-list">
        ${filtered.map(zone => {
          const direction = String(zone.direction || "").toUpperCase();
          const status = String(zone.status || "").toUpperCase();
          const directionClass = direction.toLowerCase();
          const statusClass = status.toLowerCase();
          const range = `${fmt(zone.entryLow)}–${fmt(zone.entryHigh)}`;

          return `
            <article class="journal-zone-card ${directionClass}">
              <div class="journal-zone-card-top">
                <span class="journal-direction ${directionClass}">
                  ${escapeHTML(direction || "—")}
                </span>

                <span class="journal-badge ${statusClass}">
                  ${escapeHTML(status || "—")}
                </span>
              </div>

              <strong class="journal-zone-range">${range}</strong>

              <div class="journal-zone-stop">
                <span>STOP LOSS</span>
                <strong>${fmt(zone.stopLoss)}</strong>
              </div>

              ${(zone.takeProfit !== null && zone.takeProfit !== undefined && zone.takeProfit !== "") || zone.date
                ? `
                  <div class="journal-zone-meta">
                    ${zone.takeProfit !== null && zone.takeProfit !== undefined && zone.takeProfit !== ""
                      ? `<span>TP <strong>${fmt(zone.takeProfit)}</strong></span>`
                      : ""}
                    ${zone.date ? `<span>${dateLabel(zone.date)}</span>` : ""}
                  </div>
                `
                : ""}

              ${zone.note
                ? `<p class="journal-zone-note">${escapeHTML(zone.note)}</p>`
                : ""}
            </article>
          `;
        }).join("")}
      </div>
    `
    : `
      <div class="journal-empty">
        <span>✧</span>
        <h3>
          ${zoneTab === "ACTIVE"
            ? "Belum Ada Zona Aktif"
            : "Belum Ada Riwayat Zona"}
        </h3>
      </div>
    `;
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

  const baseBalance = Number(settings.riskBaseBalance);
  const hasBaseBalance =
    Number.isFinite(baseBalance) && baseBalance > 0;

  const dailyLimit = hasBaseBalance
    ? baseBalance * dailyLimitPercent / 100
    : null;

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
    dailyLimit !== null &&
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
      note: dailyLimit === null
        ? "Isi modal acuan di journal-data.js untuk mengaktifkan batas nominal."
        : `Batas harian: ${money(dailyLimit)}`
    },
    {
      label: "RISIKO TRANSAKSI TERAKHIR",
      value: `${fmt(lastRisk?.riskPercent || 0)}%`,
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
  const form = $("journalTradeForm");
  const calcPnl = () => {
    if (!form) return;
    const data = new FormData(form);
    const entry = Number(data.get("entry"));
    const exit = Number(data.get("exit"));
    const lot = Number(data.get("lot"));
    const contract = Number(data.get("contractSize"));
    const direction = data.get("direction") === "BUY" ? 1 : -1;
    const pnl = (exit - entry) * direction * lot * contract;
    const output = form.elements.pnl;
    output.value = Number.isFinite(pnl) ? pnl.toFixed(2) : "";
  };
  form?.querySelectorAll("input[name='entry'], input[name='exit'], input[name='lot'], input[name='contractSize'], select[name='direction']").forEach(input => input.addEventListener("input", calcPnl));
  form?.addEventListener("submit", event => {
    event.preventDefault();
    calcPnl();
    const data = new FormData(form);
    const pnl = Number(data.get("pnl"));
    const entry = Number(data.get("entry"));
    const exit = Number(data.get("exit"));
    if (![pnl, entry, exit].every(Number.isFinite) || !data.get("date")) return;
    const result = pnl > 0 ? "WIN" : pnl < 0 ? "LOSS" : "BE";
    const trade = {
      id: `TRD-${Date.now()}`, date: String(data.get("date")), symbol: String(data.get("symbol")).trim().toUpperCase(),
      direction: String(data.get("direction")), entry, exit, stopLoss: Number(data.get("stopLoss")),
      takeProfit: data.get("takeProfit") ? Number(data.get("takeProfit")) : null, lot: Number(data.get("lot")),
      contractSize: Number(data.get("contractSize")), result, pnl, pips: (exit-entry) * (data.get("direction") === "BUY" ? 1 : -1),
      riskPercent: Number(data.get("riskPercent")) || 0, setup: String(data.get("setup") || "").trim(),
      entryReason: String(data.get("entryReason") || "").trim(), psychology: String(data.get("psychology") || ""),
      mistake: String(data.get("mistake") || "").trim(), review: String(data.get("review") || "").trim()
    };
    const trades = getStoredTrades();
    trades.push(trade);
    if (!saveTrades(trades)) {
      $("journalFormStatus").textContent = "Penyimpanan gagal. Periksa kapasitas browser.";
      window.dispatchEvent(new CustomEvent("cp:toast", { detail: { message: "Transaksi gagal disimpan.", type: "error" } }));
      return;
    }
    form.reset();
    form.elements.date.value = getToday();
    form.elements.symbol.value = "XAUUSD";
    form.elements.contractSize.value = "100";
    form.elements.lot.value = "0.01";
    form.elements.riskPercent.value = "1";
    $("journalFormStatus").textContent = "Transaksi berhasil disimpan.";
    window.dispatchEvent(new CustomEvent("cp:toast", { detail: { message: "Transaksi berhasil disimpan dan statistik diperbarui.", type: "success" } }));
    renderTradingJournal();
    window.dispatchEvent(new CustomEvent("cp:trades-updated"));
  });
  if (form && !form.elements.date.value) form.elements.date.value = getToday();

  $("journalSearch")?.addEventListener("input", event => {
    filters.search = event.target.value.trim().toLowerCase();
    renderTrades();
  });

  $("journalDirectionFilter")?.addEventListener("change", event => {
    filters.direction = event.target.value;
    renderTrades();
  });

  $("journalResultFilter")?.addEventListener("change", event => {
    filters.result = event.target.value;
    renderTrades();
  });

  $("journalPeriodFilter")?.addEventListener("change", event => {
    filters.period = event.target.value;
    renderTrades();
  });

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

