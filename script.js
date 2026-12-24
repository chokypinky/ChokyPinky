import {
  renderEducationDashboard,
  renderRoadmap,
  openLevel
} from "../education/education.js";

import { renderTradingDashboard, getTradingAccountSnapshot } from "../pertumbuhan-akun/trading.js";
import { renderTradingJournal } from "../journal-trading/journal.js";
import { getTrades, getGrowthSettings, getUiSettings, saveUiSettings } from "../core/trading-store.js";

const $ = (id) => document.getElementById(id);

function formatMoney(value, currency = "IDR") {
  try { return new Intl.NumberFormat("id-ID", { style: "currency", currency, maximumFractionDigits: 2 }).format(Number(value) || 0); }
  catch { return `${Number(value) || 0} ${currency}`; }
}

function drawDashboardChart(trades) {
  const canvas = $("dashboardEquityChart");
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(280, rect.width || 600);
  const height = 180;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = width * dpr; canvas.height = height * dpr;
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  const values = [0];
  trades.slice().sort((a,b) => String(a.closeDate || a.date).localeCompare(String(b.closeDate || b.date))).forEach(t => values.push(values[values.length - 1] + (Number(t.pnl) || 0)));
  const pad = 18, min = Math.min(0, ...values), max = Math.max(1, ...values), span = max - min || 1;
  ctx.strokeStyle = "rgba(215,173,98,.15)"; ctx.lineWidth = 1;
  for (let i=0;i<4;i++){const y=pad+i*(height-pad*2)/3;ctx.beginPath();ctx.moveTo(pad,y);ctx.lineTo(width-pad,y);ctx.stroke();}
  if (trades.length) {
    ctx.beginPath(); values.forEach((v,i)=>{const x=pad+i*(width-pad*2)/Math.max(1,values.length-1);const y=height-pad-(v-min)/span*(height-pad*2);i?ctx.lineTo(x,y):ctx.moveTo(x,y);});
    ctx.strokeStyle="#d7ad62";ctx.lineWidth=2.5;ctx.lineJoin="round";ctx.stroke();
  } else { ctx.fillStyle="#969ba8";ctx.font="12px DM Sans";ctx.textAlign="center";ctx.fillText("Grafik akan muncul setelah transaksi dicatat",width/2,height/2); }
}

function renderDashboardPerformance() {
  const trades = getTrades().filter(t => ["WIN","LOSS","BE"].includes(String(t.result).toUpperCase()));
  const wins = trades.filter(t => t.result === "WIN");
  const losses = trades.filter(t => t.result === "LOSS");
  const net = trades.reduce((sum,t)=>sum+(Number(t.pnl)||0),0);
  const avgWin = wins.length ? wins.reduce((sum,t)=>sum+Math.max(0,Number(t.pnl)||0),0)/wins.length : 0;
  const avgLoss = losses.length ? losses.reduce((sum,t)=>sum+Math.abs(Math.min(0,Number(t.pnl)||0)),0)/losses.length : 0;
  const prefs = getGrowthSettings();
  const account = getTradingAccountSnapshot();
  const seedInitial = Number(prefs.initialBalance) || Number(account.initial) || 0;
  const base = account.balanceBeforeFloating;
  const equity = account.balance;
  const values = { dashInitial: formatMoney(seedInitial), dashBalance: formatMoney(base), dashEquity: formatMoney(equity), dashPnl: `${account.net>=0?"+":""}${formatMoney(account.net,"IDR")}`, dashWinRate: `${trades.length ? (wins.length/trades.length*100).toFixed(1) : "0.0"}%`, dashRR: avgLoss ? `1 : ${(avgWin/avgLoss).toFixed(2)}` : "—", dashTrades: String(trades.length) };
  Object.entries(values).forEach(([id,value])=>{const node=$(id);if(node)node.textContent=value;});
  const pnlNode=$("dashPnl"); if(pnlNode) pnlNode.classList.toggle("negative-text",account.net<0);
  const recent=$("dashboardRecentTrades");
  if(recent) recent.innerHTML = trades.length ? trades.slice().sort((a,b)=>String(b.closeDate||b.date).localeCompare(String(a.closeDate||a.date))).slice(0,5).map(t=>`<div class="dashboard-recent-row"><span><strong>${String(t.symbol||"XAUUSD").replace(/[<>]/g,"")}</strong><small>${String(t.direction||"")} • ${String(t.date||"")}</small></span><b class="${Number(t.pnl)>=0?"positive-text":"negative-text"}">${Number(t.pnl)>=0?"+":""}${formatMoney(t.pnl,"USD")}</b></div>`).join("") : `<p class="dashboard-empty">Belum ada transaksi tercatat.</p>`;
  drawDashboardChart(trades);
}

function showToast(message, type = "success") {
  let toast = $("cpToast");
  if (!toast) { toast=document.createElement("div");toast.id="cpToast";toast.className="cp-toast";toast.setAttribute("role","status");document.body.appendChild(toast); }
  toast.textContent=message;toast.dataset.type=type;toast.classList.add("visible");
  clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove("visible"),2600);
}

function initUiPreferences() {
  const prefs=getUiSettings();
  document.body.classList.toggle("light-theme",prefs.theme==="light");
  document.body.classList.toggle("sidebar-collapsed",Boolean(prefs.compactSidebar));
  $("themeToggle")?.addEventListener("click",()=>{prefs.theme=document.body.classList.contains("light-theme")?"dark":"light";document.body.classList.toggle("light-theme",prefs.theme==="light");saveUiSettings(prefs);showToast(`Tema ${prefs.theme==="light"?"terang":"gelap"} aktif.`);});
  $("sidebarCollapse")?.addEventListener("click",()=>{prefs.compactSidebar=!document.body.classList.contains("sidebar-collapsed");document.body.classList.toggle("sidebar-collapsed",prefs.compactSidebar);saveUiSettings(prefs);});
  window.addEventListener("cp:toast", event => showToast(event.detail?.message || "Selesai.", event.detail?.type || "success"));
}

/* ============================================================
   DASHBOARD
============================================================ */

/* ============================================================
   INSTALL TRADING JOURNAL
   Halaman dibuat secara dinamis.
   Menu lama tetap digunakan.
============================================================ */

function installJournalPage() {

  // Memuat stylesheet tambahan.
  if (!document.querySelector('link[data-journal-style]')) {
    const stylesheet = document.createElement("link");

    stylesheet.rel = "stylesheet";
    stylesheet.href = "./journal-trading/journal.css";
    stylesheet.dataset.journalStyle = "true";

    document.head.appendChild(stylesheet);
  }

  // Menambahkan menu Trading Journal jika belum ada.
  const navigation = document.querySelector(".navigation");

  if (
    navigation &&
    !document.querySelector('[data-page="trading-journal"]')
  ) {
    const link = document.createElement("a");

    link.href = "#trading-journal";
    link.className = "nav-link";
    link.dataset.page = "trading-journal";
    link.textContent = "▣ Trading Journal";

    navigation.appendChild(link);
  }

  // Membuat halaman Trading Journal.
  const main = document.querySelector(".main-content");
  const profile = $("profile");

  if (main && profile && !$("trading-journal")) {
    const section = document.createElement("section");

    section.className = "page-section";
    section.id = "trading-journal";

    section.innerHTML = `

      <!-- HEADER -->

      <div class="page-heading journal-heading">

        <span class="eyebrow">
          CHOKY PINKY • PERFORMANCE &amp; RISK
        </span>

        <h1>
          Trading <span class="gold-text">Journal</span>
        </h1>

        <p>
          Catat transaksi, ukur performa, dan jaga disiplin
          trading XAUUSD.
        </p>

      </div>


      <!-- HERO -->

      <div class="journal-hero">

        <div class="journal-hero-mark">
          ✦
        </div>

        <div>

          <span class="eyebrow">
            TRADING IS A PROCESS
          </span>

          <h2>
            Jangan hanya melihat hasil. Pahami prosesnya.
          </h2>

          <p>
            Semua statistik dihitung dari riwayat transaksi
            yang kamu catat secara manual.
          </p>

        </div>

      </div>


      <!-- OVERVIEW -->

      <div class="journal-section-heading">

        <div>
          <span class="eyebrow">
            PERFORMANCE OVERVIEW
          </span>

          <h2>
            Ringkasan Performa
          </h2>
        </div>

        <span
          class="journal-total"
          id="journalTradeCount"
        >
          0 TRANSAKSI
        </span>

      </div>

      <div
        class="journal-overview"
        id="journalOverview"
      ></div>

      <div
        class="journal-best-worst"
        id="journalBestWorst"
      ></div>


      <!-- CHARTS -->

      <div class="journal-section-heading">

        <div>
          <span class="eyebrow">
            PERFORMANCE ANALYSIS
          </span>

          <h2>
            Grafik Performa
          </h2>
        </div>

      </div>

      <div class="journal-chart-grid">

        <article class="journal-panel">

          <div class="journal-panel-title">
            <h3>Performa Harian</h3>
            <span>NET P/L</span>
          </div>

          <canvas id="journalDailyChart"></canvas>

          <p
            id="journalDailyEmpty"
            class="journal-chart-empty"
            hidden
          >
            Belum ada data transaksi.
          </p>

        </article>


        <article class="journal-panel">

          <div class="journal-panel-title">
            <h3>Performa Mingguan</h3>
            <span>NET P/L</span>
          </div>

          <canvas id="journalWeeklyChart"></canvas>

          <p
            id="journalWeeklyEmpty"
            class="journal-chart-empty"
            hidden
          >
            Belum ada data transaksi.
          </p>

        </article>


        <article class="journal-panel">

          <div class="journal-panel-title">
            <h3>Performa Bulanan</h3>
            <span>NET P/L</span>
          </div>

          <canvas id="journalMonthlyChart"></canvas>

          <p
            id="journalMonthlyEmpty"
            class="journal-chart-empty"
            hidden
          >
            Belum ada data transaksi.
          </p>

        </article>

      </div>


      <!-- TRADE HISTORY -->

      <div class="journal-section-heading">

        <div>
          <span class="eyebrow">
            TRADE HISTORY
          </span>

          <h2>
            Riwayat Transaksi
          </h2>
        </div>

      </div>


      <div class="journal-panel journal-history">

        <div class="journal-filters">

          <input
            id="journalSearch"
            type="search"
            placeholder="Cari ID, setup, sesi, catatan..."
          >

          <select id="journalPeriodFilter">

            <option value="ALL">
              Semua Periode
            </option>

            <option value="TODAY">
              Hari Ini
            </option>

            <option value="WEEK">
              Minggu Ini
            </option>

            <option value="MONTH">
              Bulan Ini
            </option>

          </select>


          <select id="journalDirectionFilter">

            <option value="ALL">
              BUY &amp; SELL
            </option>

            <option value="BUY">
              BUY
            </option>

            <option value="SELL">
              SELL
            </option>

          </select>


          <select id="journalResultFilter">

            <option value="ALL">
              Semua Hasil
            </option>

            <option value="WIN">
              WIN
            </option>

            <option value="LOSS">
              LOSS
            </option>

            <option value="BE">
              BREAKEVEN
            </option>

          </select>

        </div>


        <div class="journal-table-scroll">

          <table class="journal-table">

            <thead>
              <tr>
                <th>TANGGAL</th>
                <th>POSISI</th>
                <th>ENTRY / EXIT</th>
                <th>SL / TP</th>
                <th>LOT</th>
                <th>HASIL</th>
                <th>PIPS</th>
                <th>NET P/L</th>
                <th>RISIKO</th>
              </tr>
            </thead>

            <tbody id="journalTradeRows"></tbody>

          </table>

        </div>

      </div>


      <!-- ZONES -->

      <div class="journal-section-heading">

        <div>
          <span class="eyebrow">
            BUY &amp; SELL PLANNING
          </span>

          <h2>
            Zona Trading
          </h2>
        </div>

      </div>


      <div class="journal-panel">

        <div class="journal-zone-tabs">

          <button
            type="button"
            class="active"
            data-journal-zone="ACTIVE"
          >
            Zona Aktif
          </button>

          <button
            type="button"
            data-journal-zone="HISTORY"
          >
            Riwayat Zona
          </button>

        </div>

        <div id="journalZones"></div>

      </div>


      <!-- RISK MANAGEMENT -->

      <div class="journal-section-heading">

        <div>
          <span class="eyebrow">
            RISK MANAGEMENT
          </span>

          <h2>
            Kontrol Risiko
          </h2>
        </div>

      </div>


      <div id="journalRiskAlert"></div>

      <div
        class="journal-risk-grid"
        id="journalRiskCards"
      ></div>


      <div class="journal-risk-reminder">

        <strong>
          Aturan Disiplin Choky Pinky
        </strong>

        <p>
          Jika sudah mengalami 3 transaksi loss dalam satu hari,
          berhenti trading. Jangan mengejar kerugian dengan
          memaksakan entry baru.
        </p>

      </div>

    `;

    main.insertBefore(section, profile);
  }


  // ==========================================================
  // DASHBOARD GREETING
  // ==========================================================

  const hero = document.querySelector(
    "#dashboard .hero-content"
  );

  if (hero && !$("dashboardGreeting")) {
    const greeting = document.createElement("p");

    greeting.id = "dashboardGreeting";
    greeting.className = "dashboard-greeting";

    const hour = new Date().getHours();

    const phrase =
      hour < 11
        ? "Selamat pagi"
        : hour < 15
          ? "Selamat siang"
          : hour < 18
            ? "Selamat sore"
            : "Selamat malam";

    greeting.textContent = `${phrase}, Trader.`;

    hero.insertBefore(
      greeting,
      hero.firstElementChild
    );
  }


  // ==========================================================
  // GROWTH MONTHLY CARD
  // Tetap mempertahankan tambahan pada fitur Pertumbuhan Akun.
  // ==========================================================

  const secondary = document.querySelector(
    "#trading-growth .growth-secondary-grid"
  );

  if (secondary && !$("growthMonthlyPerformance")) {
    const card = document.createElement("article");

    card.className = "growth-mini-card growth-monthly-card";

    card.innerHTML = `
      <span>PERFORMA BULAN INI</span>

      <strong id="growthMonthlyPerformance">
        —
      </strong>

      <small id="growthMonthlyCaption">
        Belum ada transaksi bulan ini
      </small>
    `;

    secondary.appendChild(card);
  }


  // ==========================================================
  // FOOTER EXTRA
  // ==========================================================

  const footer = document.querySelector(".footer");

  if (
    footer &&
    !footer.querySelector(".footer-extra")
  ) {
    const extra = document.createElement("small");

    extra.className = "footer-extra";

    extra.textContent =
      "Berpikir mandiri • Disiplin • Kelola risiko";

    footer.appendChild(extra);
  }

}


/* ============================================================
   NAVIGASI HALAMAN
============================================================ */

function navigateTo(pageId) {
  if (!document.getElementById(pageId)) return;

  history.pushState(
    {
      appNavigation: true,
      page: pageId
    },
    "",
    `#${pageId}`
  );

  showPage(pageId);

  if (pageId === "dashboard") renderDashboardPerformance();

  if (pageId === "trading-growth") {
    renderTradingDashboard();
  }

  if (pageId === "trading-journal") {
    renderTradingJournal();
  }
}

function showPage(pageId) {
  const main = $("mainContent") || document.querySelector(".main-content");
  if (main) { main.setAttribute("aria-busy", "true"); document.body.classList.add("page-loading"); }
  window.setTimeout(() => { if (main) main.setAttribute("aria-busy", "false"); document.body.classList.remove("page-loading"); }, 180);
  $("lessonPage").classList.add("hidden");

  document.querySelectorAll(".page-section").forEach(section => {
    section.classList.toggle(
      "active",
      section.id === pageId
    );
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle(
      "active",
      link.dataset.page === pageId
    );
  });

  $("sidebar").classList.remove("open");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


/* ============================================================
   MEMBACA HALAMAN DARI RIWAYAT BROWSER
============================================================ */

function restorePageFromHistory() {
  const hash = location.hash.replace("#", "");

  const lessonMatch = hash.match(/^lesson-(\d+)$/);

  if (lessonMatch) {
    openLevel(
      Number(lessonMatch[1]),
      null,
      false
    );

    return;
  }

  const validPages = [
    "dashboard",
    "roadmap",
    "brokers",
    "profile",
    "trading-growth",
    "trading-journal"
  ];

  if (validPages.includes(hash)) {
    showPage(hash);

    if (hash === "trading-growth") {
      renderTradingDashboard();
    }

    if (hash === "trading-journal") {
      renderTradingJournal();
    }

    return;
  }

  showPage("dashboard");
}


/* ============================================================
   INSTALL FITUR TAMBAHAN
============================================================ */

installJournalPage();


/* ============================================================
   KLIK NAVIGASI
============================================================ */

document.querySelectorAll(".nav-link").forEach(link => {

  link.addEventListener("click", event => {

    event.preventDefault();

    const page = link.dataset.page;

    if (page) {
      navigateTo(page);
    }

  });

});


/* ============================================================
   TOMBOL KEMBALI DI HALAMAN MATERI
============================================================ */

$("backButton").addEventListener("click", () => {
  history.back();
});


/* ============================================================
   TOMBOL MENU MOBILE
============================================================ */

$("menuToggle").addEventListener("click", () => {
  $("sidebar").classList.toggle("open");
});


/* ============================================================
   TOMBOL BACK HP / BROWSER
============================================================ */

window.addEventListener("popstate", () => {
  restorePageFromHistory();
});


/* ============================================================
   TAHUN FOOTER
============================================================ */

$("currentYear").textContent = new Date().getFullYear();


/* ============================================================
   RENDER AWAL
============================================================ */

renderEducationDashboard();
renderRoadmap();
initUiPreferences();
renderDashboardPerformance();
window.addEventListener("cp:trades-updated", renderDashboardPerformance);
window.addEventListener("cp:growth-updated", renderDashboardPerformance);
window.addEventListener("cp:storage-error", () => showToast("Penyimpanan browser penuh atau tidak tersedia.", "error"));


/* ============================================================
   HALAMAN AWAL
============================================================ */

const initialHash = location.hash.replace("#", "");

const initialLesson = initialHash.match(/^lesson-(\d+)$/);

if (initialLesson) {

  history.replaceState(
    {
      appNavigation: true,
      page: "lesson",
      levelIndex: Number(initialLesson[1])
    },
    "",
    location.href
  );

  openLevel(
    Number(initialLesson[1]),
    null,
    false
  );

} else {

  const validPages = [
    "dashboard",
    "roadmap",
    "brokers",
    "profile",
    "trading-growth",
    "trading-journal"
  ];

  const initialPage = validPages.includes(initialHash)
    ? initialHash
    : "dashboard";

  history.replaceState(
    {
      appNavigation: true,
      page: initialPage
    },
    "",
    `#${initialPage}`
  );

  showPage(initialPage);

  if (initialPage === "trading-growth") {
    renderTradingDashboard();
  }

  if (initialPage === "trading-journal") {
    renderTradingJournal();
  }

}
