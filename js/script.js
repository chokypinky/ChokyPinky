import { levels } from "./levels/index.js";
import { renderTradingDashboard } from "./trading.js";
import { renderTradingJournal } from "./journal.js";

const $ = (id) => document.getElementById(id);

function totalLessonCount() {
  return levels.reduce((sum, level) => sum + level.lessons.length, 0);
}

function renderDashboard() {
  $("totalLevels").textContent = levels.length;
  $("totalLessons").textContent = totalLessonCount();
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

/* ============================================================
   FITUR TAMBAHAN: JOURNAL & POLISH DASHBOARD
   Dibangun dari JavaScript agar index.html dan style.css lama
   tidak perlu diganti.
   ============================================================ */
function installJournalPage() {
  if (!document.querySelector('link[data-journal-style]')) {
    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = "./journal.css";
    stylesheet.dataset.journalStyle = "true";
    document.head.appendChild(stylesheet);
  }

  const navigation = document.querySelector(".navigation");
  if (navigation && !document.querySelector('[data-page="trading-journal"]')) {
    const link = document.createElement("a");
    link.href = "#trading-journal";
    link.className = "nav-link";
    link.dataset.page = "trading-journal";
    link.textContent = "▣ Trading Journal";
    navigation.appendChild(link);
  }

  const main = document.querySelector(".main-content");
  const profile = $("profile");
  if (main && profile && !$("trading-journal")) {
    const section = document.createElement("section");
    section.className = "page-section";
    section.id = "trading-journal";
    section.innerHTML = `
      <div class="page-heading journal-heading">
        <span class="eyebrow">TRADING JOURNAL • PROCESS &amp; PROGRESS</span>
        <h1>Trading <span class="gold-text">Journal</span></h1>
        <p>Catatan evaluasi, kesalahan, dan pelajaran dari setiap proses trading.</p>
      </div>
      <div class="journal-intro">
        <span class="journal-mark">✦</span>
        <div><h2>Proses juga bagian dari hasil.</h2>
        <p>Jurnal ini menjadi ruang dokumentasi untuk melihat perkembangan pola pikir, disiplin, dan konsistensi dalam trading.</p></div>
      </div>
      <div class="journal-overview" id="journalOverview"></div>
      <div class="journal-section-block">
        <div class="section-heading journal-section-heading">
          <div><span class="eyebrow">RECENT NOTES</span><h2>Catatan Perjalanan</h2></div>
          <span class="journal-total" id="journalEntryCount">0 CATATAN</span>
        </div>
        <div class="journal-list" id="journalEntries"></div>
      </div>`;
    main.insertBefore(section, profile);
  }

  const hero = document.querySelector("#dashboard .hero-content");
  if (hero && !$("dashboardGreeting")) {
    const greeting = document.createElement("p");
    greeting.id = "dashboardGreeting";
    greeting.className = "dashboard-greeting";
    const hour = new Date().getHours();
    const phrase = hour < 11 ? "Selamat pagi" : hour < 15 ? "Selamat siang" : hour < 18 ? "Selamat sore" : "Selamat malam";
    greeting.textContent = `${phrase}, Trader.`;
    hero.insertBefore(greeting, hero.firstElementChild);
  }

  const secondary = document.querySelector("#trading-growth .growth-secondary-grid");
  if (secondary && !$("growthMonthlyPerformance")) {
    const card = document.createElement("article");
    card.className = "growth-mini-card growth-monthly-card";
    card.innerHTML = `<span>PERFORMA BULAN INI</span><strong id="growthMonthlyPerformance">—</strong><small id="growthMonthlyCaption">Belum ada transaksi bulan ini</small>`;
    secondary.appendChild(card);
  }

  const footer = document.querySelector(".footer");
  if (footer && !footer.querySelector(".footer-extra")) {
    const extra = document.createElement("small");
    extra.className = "footer-extra";
    extra.textContent = "Berpikir mandiri • Disiplin • Kelola risiko";
    footer.appendChild(extra);
  }
}

/* ============================================================
   NAVIGASI RIWAYAT HALAMAN
   ============================================================ */

function navigateTo(pageId) {
  if (!document.getElementById(pageId)) return;

  history.pushState(
    { appNavigation: true, page: pageId },
    "",
    `#${pageId}`
  );

  showPage(pageId);

  if (pageId === "trading-growth") {
    renderTradingDashboard();
  }

  if (pageId === "trading-journal") {
    renderTradingJournal();
  }
}

function showPage(pageId) {
  $("lessonPage").classList.add("hidden");

  document.querySelectorAll(".page-section").forEach(section => {
    section.classList.toggle("active", section.id === pageId);
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.page === pageId);
  });

  $("sidebar").classList.remove("open");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

/* ============================================================
   ROADMAP
   ============================================================ */

function renderRoadmap() {
  const container = $("roadmapGrid");

  container.innerHTML = levels.map((level, index) => `
    <article class="level-card">
      <div class="level-top">
        <span class="level-number">LEVEL ${index}</span>
        <span class="level-status">${level.lessons.length} Materi</span>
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

function openLevel(levelIndex, openLessonIndex = null, addHistory = true) {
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

  $("lessonPage").classList.remove("hidden");

  $("lessonHeader").innerHTML = `
    <div class="lesson-heading">
      <span class="eyebrow">LEARNING ROADMAP / LEVEL ${levelIndex}</span>
      <h1>${escapeHTML(level.title)}</h1>
      <p>${escapeHTML(level.description)}</p>
    </div>
  `;

  $("lessonList").innerHTML = level.lessons.map((lesson, lessonIndex) => `
    <article class="lesson-item" id="lesson-${lessonIndex}">
      <button class="lesson-title" data-lesson="${lessonIndex}">
        <span>
          MATERI ${lessonIndex + 1} · ${escapeHTML(lesson.title)}
        </span>
        <span class="lesson-toggle">+</span>
      </button>

      <div class="lesson-body material-content hidden" id="body-${lessonIndex}">
        ${lesson.content}
      </div>
    </article>
  `).join("");

  $("lessonList").querySelectorAll("[data-lesson]").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.lesson);
      const body = $("body-" + index);
      const icon = button.querySelector(".lesson-toggle");

      body.classList.toggle("hidden");

      icon.textContent = body.classList.contains("hidden") ? "+" : "−";
    });
  });

  if (openLessonIndex !== null) {
    const body = $("body-" + openLessonIndex);

    if (body) {
      body.classList.remove("hidden");

      const button = document.querySelector(
        `[data-lesson="${openLessonIndex}"]`
      );

      if (button) {
        button.querySelector(".lesson-toggle").textContent = "−";
      }

      setTimeout(() => {
        $("lesson-" + openLessonIndex).scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }, 100);
    }
  }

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
   KLIK NAVIGASI
   ============================================================ */

installJournalPage();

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

renderDashboard();
renderRoadmap();

/* ============================================================
   HALAMAN AWAL
   ============================================================ */

const initialHash = location.hash.replace("#", "");

const initialLesson = initialHash.match(/^lesson-(\d+)$/);

if (initialLesson) {
  history.replaceState(
    { appNavigation: true, page: "lesson", levelIndex: Number(initialLesson[1]) },
    "",
    location.href
  );

  openLevel(Number(initialLesson[1]), null, false);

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
    { appNavigation: true, page: initialPage },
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
