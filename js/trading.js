import { tradingData } from "./trading-data.js";

const $ = (id) => document.getElementById(id);
const TYPES = {
  deposit: { label: "DEPOSIT", sign: 1 },
  withdrawal: { label: "WITHDRAWAL", sign: -1 },
  profit: { label: "PROFIT", sign: 1 },
  loss: { label: "LOSS", sign: -1 }
};

const rupiah = (value) => new Intl.NumberFormat("id-ID", {
  style: "currency", currency: "IDR", maximumFractionDigits: 0
}).format(Number(value) || 0);

const number = (value) => new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 }).format(value);
const dateLabel = (value) => {
  if (!value) return "—";
  const d = new Date(`${value}T00:00:00`);
  return Number.isNaN(d.getTime()) ? value : new Intl.DateTimeFormat("id-ID", { day:"2-digit", month:"short", year:"numeric" }).format(d);
};

function getAccountSummary() {
  const initial = Number(tradingData.initialBalance) || 0;
  const transactions = [...(tradingData.transactions || [])]
    .filter(item => item && TYPES[item.type] && Number.isFinite(Number(item.amount)) && Number(item.amount) >= 0)
    .sort((a,b) => String(a.date).localeCompare(String(b.date)));

  let balance = initial;
  let deposits = 0, withdrawals = 0, profits = 0, losses = 0;
  const history = [{ date: tradingData.startDate || "", label: "Modal awal", balance }];

  for (const item of transactions) {
    const amount = Number(item.amount);
    if (item.type === "deposit") deposits += amount;
    if (item.type === "withdrawal") withdrawals += amount;
    if (item.type === "profit") profits += amount;
    if (item.type === "loss") losses += amount;
    balance += amount * TYPES[item.type].sign;
    history.push({ ...item, balance });
  }

  const net = profits - losses;
  const growth = initial > 0 ? (net / initial) * 100 : 0;
  return { initial, transactions, balance, deposits, withdrawals, profits, losses, net, growth, history };
}

function setText(id, value) { const node = $(id); if (node) node.textContent = value; }

function renderRows(summary) {
  const body = $("growthTransactionRows");
  if (!body) return;
  if (!summary.transactions.length) {
    body.innerHTML = '<tr><td colspan="5" class="growth-empty-cell">Belum ada transaksi. Tambahkan data melalui js/trading-data.js.</td></tr>';
    return;
  }

  let balance = summary.initial;
  body.innerHTML = summary.transactions.map(item => {
    const amount = Number(item.amount);
    balance += amount * TYPES[item.type].sign;
    const positive = item.type === "profit" || item.type === "deposit";
    const amountText = `${positive ? "+" : "−"}${rupiah(amount)}`;
    return `<tr>
      <td>${dateLabel(item.date)}</td>
      <td><span class="growth-type ${item.type}">${TYPES[item.type].label}</span></td>
      <td>${escapeHTML(item.note || "—")}</td>
      <td class="number-cell ${positive ? "growth-positive" : "growth-negative"}">${amountText}</td>
      <td class="number-cell">${rupiah(balance)}</td>
    </tr>`;
  }).join("");
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" })[char]);
}

function drawChart(history) {
  const canvas = $("growthBalanceChart");
  const empty = $("growthChartEmpty");
  if (!canvas) return;
  const points = history || [];
  if (empty) empty.hidden = points.length > 1;

  const rect = canvas.getBoundingClientRect();
  const width = Math.max(300, Math.floor(rect.width || 600));
  const height = 280;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = width * dpr; canvas.height = height * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);

  const pad = { left: 76, right: 18, top: 22, bottom: 38 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const values = points.map(p => p.balance);
  let min = Math.min(...values), max = Math.max(...values);
  if (min === max) { const gap = Math.max(Math.abs(min) * .08, 100000); min -= gap; max += gap; }
  const extra = (max - min) * .15; min = Math.max(0, min - extra); max += extra;
  const x = i => pad.left + (points.length <= 1 ? plotW / 2 : (i / (points.length - 1)) * plotW);
  const y = v => pad.top + ((max - v) / (max - min)) * plotH;

  ctx.font = "10px DM Sans, sans-serif";
  ctx.textAlign = "right"; ctx.textBaseline = "middle";
  for (let i = 0; i <= 4; i++) {
    const val = min + (max - min) * i / 4;
    const yy = y(val);
    ctx.strokeStyle = "rgba(150,155,168,.16)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(pad.left, yy); ctx.lineTo(width - pad.right, yy); ctx.stroke();
    ctx.fillStyle = "#969ba8"; ctx.fillText(compactRupiah(val), pad.left - 9, yy);
  }

  if (points.length > 1) {
    const gradient = ctx.createLinearGradient(0, pad.top, 0, height - pad.bottom);
    gradient.addColorStop(0, "rgba(215,173,98,.25)"); gradient.addColorStop(1, "rgba(215,173,98,0)");
    ctx.beginPath(); points.forEach((p,i) => i ? ctx.lineTo(x(i),y(p.balance)) : ctx.moveTo(x(i),y(p.balance)));
    ctx.lineTo(x(points.length-1), height-pad.bottom); ctx.lineTo(x(0), height-pad.bottom); ctx.closePath(); ctx.fillStyle = gradient; ctx.fill();
    ctx.beginPath(); points.forEach((p,i) => i ? ctx.lineTo(x(i),y(p.balance)) : ctx.moveTo(x(i),y(p.balance)));
    ctx.strokeStyle = "#d7ad62"; ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.stroke();
  }

  const last = points[points.length-1];
  ctx.beginPath(); ctx.arc(x(points.length-1), y(last.balance), 4, 0, Math.PI*2); ctx.fillStyle = "#f0d49b"; ctx.fill();
  ctx.textAlign = "center"; ctx.textBaseline = "top"; ctx.fillStyle = "#969ba8";
  if (points.length > 1) {
    const indexes = [...new Set([0, Math.floor((points.length-1)/2), points.length-1])];
    indexes.forEach(i => ctx.fillText(dateLabel(points[i].date), x(i), height-pad.bottom+12));
  } else {
    ctx.fillText(dateLabel(last.date), x(0), height-pad.bottom+12);
  }
}

function compactRupiah(value) {
  const abs = Math.abs(value);
  if (abs >= 1e9) return `Rp${(value/1e9).toFixed(1)} M`;
  if (abs >= 1e6) return `Rp${(value/1e6).toFixed(1)} jt`;
  if (abs >= 1e3) return `Rp${(value/1e3).toFixed(0)} rb`;
  return `Rp${number(value)}`;
}

export function renderTradingDashboard() {
  const root = $("trading-growth");
  if (!root) return;
  const s = getAccountSummary();
  setText("growthCurrentBalance", rupiah(s.balance));
  setText("growthTotalProfit", rupiah(s.profits));
  setText("growthTotalLoss", rupiah(s.losses));
  setText("growthTotalWithdrawal", rupiah(s.withdrawals));
  setText("growthInitialBalance", rupiah(s.initial));
  setText("growthNetProfit", rupiah(s.net));
  setText("growthPercentage", `${s.growth >= 0 ? "+" : ""}${s.growth.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`);
  setText("growthTotalDeposit", rupiah(s.deposits));
  setText("growthTransactionCount", `${s.transactions.length} TRANSAKSI`);
  setText("growthLastUpdated", `Diperbarui ${new Intl.DateTimeFormat("id-ID", { dateStyle:"medium", timeStyle:"short" }).format(new Date())}`);
  const netNode = $("growthNetProfit");
  if (netNode) netNode.classList.toggle("growth-negative", s.net < 0);
  if (netNode) netNode.classList.toggle("growth-positive", s.net >= 0);
  renderRows(s);
  drawChart(s.history);
}

window.addEventListener("resize", () => {
  if (document.getElementById("trading-growth")?.classList.contains("active")) renderTradingDashboard();
});
