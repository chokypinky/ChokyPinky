
import { levels } from "./levels/index.js";
import { renderTradingDashboard } from "./trading.js";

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

  // Jika sedang berada di halaman materi
  const lessonMatch = hash.match(/^lesson-(\d+)$/);

  if (lessonMatch) {
    openLevel(Number(lessonMatch[1]), null, false);
    return;
  }

  // Jika sedang berada di halaman website biasa
  const validPages = [
    "dashboard",
    "roadmap",
    "brokers",
    "profile",
    "trading-growth"
  ];

  if (validPages.includes(hash)) {
    showPage(hash);

    if (hash === "trading-growth") {
      renderTradingDashboard();
    }

    return;
  }

  showPage("dashboard");
}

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
    "trading-growth"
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
}
