
import { levels } from "../levels/index.js";
import { renderTradingDashboard } from "../pertumbuhan-akun/trading.js";
import { renderTradingJournal } from "../journal-trading/journal.js";

const $ = (id) => document.getElementById(id);

/* ============================================================
   UTILITIES
============================================================ */

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function safeRender(callback, featureName) {
  try {
    callback();
  } catch (error) {
    console.error(`Gagal menjalankan ${featureName}:`, error);
  }
}

/* ============================================================
   DASHBOARD
============================================================ */

function totalLessonCount() {
  return levels.reduce(
    (sum, level) => sum + (level.lessons?.length || 0),
    0
  );
}

function renderDashboard() {
  const totalLevels = $("totalLevels");
  const totalLessons = $("totalLessons");

  if (totalLevels) totalLevels.textContent = levels.length;
  if (totalLessons) totalLessons.textContent = totalLessonCount();
}

/* ============================================================
   INSTALL TRADING JOURNAL
============================================================ */

function installJournalPage() {

  // Stylesheet
  if (!document.querySelector("[data-journal-style]")) {
    const stylesheet = document.createElement("link");

    stylesheet.rel = "stylesheet";
    stylesheet.href = "./journal-trading/journal.css";
    stylesheet.dataset.journalStyle = "true";

    document.head.appendChild(stylesheet);
  }

  // Menu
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

  // Halaman Journal
  const main = document.querySelector(".main-content");
  const profile = $("profile");

  if (main && profile && !$("trading-journal")) {
    const section = document.createElement("section");

    section.className = "page-section";
    section.id = "trading-journal";

    section.innerHTML = `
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

      <div class="journal-hero">
        <div class="journal-hero-mark">✦</div>

        <div>
          <span class="eyebrow">TRADING IS A PROCESS</span>

          <h2>
            Jangan hanya melihat hasil. Pahami prosesnya.
          </h2>

          <p>
            Semua statistik dihitung dari riwayat transaksi
            yang kamu catat secara manual.
          </p>
        </div>
      </div>

      <div class="journal-section-heading">
        <div>
          <span class="eyebrow">PERFORMANCE OVERVIEW</span>
          <h2>Ringkasan Performa</h2>
        </div>

        <span class="journal-total" id="journalTradeCount">
          0 TRANSAKSI
        </span>
      </div>

      <div class="journal-overview" id="journalOverview"></div>
      <div class="journal-best-worst" id="journalBestWorst"></div>

      <div class="journal-section-heading">
        <div>
          <span class="eyebrow">PERFORMANCE ANALYSIS</span>
          <h2>Grafik Performa</h2>
        </div>
      </div>

      <div class="journal-chart-grid">
        <article class="journal-panel">
          <div class="journal-panel-title">
            <h3>Performa Harian</h3>
            <span>NET P/L</span>
          </div>

          <canvas id="journalDailyChart"></canvas>

          <p id="journalDailyEmpty" class="journal-chart-empty" hidden>
            Belum ada data transaksi.
          </p>
        </article>

        <article class="journal-panel">
          <div class="journal-panel-title">
            <h3>Performa Mingguan</h3>
            <span>NET P/L</span>
          </div>

          <canvas id="journalWeeklyChart"></canvas>

          <p id="journalWeeklyEmpty" class="journal-chart-empty" hidden>
            Belum ada data transaksi.
          </p>
        </article>

        <article class="journal-panel">
          <div class="journal-panel-title">
            <h3>Performa Bulanan</h3>
            <span>NET P/L</span>
          </div>

          <canvas id="journalMonthlyChart"></canvas>

          <p id="journalMonthlyEmpty" class="journal-chart-empty" hidden>
            Belum ada data transaksi.
          </p>
        </article>
      </div>

      <div class="journal-section-heading">
        <div>
          <span class="eyebrow">TRADE HISTORY</span>
          <h2>Riwayat Transaksi</h2>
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
            <option value="ALL">Semua Periode</option>
            <option value="TODAY">Hari Ini</option>
            <option value="WEEK">Minggu Ini</option>
            <option value="MONTH">Bulan Ini</option>
          </select>

          <select id="journalDirectionFilter">
            <option value="ALL">BUY &amp; SELL</option>
            <option value="BUY">BUY</option>
            <option value="SELL">SELL</option>
          </select>

          <select id="journalResultFilter">
            <option value="ALL">Semua Hasil</option>
            <option value="WIN">WIN</option>
            <option value="LOSS">LOSS</option>
            <option value="BE">BREAKEVEN</option>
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

      <div class="journal-section-heading">
        <div>
          <span class="eyebrow">BUY &amp; SELL PLANNING</span>
          <h2>Zona Trading</h2>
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

      <div class="journal-section-heading">
        <div>
          <span class="eyebrow">RISK MANAGEMENT</span>
          <h2>Kontrol Risiko</h2>
        </div>
      </div>

      <div id="journalRiskAlert"></div>
      <div class="journal-risk-grid" id="journalRiskCards"></div>

      <div class="journal-risk-reminder">
        <strong>Aturan Disiplin Choky Pinky</strong>

        <p>
          Jika sudah mengalami 3 transaksi loss dalam satu hari,
          berhenti trading. Jangan mengejar kerugian dengan
          memaksakan entry baru.
        </p>
      </div>
    `;

    main.insertBefore(section, profile);
  }

  // Greeting Dashboard
  const hero = document.querySelector("#dashboard .hero-content");

  if (hero && !$("dashboardGreeting")) {
    const greeting = document.createElement("p");

    greeting.id = "dashboardGreeting";
    greeting.className = "dashboard-greeting";

    const hour = new Date().getHours();

    const phrase =
      hour < 11 ? "Selamat pagi" :
      hour < 15 ? "Selamat siang" :
      hour < 18 ? "Selamat sore" :
      "Selamat malam";

    greeting.textContent = `${phrase}, Trader.`;

    hero.insertBefore(greeting, hero.firstElementChild);
  }

  // Growth Monthly Card
  const secondary = document.querySelector(
    "#trading-growth .growth-secondary-grid"
  );

  if (secondary && !$("growthMonthlyPerformance")) {
    const card = document.createElement("article");

    card.className = "growth-mini-card growth-monthly-card";

    card.innerHTML = `
      <span>PERFORMA BULAN INI</span>

      <strong id="growthMonthlyPerformance">—</strong>

      <small id="growthMonthlyCaption">
        Belum ada transaksi bulan ini
      </small>
    `;

    secondary.appendChild(card);
  }

  // Footer
  const footer = document.querySelector(".footer");

  if (footer && !footer.querySelector(".footer-extra")) {
    const extra = document.createElement("small");

    extra.className = "footer-extra";
    extra.textContent =
      "Berpikir mandiri • Disiplin • Kelola risiko";

    footer.appendChild(extra);
  }
}

/* ============================================================
   RENDER FITUR BERDASARKAN HALAMAN
============================================================ */

function renderPageFeature(pageId) {
  if (pageId === "trading-growth") {
    safeRender(renderTradingDashboard, "Trading Dashboard");
  }

  if (pageId === "trading-journal") {
    safeRender(renderTradingJournal, "Trading Journal");
  }
}

/* ============================================================
   NAVIGASI
============================================================ */

function showPage(pageId) {
  const target = $(pageId);

  if (!target) {
    console.warn(`Halaman tidak ditemukan: ${pageId}`);
    return;
  }

  const lessonPage = $("lessonPage");

  if (lessonPage) {
    lessonPage.classList.add("hidden");
  }

  document.querySelectorAll(".page-section").forEach(section => {
    section.classList.toggle("active", section.id === pageId);
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.page === pageId);
  });

  $("sidebar")?.classList.remove("open");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  renderPageFeature(pageId);
}

function navigateTo(pageId) {
  if (!$ (pageId)) return;

  history.pushState(
    {
      appNavigation: true,
      page: pageId
    },
    "",
    `#${pageId}`
  );

  showPage(pageId);
}

/* ============================================================
   ROADMAP
============================================================ */

function renderRoadmap() {
  const container = $("roadmapGrid");

  if (!container) return;

  container.innerHTML = levels.map((level, index) => `
    <article class="level-card">
      <div class="level-top">
        <span class="level-number">LEVEL ${index}</span>

        <span class="level-status">
          ${level.lessons.length} Materi
        </span>
      </div>

      <h3>${escapeHTML(level.title)}</h3>

      <p>${escapeHTML(level.description)}</p>

      <div class="level-footer">
        <span>${level.lessons.length} materi pembelajaran</span>

        <button class="level-button" data-level="${index}">
          Buka Level →
        </button>
      </div>
    </article>
  `).join("");

  container.querySelectorAll("[data-level]").forEach(button => {
    button.addEventListener("click", () => {
      openLevel(Number(button.dataset.level));
    });
  });
}

/* ============================================================
   MEMBUKA MATERI
============================================================ */

function openLevel(
  levelIndex,
  openLessonIndex = null,
  addHistory = true
) {
  const level = levels[levelIndex];

  if (!level) return;

  if (addHistory) {
    history.pushState(
      {
        appNavigation: true,
        page: "lesson",
        levelIndex
      },
      "",
      `#lesson-${levelIndex}`
    );
  }

  document.querySelectorAll(".page-section").forEach(section => {
    section.classList.remove("active");
  });

  const lessonPage = $("lessonPage");

  if (!lessonPage) return;

  lessonPage.classList.remove("hidden");

  const lessonHeader = $("lessonHeader");
  const lessonList = $("lessonList");

  if (!lessonHeader || !lessonList) return;

  lessonHeader.innerHTML = `
    <div class="lesson-heading">
      <span class="eyebrow">
        LEARNING ROADMAP / LEVEL ${levelIndex}
      </span>

      <h1>${escapeHTML(level.title)}</h1>

      <p>${escapeHTML(level.description)}</p>
    </div>
  `;

  lessonList.innerHTML = level.lessons.map(
    (lesson, lessonIndex) => `
      <article class="lesson-item" id="lesson-${lessonIndex}">
        <button
          class="lesson-title"
          data-lesson="${lessonIndex}"
        >
          <span>
            MATERI ${lessonIndex + 1}
            · ${escapeHTML(lesson.title)}
          </span>

          <span class="lesson-toggle">+</span>
        </button>

        <div
          class="lesson-body material-content hidden"
          id="body-${lessonIndex}"
        >
          ${lesson.content}
        </div>
      </article>
    `
  ).join("");

  lessonList.querySelectorAll("[data-lesson]").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.lesson);
      const body = $(`body-${index}`);
      const icon = button.querySelector(".lesson-toggle");

      if (!body || !icon) return;

      body.classList.toggle("hidden");

      icon.textContent = body.classList.contains("hidden")
        ? "+"
        : "−";
    });
  });

  if (openLessonIndex !== null) {
    const body = $(`body-${openLessonIndex}`);

    if (body) {
      body.classList.remove("hidden");

      const button = lessonList.querySelector(
        `[data-lesson="${openLessonIndex}"]`
      );

      button?.querySelector(".lesson-toggle") &&
        (button.querySelector(".lesson-toggle").textContent = "−");

      setTimeout(() => {
        $(`lesson-${openLessonIndex}`)?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }, 100);
    }
  }

  $("sidebar")?.classList.remove("open");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

/* ============================================================
   RESTORE HALAMAN DARI HISTORY
============================================================ */

function restorePageFromHistory() {
  const hash = location.hash.replace("#", "");

  const lessonMatch = hash.match(/^lesson-(\d+)$/);

  if (lessonMatch) {
    openLevel(Number(lessonMatch[1]), null, false);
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

  const pageId = validPages.includes(hash)
    ? hash
    : "dashboard";

  showPage(pageId);
}

/* ============================================================
   EVENT LISTENERS
============================================================ */

// Pasang fitur tambahan
installJournalPage();

// Navigasi menggunakan event delegation.
// Menu yang dibuat dinamis juga tetap bisa diklik.
document.addEventListener("click", event => {
  const link = event.target.closest(".nav-link");

  if (!link) return;

  const pageId = link.dataset.page;

  if (!pageId) return;

  event.preventDefault();
  navigateTo(pageId);
});

// Tombol kembali dari materi
$("backButton")?.addEventListener("click", () => {
  history.back();
});

// Menu mobile
$("menuToggle")?.addEventListener("click", () => {
  $("sidebar")?.classList.toggle("open");
});

// Tombol Back HP / Browser
window.addEventListener("popstate", restorePageFromHistory);

/* ============================================================
   TAHUN FOOTER
============================================================ */

const currentYear = $("currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

/* ============================================================
   RENDER AWAL
============================================================ */

renderDashboard();
renderRoadmap();

/* ============================================================
   HALAMAN AWAL
============================================================ */

const initialHash = location.hash.replace("#", "");
const initialLesson = initialHash.match(/^lesson-(\d+)$/);

if (initialLesson) {
  const levelIndex = Number(initialLesson[1]);

  history.replaceState(
    {
      appNavigation: true,
      page: "lesson",
      levelIndex
    },
    "",
    `#lesson-${levelIndex}`
  );

  openLevel(levelIndex, null, false);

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
}
