import { tradingData } from "./trading-data.js";
import { getTrades, getGrowthSettings, getSeedGrowthTransactions, getKursInfo } from "../core/trading-store.js";

const $ = (id) => document.getElementById(id);

const TYPES = {
  deposit: { label: "DEPOSIT", sign: 1 },
  withdrawal: { label: "WITHDRAWAL", sign: -1 },
  profit: { label: "PROFIT", sign: 1 },
  loss: { label: "LOSS", sign: -1 }
};

/* =================================
   FORMAT ANGKA DAN TANGGAL
================================= */

const rupiah = (value) => new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
}).format(Number(value) || 0);

const number = (value) => new Intl.NumberFormat("id-ID", {
  maximumFractionDigits: 0
}).format(value);

const dateLabel = (value) => {
  if (!value) return "—";

  const d = new Date(`${value}T00:00:00`);

  return Number.isNaN(d.getTime())
    ? value
    : new Intl.DateTimeFormat("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      }).format(d);
};

function setText(id, value) {
  const node = $(id);

  if (node) {
    node.textContent = value;
  }
}

/* =================================
   PERHITUNGAN AKUN
================================= */

function getAccountSummary() {
  const preferences = getGrowthSettings();
  const initial = Number(preferences.initialBalance ?? tradingData.initialBalance) || 0;
  const transactions = [...getSeedGrowthTransactions()]
    .concat(getTrades()
      .filter(trade => ["BUY", "SELL"].includes(String(trade.direction || "").toUpperCase()))
      .map(trade => ({
        date: trade.closeDate || trade.date,
        type: Number(trade.pnl) >= 0 ? "profit" : "loss",
        amount: Math.abs(Number(trade.pnl) || 0),
        note: `Jurnal ${trade.symbol || "XAUUSD"} ${String(trade.direction).toUpperCase()} ${trade.pips > 0 ? "+" : ""}${trade.pips} pips`
      })))
    .filter(item => item && TYPES[item.type])
    .sort((a, b) => String(a.date).localeCompare(String(b.date)));

  /* legacy transaction list is copied into the shared local model */
  const validTransactions = transactions.filter(item =>
    item && TYPES[item.type] && Number.isFinite(Number(item.amount)) && Number(item.amount) >= 0
  );

  let balance = initial;
  let deposits = 0;
  let withdrawals = 0;
  let profits = 0;
  let losses = 0;

  const history = [{
    date: tradingData.startDate || "",
    label: "Modal awal",
    balance
  }];

  for (const item of validTransactions) {
    const amount = Number(item.amount);

    if (item.type === "deposit") {
      deposits += amount;
    }

    if (item.type === "withdrawal") {
      withdrawals += amount;
    }

    if (item.type === "profit") {
      profits += amount;
    }

    if (item.type === "loss") {
      losses += amount;
    }

    balance += amount * TYPES[item.type].sign;

    history.push({
      ...item,
      balance
    });
  }

  const net = profits - losses;

  const now = new Date();
  const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

  const monthlyTransactions = transactions.filter(item =>
    String(item.date || "").slice(0, 7) === currentMonth
  );

  const monthlyProfit = monthlyTransactions
    .filter(item => item.type === "profit")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const monthlyLoss = monthlyTransactions
    .filter(item => item.type === "loss")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const monthlyNet = monthlyProfit - monthlyLoss;

  const growth = initial > 0
    ? (net / initial) * 100
    : 0;

  return {
    initial,
    transactions: validTransactions,
    balance: balance + (Number(preferences.floatingPnl) || 0),
    balanceBeforeFloating: balance,
    floatingPnl: Number(preferences.floatingPnl) || 0,
    deposits,
    withdrawals,
    profits,
    losses,
    net,
    growth,
    monthlyNet,
    monthlyTransactionCount: monthlyTransactions.length,
    history
  };
}

/* =================================
   WAKTU PEMBARUAN DASHBOARD
================================= */

let timestampTimer = null;

function updateTimestamp() {
  const formattedTime = new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date());

  setText(
    "growthLastUpdated",
    `Diperbarui ${formattedTime}`
  );
}

function startTimestamp() {
  updateTimestamp();

  if (timestampTimer !== null) {
    clearInterval(timestampTimer);
  }

  timestampTimer = setInterval(() => {
    updateTimestamp();
  }, 60000);
}

/* =================================
   MEMBERSIHKAN TEKS TEKNIS
================================= */

function cleanDashboardText() {
  const statusRow = document.querySelector(
    "#trading-growth .growth-status-row"
  );

  if (statusRow) {
    const statusLabel = statusRow.querySelector("span:nth-child(2)");

    if (statusLabel) {
      statusLabel.textContent = "PERFORMA AKUN";
    }
  }

  const disclaimer = document.querySelector(
    "#trading-growth .growth-disclaimer"
  );

  if (disclaimer) {
    disclaimer.remove();
  }

  setText(
    "growthChartEmpty",
    "Riwayat pertumbuhan akan tampil setelah ada transaksi."
  );
}

/* =================================
   RIWAYAT TRANSAKSI
================================= */

// Riwayat pertumbuhan per halaman seperti buku: halaman 1 = catatan paling awal.
const ROWS_PER_PAGE = 20;
let growthPage = null; // null = ikuti halaman terakhir (catatan terbaru)

function renderPager(total, page, totalPages, start, shown) {
  const node = $("growthTransactionPager");
  if (!node) return;

  const pages = totalPages <= 7
    ? Array.from({ length: totalPages }, (_, i) => i + 1)
    : page <= 4 ? [1, 2, 3, 4, 5, "…", totalPages]
    : page >= totalPages - 3 ? [1, "…", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages]
    : [1, "…", page - 1, page, page + 1, "…", totalPages];

  const button = (target, text, extra = "") =>
    `<button type="button" data-growth-page="${target}" ${extra}>${text}</button>`;

  node.innerHTML = !total ? "" : `
    <div class="zone-footer">
      <p class="zone-summary">Menampilkan ${start + 1}–${start + shown} dari ${total} transaksi</p>
      ${totalPages > 1 ? `
        <nav class="zone-pagination" aria-label="Halaman riwayat pertumbuhan">
          ${button(page - 1, "Sebelumnya", `class="zone-prev" ${page === 1 ? "disabled" : ""}`)}
          <div class="zone-pages">
            ${pages.map(p => p === "…"
              ? `<span class="zone-gap">…</span>`
              : button(p, p, p === page ? `class="active" aria-current="page"` : "")).join("")}
          </div>
          ${button(page + 1, "Berikutnya", `class="zone-next" ${page === totalPages ? "disabled" : ""}`)}
        </nav>
      ` : ""}
    </div>
  `;

  node.onclick = event => {
    const target = event.target.closest("[data-growth-page]");
    if (!target) return;
    const next = Number(target.getAttribute("data-growth-page"));
    growthPage = next === totalPages ? null : next;
    renderRows(getAccountSummary());
  };
}

function renderRows(summary) {
  const body = $("growthTransactionRows");

  if (!body) return;

  if (!summary.transactions.length) {
    renderPager(0);
    body.innerHTML = `
      <tr>
        <td colspan="5" class="growth-empty-cell">
          Belum ada transaksi.
        </td>
      </tr>
    `;

    return;
  }

  let balance = summary.initial;

  const total = summary.transactions.length;
  const totalPages = Math.ceil(total / ROWS_PER_PAGE);
  const page = Math.min(growthPage ?? totalPages, totalPages);
  const start = (page - 1) * ROWS_PER_PAGE;

  const rows = summary.transactions.map(item => {
    const amount = Number(item.amount);

    balance += amount * TYPES[item.type].sign;

    const positive =
      item.type === "profit" ||
      item.type === "deposit";

    const amountText =
      `${positive ? "+" : "−"}${rupiah(amount)}`;

    return `
      <tr>
        <td>${dateLabel(item.date)}</td>

        <td>
          <span class="growth-type ${item.type}">
            ${TYPES[item.type].label}
          </span>
        </td>

        <td>${escapeHTML(item.note || "—")}</td>

        <td class="number-cell ${
          positive ? "growth-positive" : "growth-negative"
        }">
          ${amountText}
        </td>

        <td class="number-cell">
          ${rupiah(balance)}
        </td>
      </tr>
    `;
  });

  // Saldo dihitung dari semua transaksi dulu, baru dipotong per halaman.
  body.innerHTML = rows.slice(start, start + ROWS_PER_PAGE).join("");
  renderPager(total, page, totalPages, start, Math.min(ROWS_PER_PAGE, total - start));
}

/* =================================
   KEAMANAN TEKS TRANSAKSI
================================= */

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

/* =================================
   GRAFIK PERKEMBANGAN SALDO
================================= */

function drawChart(history) {
  const canvas = $("growthBalanceChart");
  const empty = $("growthChartEmpty");

  if (!canvas) return;

  const points = history || [];

  if (empty) {
    empty.hidden = points.length > 1;
  }

  const rect = canvas.getBoundingClientRect();

  const width = Math.max(
    300,
    Math.floor(rect.width || 600)
  );

  const height = 280;

  const dpr = window.devicePixelRatio || 1;

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  const ctx = canvas.getContext("2d");

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  if (!points.length) return;

  const pad = {
    left: 76,
    right: 18,
    top: 22,
    bottom: 38
  };

  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const values = points.map(point => point.balance);

  let min = Math.min(...values);
  let max = Math.max(...values);

  if (min === max) {
    const gap = Math.max(
      Math.abs(min) * 0.08,
      100000
    );

    min -= gap;
    max += gap;
  }

  const extra = (max - min) * 0.15;

  min = Math.max(0, min - extra);
  max += extra;

  const x = (index) => {
    return pad.left + (
      points.length <= 1
        ? plotW / 2
        : (index / (points.length - 1)) * plotW
    );
  };

  const y = (value) => {
    return pad.top +
      ((max - value) / (max - min)) * plotH;
  };

  /* GARIS GRID */

  ctx.font = "10px DM Sans, sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";

  for (let i = 0; i <= 4; i++) {
    const value = min + (max - min) * i / 4;
    const yy = y(value);

    ctx.strokeStyle = "rgba(150,155,168,.16)";
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(pad.left, yy);
    ctx.lineTo(width - pad.right, yy);
    ctx.stroke();

    ctx.fillStyle = "#969ba8";

    ctx.fillText(
      compactRupiah(value),
      pad.left - 9,
      yy
    );
  }

  /* AREA DAN GARIS GRAFIK */

  if (points.length > 1) {
    const gradient = ctx.createLinearGradient(
      0,
      pad.top,
      0,
      height - pad.bottom
    );

    gradient.addColorStop(
      0,
      "rgba(215,173,98,.25)"
    );

    gradient.addColorStop(
      1,
      "rgba(215,173,98,0)"
    );

    ctx.beginPath();

    points.forEach((point, index) => {
      if (index > 0) {
        ctx.lineTo(
          x(index),
          y(point.balance)
        );
      } else {
        ctx.moveTo(
          x(index),
          y(point.balance)
        );
      }
    });

    ctx.lineTo(
      x(points.length - 1),
      height - pad.bottom
    );

    ctx.lineTo(
      x(0),
      height - pad.bottom
    );

    ctx.closePath();

    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.beginPath();

    points.forEach((point, index) => {
      if (index > 0) {
        ctx.lineTo(
          x(index),
          y(point.balance)
        );
      } else {
        ctx.moveTo(
          x(index),
          y(point.balance)
        );
      }
    });

    ctx.strokeStyle = "#d7ad62";
    ctx.lineWidth = 2.5;
    ctx.lineJoin = "round";
    ctx.stroke();
  }

  /* TITIK SALDO TERAKHIR */

  const last = points[points.length - 1];

  ctx.beginPath();

  ctx.arc(
    x(points.length - 1),
    y(last.balance),
    4,
    0,
    Math.PI * 2
  );

  ctx.fillStyle = "#f0d49b";
  ctx.fill();

  /* LABEL TANGGAL */

  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillStyle = "#969ba8";

  if (points.length > 1) {
    const indexes = [
      ...new Set([
        0,
        Math.floor((points.length - 1) / 2),
        points.length - 1
      ])
    ];

    indexes.forEach(index => {
      ctx.fillText(
        dateLabel(points[index].date),
        x(index),
        height - pad.bottom + 12
      );
    });
  } else {
    ctx.fillText(
      dateLabel(last.date),
      x(0),
      height - pad.bottom + 12
    );
  }
}

/* =================================
   FORMAT LABEL GRAFIK
================================= */

function compactRupiah(value) {
  const abs = Math.abs(value);

  if (abs >= 1e9) {
    return `Rp${(value / 1e9).toFixed(1)} M`;
  }

  if (abs >= 1e6) {
    return `Rp${(value / 1e6).toFixed(1)} jt`;
  }

  if (abs >= 1e3) {
    return `Rp${(value / 1e3).toFixed(0)} rb`;
  }

  return `Rp${number(value)}`;
}

/* =================================
   RENDER DASHBOARD UTAMA
================================= */

export function bindGrowthTools() {
  renderCompounding();
  renderTargetStatus();
  bindLotCalculator();
}

let lotCalculatorBound = false;

function bindLotCalculator() {
  if (!lotCalculatorBound) {
    ["calcSlPips", "calcLot"].forEach(id => $(id)?.addEventListener("input", renderLotCalculator));
    lotCalculatorBound = true;
  }
  renderLotCalculator();
}

// Lot 0.01: 10 pips XAUUSD = 1 USD.
function renderLotCalculator() {
  const node = $("calcResult");
  if (!node) return;

  const slPips = Number($("calcSlPips")?.value);
  const lot = Number($("calcLot")?.value);

  if (!(slPips > 0) || !(lot > 0)) {
    node.innerHTML = `<p class="calc-note">Isi jarak SL dan lot untuk melihat risikonya.</p>`;
    return;
  }

  const balance = getAccountSummary().balanceBeforeFloating;
  const riskPercent = Number(getGrowthSettings().riskPercent) || 1;
  const allowed = balance * riskPercent / 100;
  const perMicroLot = slPips / 10 * getKursInfo().rate;   // risiko pada lot 0.01
  const risk = perMicroLot * (lot / 0.01);
  const maxLot = Math.floor(allowed / perMicroLot) / 100;
  const maxSlPips = Math.floor(allowed / (getKursInfo().rate * (lot / 0.01)) * 100) / 10;
  const safe = risk <= allowed;
  const share = balance > 0 ? (risk / balance * 100).toLocaleString("id-ID", { maximumFractionDigits: 1 }) : "—";

  node.innerHTML = `
    <div class="growth-target-status">
      <div><span>RISIKO TRANSAKSI INI</span><strong class="${safe ? "growth-positive" : "growth-negative"}">${rupiah(risk)} (${share}%)</strong></div>
      <div><span>BATAS RISIKO ${riskPercent}%</span><strong>${rupiah(allowed)}</strong></div>
      <div><span>LOT MAKSIMAL UNTUK SL INI</span><strong>${maxLot >= 0.01 ? maxLot.toLocaleString("id-ID") : "Tidak ada"}</strong></div>
      <div><span>SL MAKSIMAL UNTUK LOT INI</span><strong>${maxSlPips.toLocaleString("id-ID")} pips</strong></div>
    </div>
    <p class="calc-note ${safe ? "growth-positive" : "growth-negative"}">${safe
      ? "Risiko masih dalam batas."
      : maxLot >= 0.01
        ? "Risiko melebihi batas. Kecilkan lot."
        : "Risiko melebihi batas bahkan di lot 0,01. Sebaiknya lewati setup ini."}</p>
  `;
}

function getPlan() {
  const c = tradingData.compounding || {};
  return {
    capital: Number(c.capital) || 0,
    target: Number(c.target) || 0,
    startDate: c.startDate,
    endDate: c.endDate,
    holidays: new Set(c.holidays || [])
  };
}

// Jumlah hari trading (Senin–Jumat, di luar libur) dari "from" sampai "to", dibatasi periode rencana.
function countTradingDays(plan, from, to) {
  const first = from > plan.startDate ? from : plan.startDate;
  const last = to < plan.endDate ? to : plan.endDate;
  let count = 0;

  for (const d = new Date(`${first}T00:00:00`); localDateKey(d) <= last; d.setDate(d.getDate() + 1)) {
    if (d.getDay() !== 0 && d.getDay() !== 6 && !plan.holidays.has(localDateKey(d))) count++;
  }

  return count;
}

// Persentase compounding per hari trading agar "balance" mencapai target dalam "days" hari.
function requiredRate(balance, target, days) {
  if (balance <= 0 || days <= 0) return null;
  return Math.max(0, Math.pow(target / balance, 1 / days) - 1);
}

const percent = (rate) => `${(rate * 100).toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;

function renderCompounding() {
  const plan = getPlan();
  const s = getAccountSummary();
  const balance = s.balanceBeforeFloating;
  const today = localDateKey(new Date());

  // Hari yang sudah punya hasil profit/loss dianggap selesai.
  const lastTraded = s.transactions
    .filter(t => t.type === "profit" || t.type === "loss")
    .reduce((last, t) => String(t.date) > last ? String(t.date).slice(0, 10) : last, "");
  let from = today > plan.startDate ? today : plan.startDate;
  if (lastTraded >= from) {
    const next = new Date(`${lastTraded}T00:00:00`);
    next.setDate(next.getDate() + 1);
    from = localDateKey(next);
  }

  const total = countTradingDays(plan, plan.startDate, plan.endDate);
  const remaining = countTradingDays(plan, from, plan.endDate);
  const elapsed = total - remaining;
  const rate = requiredRate(balance, plan.target, remaining);
  const originalRate = requiredRate(plan.capital, plan.target, total);
  const planned = plan.capital * Math.pow(1 + (originalRate || 0), elapsed);
  const gap = balance - planned;
  const reached = balance >= plan.target;

  const result = reached ? "Target tercapai" : rate === null ? "—" : `${percent(rate)} / hari`;
  ["compoundResult", "dashCompoundResult"].forEach(id => setText(id, result));
  const caption = `Saldo ${rupiah(balance)} → target ${rupiah(plan.target)} • sisa ${remaining} dari ${total} hari trading`;
  ["compoundProfit", "dashCompoundProfit"].forEach(id => setText(id, caption));

  const details = `
    <div><span>PROFIT DIBUTUHKAN HARI TRADING BERIKUTNYA</span><strong>${reached || rate === null ? "—" : rupiah(balance * rate)}</strong></div>
    <div><span>TARGET AWAL</span><strong>${originalRate === null ? "—" : `${percent(originalRate)} / hari`}</strong></div>
    <div><span>POSISI TERHADAP TARGET</span><strong class="${gap < 0 ? "growth-negative" : "growth-positive"}">${gap < 0 ? "Tertinggal" : "Unggul"} ${rupiah(Math.abs(gap))}</strong></div>
    <div><span>PROGRES KE TARGET</span><strong>${plan.target > 0 ? (balance / plan.target * 100).toLocaleString("id-ID", { maximumFractionDigits: 1 }) : 0}%</strong></div>
  `;
  const detailNode = $("compoundDetails");
  if (detailNode) detailNode.innerHTML = details;
}

// Tanggal lokal (bukan UTC) agar "hari ini" sesuai zona waktu perangkat.
function localDateKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// Drawdown terbesar dari hasil trading saja; deposit dan withdrawal tidak dihitung sebagai naik/turun.
function getMaxDrawdownPercent(summary) {
  let balance = summary.initial;
  let index = 1;
  let peak = 1;
  let worst = 0;

  for (const item of summary.transactions) {
    const change = Number(item.amount) * TYPES[item.type].sign;

    if ((item.type === "profit" || item.type === "loss") && balance > 0) {
      index *= Math.max(0, balance + change) / balance;
      peak = Math.max(peak, index);
      worst = Math.max(worst, (peak - index) / peak * 100);
    }

    balance += change;
  }

  return worst;
}

function renderTargetStatus() {
  const settings = getGrowthSettings();
  const s = getAccountSummary();
  const now = new Date();
  const today = localDateKey(now);
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  const weekKey = localDateKey(weekStart);
  const monthKey = today.slice(0, 7);
  const starts = { day: today, week: weekKey, month: `${monthKey}-01` };
  const inPeriod = (trade, period) => {
    const date = String(trade.closeDate || trade.date || "").slice(0, 10);
    if (period === "month") return date.slice(0, 7) === monthKey;
    return date >= starts[period] && date <= today;
  };
  const sumPeriod = period => s.transactions.filter(t => inPeriod(t, period) && ["profit", "loss"].includes(t.type)).reduce((sum,t)=>sum + (Number(t.amount)||0) * (t.type === "loss" ? -1 : 1), 0);
  const openingBalance = period => s.transactions
    .filter(t => String(t.date || "").slice(0, 10) < starts[period])
    .reduce((sum, t) => sum + Number(t.amount) * TYPES[t.type].sign, s.initial);
  const plan = getPlan();
  const ends = {
    day: today,
    week: localDateKey(new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + 6)),
    month: localDateKey(new Date(now.getFullYear(), now.getMonth() + 1, 0))
  };
  const targetText = (manual, period) => {
    let target = Number(manual) || 0;
    if (target <= 0) {
      const days = countTradingDays(plan, starts[period], ends[period]);
      if (!days) return today < plan.startDate ? "Belum mulai" : "Tidak ada hari trading";
      const opening = openingBalance(period);
      const rate = requiredRate(opening, plan.target, countTradingDays(plan, starts[period], plan.endDate));
      if (rate === null) return "—";
      if (opening >= plan.target) return "Target tercapai";
      target = opening * (Math.pow(1 + rate, days) - 1);
    }
    const pnl = sumPeriod(period);
    return `${rupiah(pnl)} / ${rupiah(target)} (${Math.max(0, pnl / target * 100).toFixed(1)}%)`;
  };
  const lossLimit = Math.max(0, openingBalance("day") * (Number(settings.dailyLossLimit) || 0) / 100);
  const drawdown = getMaxDrawdownPercent(s);
  const drawdownLimit = Number(settings.maxDrawdown) || 0;
  const riskAmount = s.balance * (Number(settings.riskPercent) || 0) / 100;
  const status = `
    <div><span>RISIKO NOMINAL / TRANSAKSI</span><strong>${rupiah(riskAmount)}</strong></div>
    <div><span>BATAS RUGI HARIAN</span><strong>${rupiah(lossLimit)}</strong></div>
    <div><span>PROGRES TARGET HARIAN</span><strong>${targetText(settings.dailyTarget, "day")}</strong></div>
    <div><span>PROGRES TARGET MINGGUAN</span><strong>${targetText(settings.weeklyTarget, "week")}</strong></div>
    <div><span>PROGRES TARGET BULANAN</span><strong>${targetText(settings.monthlyTarget, "month")}</strong></div>
    <div><span>MAX DRAWDOWN TARGET</span><strong class="${drawdownLimit > 0 && drawdown >= drawdownLimit ? "growth-negative" : ""}">${drawdown.toLocaleString("id-ID", { maximumFractionDigits: 1 })}% / batas ${drawdownLimit}%</strong></div>
  `;
  const statusNode = $("growthTargetStatus");
  if (statusNode) statusNode.innerHTML = status;

  const summaryNode = $("dashSummary");
  if (summaryNode) summaryNode.innerHTML = `
    <div><span>SALDO SAAT INI</span><strong>${rupiah(s.balanceBeforeFloating)}</strong></div>
    <div><span>TARGET HARI INI</span><strong>${targetText(settings.dailyTarget, "day")}</strong></div>
    <div><span>BATAS RUGI HARIAN</span><strong>${rupiah(lossLimit)}</strong></div>
    <div><span>PROGRES KE 112 JUTA</span><strong>${(s.balanceBeforeFloating / plan.target * 100).toLocaleString("id-ID", { maximumFractionDigits: 1 })}%</strong></div>
  `;
}

export function renderTradingDashboard() {
  const root = $("trading-growth");

  if (!root) return;

  const s = getAccountSummary();
  bindGrowthTools();

  /* SALDO DAN HASIL TRADING */

  setText(
    "growthCurrentBalance",
    rupiah(s.balanceBeforeFloating)
  );
  setText("growthEquityBalance", rupiah(s.balance));

  setText(
    "growthTotalProfit",
    rupiah(s.profits)
  );

  setText(
    "growthTotalLoss",
    rupiah(s.losses)
  );

  setText(
    "growthTotalWithdrawal",
    rupiah(s.withdrawals)
  );

  setText(
    "growthInitialBalance",
    rupiah(s.initial)
  );

  setText(
    "growthNetProfit",
    rupiah(s.net)
  );

  setText(
    "growthPercentage",
    `${s.growth >= 0 ? "+" : ""}${s.growth.toLocaleString(
      "id-ID",
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }
    )}%`
  );

  setText(
    "growthTotalDeposit",
    rupiah(s.deposits)
  );

  const monthlyNode = $("growthMonthlyPerformance");

  if (monthlyNode) {
    monthlyNode.textContent =
      `${s.monthlyNet >= 0 ? "+" : "−"}${rupiah(Math.abs(s.monthlyNet))}`;

    monthlyNode.classList.toggle(
      "growth-negative",
      s.monthlyNet < 0
    );

    monthlyNode.classList.toggle(
      "growth-positive",
      s.monthlyNet >= 0
    );
  }

  setText(
    "growthMonthlyCaption",
    s.monthlyTransactionCount
      ? `${s.monthlyTransactionCount} transaksi bulan ini (profit − loss)`
      : "Belum ada transaksi bulan ini"
  );

  setText(
    "growthTransactionCount",
    `${s.transactions.length} TRANSAKSI`
  );

  /* ANIMASI KEMUNCULAN ANGKA */

  [
    "growthCurrentBalance",
    "growthEquityBalance",
    "growthTotalProfit",
    "growthTotalLoss",
    "growthTotalWithdrawal",
    "growthInitialBalance",
    "growthNetProfit",
    "growthPercentage",
    "growthTotalDeposit",
    "growthMonthlyPerformance"
  ].forEach(id => {
    const node = $(id);

    if (!node) return;

    node.classList.remove("metric-reveal");
    void node.offsetWidth;
    node.classList.add("metric-reveal");
  });

  /* WARNA NET PROFIT / LOSS */

  const netNode = $("growthNetProfit");

  if (netNode) {
    netNode.classList.toggle(
      "growth-negative",
      s.net < 0
    );

    netNode.classList.toggle(
      "growth-positive",
      s.net >= 0
    );
  }

  /* PERBARUI TAMPILAN */

  cleanDashboardText();
  startTimestamp();
  renderRows(s);
  drawChart(s.history);
}

/* =================================
   RESPONSIVE GRAFIK
================================= */

window.addEventListener("resize", () => {
  const root = $("trading-growth");

  if (root && root.classList.contains("active")) {
    const summary = getAccountSummary();
    drawChart(summary.history);
  }
});

window.addEventListener("cp:trades-updated", () => {
  if ($("trading-growth")?.classList.contains("active")) renderTradingDashboard();
});
window.addEventListener("cp:growth-updated", () => {
  if ($("trading-growth")?.classList.contains("active")) renderTradingDashboard();
});

export function getTradingAccountSnapshot() { return getAccountSummary(); }
