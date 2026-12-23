
import { tradingData } from "./trading-data.js";

const $ = (id) => document.getElementById(id);

const SETTINGS = {
  maxDailyStopLoss: Number(tradingData.journalSettings?.maxDailyStopLoss) || 3,
  maxRiskPerTrade: Number(tradingData.journalSettings?.maxRiskPerTradePercent) || 1,
  dailyLossLimitPercent: Number(tradingData.journalSettings?.dailyLossLimitPercent) || 3,
  pipSize: Number(tradingData.journalSettings?.pipSize) || 0.01
};

let zoneFilter = "ACTIVE";
let tradeFilters = {
  search: "",
  direction: "ALL",
  result: "ALL",
  period: "ALL"
};

const escapeHTML = (value = "") =>
  String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);

const money = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: tradingData.currency || "IDR",
    maximumFractionDigits: 0
  }).format(Number(value) || 0);

const number = (value, digits = 1) =>
  new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: 0,
    maximumFractionDigits: digits
  }).format(Number(value) || 0);

const dateText = (value) => {
  if (!value) return "—";

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(date);
};

const todayString = () => {
  const d = new Date();
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0")
  ].join("-");
};

function getTrades() {
  return (Array.isArray(tradingData.trades) ? tradingData.trades : [])
    .filter(Boolean)
    .map(trade => {
      const entry = Number(trade.entry);
      const exit = Number(trade.exit);
      const suppliedPips = Number(trade.pips);

      let pips = Number.isFinite(suppliedPips)
        ? suppliedPips
        : 0;

      if (
        trade.pips === undefined &&
        Number.isFinite(entry) &&
        Number.isFinite(exit) &&
        SETTINGS.pipSize > 0
      ) {
        const difference = trade.direction === "SELL"
          ? entry - exit
          : exit - entry;

        pips = difference / SETTINGS.pipSize;
      }

      const pnl = Number(trade.pnl) || 0;

      let result = String(trade.result || "").toUpperCase();

      if (!["WIN", "LOSS", "BE"].includes(result)) {
        result = pnl > 0 ? "WIN" : pnl < 0 ? "LOSS" : "BE";
      }

      return {
        ...trade,
        pips,
        pnl,
        result,
        direction: String(trade.direction || "").toUpperCase()
      };
    })
    .sort((a, b) =>
      String(a.date || "").localeCompare(String(b.date || ""))
    );
}

function getClosedTrades() {
  return getTrades().filter(trade =>
    ["WIN", "LOSS", "BE"].includes(trade.result)
  );
}

function getSummary(trades) {
  const wins = trades.filter(t => t.result === "WIN");
  const losses = trades.filter(t => t.result === "LOSS");
  const breakevens = trades.filter(t => t.result === "BE");

  const total = trades.length;
  const closed = wins.length + losses.length + breakevens.length;

  const grossProfit = wins.reduce((sum, t) => sum + Math.max(0, t.pnl), 0);
  const grossLoss = losses.reduce((sum, t) => sum + Math.abs(Math.min(0, t.pnl)), 0);

  const totalPips = trades.reduce((sum, t) => sum + t.pips, 0);
  const totalPnl = trades.reduce((sum, t) => sum + t.pnl, 0);

  const profitFactor = grossLoss > 0
    ? grossProfit / grossLoss
    : grossProfit > 0 ? Infinity : 0;

  const best = trades.length
    ? [...trades].sort((a, b) => b.pnl - a.pnl)[0]
    : null;

  const worst = trades.length
    ? [...trades].sort((a, b) => a.pnl - b.pnl)[0]
    : null;

  return {
    total,
    closed,
    wins: wins.length,
    losses: losses.length,
    breakevens: breakevens.length,
    winRate: closed ? wins.length / closed * 100 : 0,
    totalPips,
    totalPnl,
    grossProfit,
    grossLoss,
    profitFactor,
    best,
    worst
  };
}

function getDrawdown(trades) {
  let equity = 0;
  let peak = 0;
  let maxDrawdown = 0;

  [...trades]
    .sort((a, b) =>
      String(a.closeDate || a.date).localeCompare(String(b.closeDate || b.date))
    )
    .forEach(trade => {
      equity += trade.pnl;
      peak = Math.max(peak, equity);
      maxDrawdown = Math.max(maxDrawdown, peak - equity);
    });

  return maxDrawdown;
}

function getDailyRisk(trades) {
  const today = todayString();

  const dailyTrades = trades.filter(trade =>
    String(trade.closeDate || trade.date || "") === today
  );

  const dailyLoss = dailyTrades
    .filter(trade => trade.pnl < 0)
    .reduce((sum, trade) => sum + Math.abs(trade.pnl), 0);

  const stopLossCount = dailyTrades.filter(
    trade => trade.result === "LOSS"
  ).length;

  const baseBalance =
    Number(tradingData.journalSettings?.riskBaseBalance) ||
    Number(tradingData.initialBalance) ||
    0;

  const dailyLossLimit =
    baseBalance * SETTINGS.dailyLossLimitPercent / 100;

  const latestRisk = [...trades]
    .reverse()
    .find(trade => Number.isFinite(Number(trade.riskPercent)));

  return {
    dailyTrades,
    dailyLoss,
    stopLossCount,
    dailyLossLimit,
    latestRisk: latestRisk ? Number(latestRisk.riskPercent) : 0,
    drawdown: getDrawdown(trades)
  };
}

function getPeriodTrades(trades, period) {
  if (period === "ALL") return trades;

  const now = new Date();

  if (period === "TODAY") {
    return trades.filter(t => (t.closeDate || t.date) === todayString());
  }

  if (period === "WEEK") {
    const start = new Date(now);
    const day = (start.getDay() + 6) % 7;
    start.setDate(start.getDate() - day);
    start.setHours(0, 0, 0, 0);

    return trades.filter(t => {
      const d = new Date(`${t.closeDate || t.date}T00:00:00`);
      return !Number.isNaN(d.getTime()) && d >= start;
    });
  }

  if (period === "MONTH") {
    const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    return trades.filter(t =>
      String(t.closeDate || t.date || "").slice(0, 7) === month
    );
  }

  return trades;
}

function getFilteredTrades() {
  let trades = getTrades();

  trades = getPeriodTrades(trades, tradeFilters.period);

  if (tradeFilters.direction !== "ALL") {
    trades = trades.filter(t => t.direction === tradeFilters.direction);
  }

  if (tradeFilters.result !== "ALL") {
    trades = trades.filter(t => t.result === tradeFilters.result);
  }

  if (tradeFilters.search.trim()) {
    const q = tradeFilters.search.toLowerCase();

    trades = trades.filter(t =>
      [
        t.id,
        t.symbol,
        t.direction,
        t.setup,
        t.session,
        t.note,
        t.result
      ].some(value => String(value || "").toLowerCase().includes(q))
    );
  }

  return trades.reverse();
}

/* ============================================================
   PEMBUAT HALAMAN
============================================================ */

export function installTradeJournalPage() {
  if (!document.querySelector('link[data-trade-journal-style]')) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "./trading-journal.css";
    link.dataset.tradeJournalStyle = "true";
    document.head.appendChild(link);
  }

  const navigation = document.querySelector(".navigation");
  const main = document.querySelector(".main-content");

  if (!navigation || !main) return;

  const oldJournalLink = navigation.querySelector(
    '[data-page="trading-journal"]'
  );

  if (oldJournalLink) {
    oldJournalLink.textContent = "▤ Jurnal Evaluasi";
  }

  if (!navigation.querySelector('[data-page="trade-journal"]')) {
    const link = document.createElement("a");
    link.href = "#trade-journal";
    link.className = "nav-link";
    link.dataset.page = "trade-journal";
    link.textContent = "▣ Trading Journal";
    navigation.appendChild(link);
  }

  if ($("trade-journal")) return;

  const section = document.createElement("section");
  section.className = "page-section";
  section.id = "trade-journal";

  section.innerHTML = `
    <div class="page-heading tj-heading">
      <span class="eyebrow">CHOKY PINKY • TRADING PERFORMANCE</span>
      <h1>Trading <span class="gold-text">Journal</span></h1>
      <p>Catatan transaksi, statistik performa, zona trading, dan pemantauan risiko XAUUSD.</p>
    </div>

    <div class="tj-intro">
      <div class="tj-intro-icon">✦</div>
      <div>
        <h2>Catat prosesnya. Evaluasi hasilnya.</h2>
        <p>Semua data di halaman ini berasal dari file JavaScript. Tidak ada input transaksi langsung dari website.</p>
      </div>
    </div>

    <div class="tj-section-title">
      <div>
        <span class="eyebrow">PERFORMANCE OVERVIEW</span>
        <h2>Ringkasan Trading</h2>
      </div>
      <span id="tjTotalLabel" class="tj-total-label">0 TRADES</span>
    </div>

    <div class="tj-stat-grid" id="tjStats"></div>

    <div class="tj-best-grid" id="tjBestWorst"></div>

    <div class="tj-section-title">
      <div>
        <span class="eyebrow">PERFORMANCE ANALYSIS</span>
        <h2>Grafik Performa</h2>
      </div>
    </div>

    <div class="tj-chart-grid">
      <article class="tj-panel">
        <div class="tj-panel-heading">
          <h3>Performa Harian</h3>
          <span>NET PIPS</span>
        </div>
        <canvas id="tjDailyChart"></canvas>
        <p class="tj-chart-empty" id="tjDailyEmpty">Belum ada data transaksi.</p>
      </article>

      <article class="tj-panel">
        <div class="tj-panel-heading">
          <h3>Performa Mingguan</h3>
          <span>NET PIPS</span>
        </div>
        <canvas id="tjWeeklyChart"></canvas>
        <p class="tj-chart-empty" id="tjWeeklyEmpty">Belum ada data transaksi.</p>
      </article>

      <article class="tj-panel">
        <div class="tj-panel-heading">
          <h3>Performa Bulanan</h3>
          <span>NET PIPS</span>
        </div>
        <canvas id="tjMonthlyChart"></canvas>
        <p class="tj-chart-empty" id="tjMonthlyEmpty">Belum ada data transaksi.</p>
      </article>
    </div>

    <div class="tj-section-title">
      <div>
        <span class="eyebrow">TRADE HISTORY</span>
        <h2>Riwayat Transaksi</h2>
      </div>
    </div>

    <div class="tj-panel tj-history-panel">
      <div class="tj-filter-row">
        <input id="tjSearch" type="search" placeholder="Cari setup, catatan, ID transaksi..." aria-label="Cari transaksi">
        <select id="tjPeriod" aria-label="Filter periode">
          <option value="ALL">Semua Periode</option>
          <option value="TODAY">Hari Ini</option>
          <option value="WEEK">Minggu Ini</option>
          <option value="MONTH">Bulan Ini</option>
        </select>
        <select id="tjDirection" aria-label="Filter arah transaksi">
          <option value="ALL">BUY &amp; SELL</option>
          <option value="BUY">BUY</option>
          <option value="SELL">SELL</option>
        </select>
        <select id="tjResult" aria-label="Filter hasil transaksi">
          <option value="ALL">Semua Hasil</option>
          <option value="WIN">WIN</option>
          <option value="LOSS">LOSS</option>
          <option value="BE">BREAKEVEN</option>
        </select>
      </div>

      <div class="tj-table-wrap">
        <table class="tj-table">
          <thead>
            <tr>
              <th>Tanggal</th>
              <th>Posisi</th>
              <th>Entry / Exit</th>
              <th>SL / TP</th>
              <th>Lot</th>
              <th>Hasil</th>
              <th>Pips</th>
              <th>Profit / Loss</th>
              <th>Risiko</th>
            </tr>
          </thead>
          <tbody id="tjTradeRows"></tbody>
        </table>
      </div>
      <p class="tj-result-count" id="tjResultCount"></p>
    </div>

    <div class="tj-section-title">
      <div>
        <span class="eyebrow">TRADING ZONES</span>
        <h2>Zona BUY &amp; SELL</h2>
      </div>
    </div>

    <div class="tj-panel">
      <div class="tj-zone-tabs">
        <button type="button" class="tj-zone-tab active" data-zone-filter="ACTIVE">Zona Aktif</button>
        <button type="button" class="tj-zone-tab" data-zone-filter="HISTORY">Riwayat Zona</button>
      </div>
      <div id="tjZones"></div>
    </div>

    <div class="tj-section-title">
      <div>
        <span class="eyebrow">RISK MANAGEMENT</span>
        <h2>Pemantauan Risiko</h2>
      </div>
    </div>

    <div id="tjRiskWarning"></div>
    <div class="tj-risk-grid" id="tjRiskStats"></div>

    <div class="tj-risk-note">
      <strong>Aturan disiplin Choky Pinky</strong>
      <p>Jika sudah mengalami 3 Stop Loss dalam satu hari, hentikan aktivitas trading hari itu. Jangan mengejar kerugian dengan memaksakan entry berikutnya.</p>
    </div>
  `;

  const oldJournal = $("trading-journal");
  const profile = $("profile");

  main.insertBefore(section, oldJournal || profile);

  bindTradeJournalEvents();
}

/* ============================================================
   RENDER STATISTIK
============================================================ */

function renderStats() {
  const trades = getClosedTrades();
  const s = getSummary(trades);

  const stats = [
    ["TOTAL TRADES", s.total, "Seluruh transaksi tercatat"],
    ["WIN", s.wins, "Transaksi profit"],
    ["LOSS", s.losses, "Transaksi rugi"],
    ["BREAKEVEN", s.breakevens, "Transaksi impas"],
    ["WIN RATE", `${number(s.winRate, 2)}%`, "Win ÷ total transaksi selesai"],
    ["TOTAL PIPS", `${s.totalPips >= 0 ? "+" : ""}${number(s.totalPips, 1)}`, "Akumulasi pips"],
    ["NET PROFIT / LOSS", money(s.totalPnl), "Hasil bersih transaksi"],
    ["PROFIT FACTOR", s.profitFactor === Infinity ? "∞" : number(s.profitFactor, 2), "Gross profit ÷ gross loss"]
  ];

  $("tjStats").innerHTML = stats.map(([label, value, note]) => `
    <article class="tj-stat-card">
      <span>${label}</span>
      <strong>${value}</strong>
      <small>${note}</small>
    </article>
  `).join("");

  $("tjTotalLabel").textContent = `${s.total} TRADES`;

  const best = s.best;
  const worst = s.worst;

  $("tjBestWorst").innerHTML = `
    <article class="tj-best-card">
      <span>BEST TRADE</span>
      <strong>${best ? money(best.pnl) : "—"}</strong>
      <small>${best ? `${escapeHTML(best.direction)} • ${dateText(best.date)}` : "Belum ada transaksi"}</small>
    </article>
    <article class="tj-best-card tj-worst-card">
      <span>WORST TRADE</span>
      <strong>${worst ? money(worst.pnl) : "—"}</strong>
      <small>${worst ? `${escapeHTML(worst.direction)} • ${dateText(worst.date)}` : "Belum ada transaksi"}</small>
    </article>
  `;
}

/* ============================================================
   GRAFIK
============================================================ */

function groupPips(trades, mode) {
  const groups = new Map();

  trades.forEach(trade => {
    const date = trade.closeDate || trade.date;
    if (!date) return;

    let key = date;
    let label = date;

    if (mode === "weekly") {
      const d = new Date(`${date}T00:00:00`);
      if (Number.isNaN(d.getTime())) return;

      const day = (d.getDay() + 6) % 7;
      d.setDate(d.getDate() - day);

      key = d.toISOString().slice(0, 10);
      label = `W ${dateText(key)}`;
    }

    if (mode === "monthly") {
      key = date.slice(0, 7);
      label = key;
    }

    if (!groups.has(key)) {
      groups.set(key, { label, value: 0 });
    }

    groups.get(key).value += trade.pips;
  });

  return [...groups.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-10)
    .map(item => item[1]);
}

function drawBarChart(canvasId, emptyId, data) {
  const canvas = $(canvasId);
  const empty = $(emptyId);

  if (!canvas) return;

  const rect = canvas.getBoundingClientRect();
  const width = Math.max(260, Math.floor(rect.width || 500));
  const height = 210;
  const dpr = window.devicePixelRatio || 1;

  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.height = `${height}px`;

  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  if (empty) empty.hidden = data.length > 0;

  if (!data.length) return;

  const pad = { top: 24, right: 12, bottom: 48, left: 35 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const maxAbs = Math.max(1, ...data.map(item => Math.abs(item.value)));
  const zeroY = pad.top + plotH / 2;
  const scale = (plotH / 2 - 8) / maxAbs;

  ctx.strokeStyle = "rgba(150,155,168,.22)";
  ctx.beginPath();
  ctx.moveTo(pad.left, zeroY);
  ctx.lineTo(width - pad.right, zeroY);
  ctx.stroke();

  const slot = plotW / data.length;
  const barWidth = Math.min(30, slot * 0.55);

  data.forEach((item, index) => {
    const x = pad.left + slot * index + (slot - barWidth) / 2;
    const barHeight = Math.abs(item.value) * scale;
    const y = item.value >= 0 ? zeroY - barHeight : zeroY;

    ctx.fillStyle = item.value >= 0 ? "#54c99a" : "#e47d82";
    ctx.fillRect(x, y, barWidth, Math.max(2, barHeight));

    ctx.fillStyle = "#d6d8df";
    ctx.font = "10px DM Sans, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(number(item.value, 0), x + barWidth / 2, item.value >= 0 ? y - 8 : y + barHeight + 12);

    ctx.fillStyle = "#969ba8";
    ctx.save();
    ctx.translate(x + barWidth / 2, height - 8);
    ctx.rotate(-0.35);
    ctx.fillText(item.label, 0, 0);
    ctx.restore();
  });
}

function renderCharts() {
  const trades = getClosedTrades();

  drawBarChart("tjDailyChart", "tjDailyEmpty", groupPips(trades, "daily"));
  drawBarChart("tjWeeklyChart", "tjWeeklyEmpty", groupPips(trades, "weekly"));
  drawBarChart("tjMonthlyChart", "tjMonthlyEmpty", groupPips(trades, "monthly"));
}

/* ============================================================
   TABEL RIWAYAT TRANSAKSI
============================================================ */

function resultBadge(result) {
  const labels = {
    WIN: "WIN",
    LOSS: "LOSS",
    BE: "BREAKEVEN"
  };

  return `<span class="tj-badge ${String(result).toLowerCase()}">${labels[result] || result}</span>`;
}

function renderTradeRows() {
  const rows = $("tjTradeRows");
  const trades = getFilteredTrades();

  if (!rows) return;

  if (!trades.length) {
    rows.innerHTML = `
      <tr>
        <td colspan="9" class="tj-empty-cell">
          Belum ada transaksi yang sesuai dengan filter.
        </td>
      </tr>
    `;
  } else {
    rows.innerHTML = trades.map(trade => `
      <tr>
        <td>${dateText(trade.closeDate || trade.date)}</td>
        <td>
          <span class="tj-direction ${trade.direction.toLowerCase()}">${escapeHTML(trade.direction || "—")}</span>
          <small class="tj-subtext">${escapeHTML(trade.symbol || "XAUUSD")}</small>
        </td>
        <td>${number(trade.entry, 2)} / ${number(trade.exit, 2)}</td>
        <td>${number(trade.stopLoss, 2)} / ${number(trade.takeProfit, 2)}</td>
        <td>${number(trade.lot, 2)}</td>
        <td>${resultBadge(trade.result)}</td>
        <td class="${trade.pips >= 0 ? "tj-positive" : "tj-negative"}">${trade.pips >= 0 ? "+" : ""}${number(trade.pips, 1)}</td>
        <td class="${trade.pnl >= 0 ? "tj-positive" : "tj-negative"}">${money(trade.pnl)}</td>
        <td>${trade.riskPercent === undefined ? "—" : `${number(trade.riskPercent, 2)}%`}</td>
      </tr>
      ${trade.note || trade.setup ? `
        <tr class="tj-note-row">
          <td colspan="9">
            ${trade.setup ? `<strong>${escapeHTML(trade.setup)}</strong>` : ""}
            ${trade.note ? ` · ${escapeHTML(trade.note)}` : ""}
          </td>
        </tr>
      ` : ""}
    `).join("");
  }

  $("tjResultCount").textContent = `${trades.length} transaksi ditampilkan`;
}

/* ============================================================
   ZONA BUY & SELL
============================================================ */

function renderZones() {
  const root = $("tjZones");
  if (!root) return;

  const zones = Array.isArray(tradingData.zones)
    ? tradingData.zones.filter(Boolean)
    : [];

  const filtered = zones.filter(zone => {
    const status = String(zone.status || "").toUpperCase();

    return zoneFilter === "ACTIVE"
      ? status === "ACTIVE"
      : ["TP", "DONE", "SL"].includes(status);
  }).sort((a, b) =>
    String(b.date || "").localeCompare(String(a.date || ""))
  );

  if (!filtered.length) {
    root.innerHTML = `
      <div class="tj-empty">
        <span>✧</span>
        <h3>${zoneFilter === "ACTIVE" ? "Belum ada zona aktif" : "Belum ada riwayat zona"}</h3>
        <p>Zona akan muncul setelah data dimasukkan ke file trading-data.js.</p>
      </div>
    `;
    return;
  }

  root.innerHTML = `
    <div class="tj-table-wrap">
      <table class="tj-table">
        <thead>
          <tr>
            <th>Tanggal</th>
            <th>Arah</th>
            <th>Area Entry</th>
            <th>Stop Loss</th>
            <th>Take Profit</th>
            <th>Status</th>
            <th>Catatan</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.map(zone => `
            <tr>
              <td>${dateText(zone.date)}</td>
              <td><span class="tj-direction ${String(zone.direction || "").toLowerCase()}">${escapeHTML(zone.direction || "—")}</span></td>
              <td>${number(zone.entryLow, 2)} – ${number(zone.entryHigh, 2)}</td>
              <td>${number(zone.stopLoss, 2)}</td>
              <td>${number(zone.takeProfit, 2)}</td>
              <td><span class="tj-badge ${String(zone.status).toLowerCase()}">${escapeHTML(zone.status)}</span></td>
              <td>${escapeHTML(zone.note || "—")}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

/* ============================================================
   PEMANTAUAN RISIKO
============================================================ */

function renderRisk() {
  const trades = getClosedTrades();
  const risk = getDailyRisk(trades);

  const lossLimitReached =
    risk.dailyLossLimit > 0 &&
    risk.dailyLoss >= risk.dailyLossLimit;

  const stopLimitReached =
    risk.stopLossCount >= SETTINGS.maxDailyStopLoss;

  let warning = "";

  if (stopLimitReached || lossLimitReached) {
    warning = `
      <div class="tj-risk-alert danger">
        <strong>⛔ BATAS RISIKO HARIAN TERCAPAI</strong>
        <p>${stopLimitReached
          ? `Kamu sudah mengalami ${risk.stopLossCount} Stop Loss hari ini. Hentikan aktivitas trading sampai hari berikutnya.`
          : "Batas kerugian harian sudah tercapai. Hentikan aktivitas trading hari ini."
        }</p>
      </div>
    `;
  } else if (risk.stopLossCount === SETTINGS.maxDailyStopLoss - 1) {
    warning = `
      <div class="tj-risk-alert warning">
        <strong>⚠️ PERHATIAN: SUDAH ${risk.stopLossCount} STOP LOSS</strong>
        <p>Satu Stop Loss lagi akan mencapai batas maksimal harian. Pertimbangkan untuk berhenti trading.</p>
      </div>
    `;
  } else {
    warning = `
      <div class="tj-risk-alert safe">
        <strong>MONITORING RISIKO AKTIF</strong>
        <p>Pantau jumlah Stop Loss, batas kerugian, dan risiko setiap transaksi sebelum mengambil posisi berikutnya.</p>
      </div>
    `;
  }

  $("tjRiskWarning").innerHTML = warning;

  const cards = [
    ["STOP LOSS HARI INI", `${risk.stopLossCount} / ${SETTINGS.maxDailyStopLoss}`, "Jumlah transaksi loss hari ini"],
    ["KERUGIAN HARI INI", money(risk.dailyLoss), `Batas: ${money(risk.dailyLossLimit)}`],
    ["RISIKO TRANSAKSI TERAKHIR", `${number(risk.latestRisk, 2)}%`, `Panduan maksimal: ${SETTINGS.maxRiskPerTrade}%`],
    ["MAX DRAWDOWN", money(risk.drawdown), "Penurunan dari puncak hasil kumulatif"]
  ];

  $("tjRiskStats").innerHTML = cards.map(([label, value, note]) => `
    <article class="tj-risk-card">
      <span>${label}</span>
      <strong>${value}</strong>
      <small>${note}</small>
    </article>
  `).join("");
}

/* ============================================================
   FILTER DAN EVENT
============================================================ */

function bindTradeJournalEvents() {
  const search = $("tjSearch");
  const period = $("tjPeriod");
  const direction = $("tjDirection");
  const result = $("tjResult");

  search?.addEventListener("input", () => {
    tradeFilters.search = search.value;
    renderTradeRows();
  });

  period?.addEventListener("change", () => {
    tradeFilters.period = period.value;
    renderTradeRows();
  });

  direction?.addEventListener("change", () => {
    tradeFilters.direction = direction.value;
    renderTradeRows();
  });

  result?.addEventListener("change", () => {
    tradeFilters.result = result.value;
    renderTradeRows();
  });

  document.querySelectorAll("[data-zone-filter]").forEach(button => {
    button.addEventListener("click", () => {
      zoneFilter = button.dataset.zoneFilter;

      document.querySelectorAll("[data-zone-filter]").forEach(tab => {
        tab.classList.toggle("active", tab === button);
      });

      renderZones();
    });
  });
}

/* ============================================================
   RENDER HALAMAN
============================================================ */

export function renderTradeJournal() {
  if (!$("trade-journal")) return;

  renderStats();
  renderCharts();
  renderTradeRows();
  renderZones();
  renderRisk();
}

window.addEventListener("resize", () => {
  const page = $("trade-journal");

  if (page?.classList.contains("active")) {
    renderCharts();
  }
});
