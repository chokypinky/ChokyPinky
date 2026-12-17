
import { levels } from "./levels/index.js";

const STORAGE_KEY = "chokyPinkyProgress";

let completedLessons = loadProgress();

const $ = (id) => document.getElementById(id);

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(completedLessons));
}

function lessonId(levelIndex, lessonIndex) {
  return `${levelIndex}-${lessonIndex}`;
}

function isCompleted(levelIndex, lessonIndex) {
  return completedLessons.includes(lessonId(levelIndex, lessonIndex));
}

function totalLessonCount() {
  return levels.reduce((sum, level) => sum + level.lessons.length, 0);
}

function completedCount() {
  return completedLessons.length;
}

function progressPercent() {
  const total = totalLessonCount();
  return total ? Math.round((completedCount() / total) * 100) : 0;
}

function updateProgress() {
  const total = totalLessonCount();
  const done = completedCount();
  const percent = progressPercent();

  $("totalLevels").textContent = levels.length;
  $("totalLessons").textContent = total;
  $("completedCount").textContent = done;
  $("overallPercent").textContent = `${percent}%`;

  $("mainProgress").style.width = `${percent}%`;
  $("sideProgress").style.width = `${percent}%`;
  $("sideProgressText").textContent = `${percent}% selesai`;

  renderRoadmap();
  renderContinue();
}

function renderRoadmap() {
  const container = $("roadmapGrid");

  container.innerHTML = levels.map((level, index) => {
    const done = level.lessons.filter((_, lessonIndex) =>
      isCompleted(index, lessonIndex)
    ).length;

    const percent = level.lessons.length
      ? Math.round((done / level.lessons.length) * 100)
      : 0;

    return `
      <article class="level-card">
        <div class="level-top">
          <span class="level-number">LEVEL ${index}</span>
          <span class="level-status">${percent}% selesai</span>
        </div>
        <h3>${escapeHTML(level.title)}</h3>
        <p>${escapeHTML(level.description)}</p>
        <div class="progress-track">
          <div class="progress-fill" style="width:${percent}%"></div>
        </div>
        <div class="level-footer">
          <span>${done}/${level.lessons.length} materi selesai</span>
          <button class="level-button" data-level="${index}">Buka Level →</button>
        </div>
      </article>
    `;
  }).join("");

  container.querySelectorAll("[data-level]").forEach(button => {
    button.addEventListener("click", () => {
      openLevel(Number(button.dataset.level));
    });
  });
}

function renderContinue() {
  const container = $("continueCard");
  let targetLevel = 0;
  let targetLesson = 0;
  let found = false;

  for (let i = 0; i < levels.length; i++) {
    for (let j = 0; j < levels[i].lessons.length; j++) {
      if (!isCompleted(i, j)) {
        targetLevel = i;
        targetLesson = j;
        found = true;
        break;
      }
    }
    if (found) break;
  }

  if (!found) {
    container.innerHTML = `
      <div class="continue-card">
        <div>
          <h3>Semua materi selesai!</h3>
          <p>Terus ulangi materi dan lakukan latihan mandiri.</p>
        </div>
      </div>
    `;
    return;
  }

  const level = levels[targetLevel];
  const lesson = level.lessons[targetLesson];

  container.innerHTML = `
    <div class="continue-card">
      <div>
        <span class="eyebrow">LEVEL ${targetLevel} · MATERI ${targetLesson + 1}</span>
        <h3>${escapeHTML(lesson.title)}</h3>
        <p>${escapeHTML(level.title)}</p>
      </div>
      <button id="continueButton">Lanjutkan →</button>
    </div>
  `;

  $("continueButton").addEventListener("click", () => {
    openLevel(targetLevel, targetLesson);
  });
}

function openLevel(levelIndex, openLessonIndex = null) {
  const level = levels[levelIndex];
  if (!level) return;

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
        <span>${isCompleted(levelIndex, lessonIndex) ? "✓" : "+"}</span>
      </button>

      <div class="lesson-body material-content hidden" id="body-${lessonIndex}">
        ${lesson.content}

        <div class="lesson-complete">
          <label for="check-${lessonIndex}">
            Tandai materi ini sudah selesai
          </label>
          <input
            type="checkbox"
            id="check-${lessonIndex}"
            data-complete="${lessonIndex}"
            ${isCompleted(levelIndex, lessonIndex) ? "checked" : ""}
          >
        </div>
      </div>
    </article>
  `).join("");

  $("lessonList").querySelectorAll("[data-lesson]").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.lesson);
      $("body-" + index).classList.toggle("hidden");
    });
  });

  $("lessonList").querySelectorAll("[data-complete]").forEach(input => {
    input.addEventListener("change", () => {
      const id = lessonId(levelIndex, Number(input.dataset.complete));

      if (input.checked && !completedLessons.includes(id)) {
        completedLessons.push(id);
      } else {
        completedLessons = completedLessons.filter(item => item !== id);
      }

      saveProgress();
      updateProgress();
      showToast(input.checked ? "Materi ditandai selesai." : "Progress diperbarui.");
    });
  });

  if (openLessonIndex !== null) {
    const body = $("body-" + openLessonIndex);
    if (body) {
      body.classList.remove("hidden");
      setTimeout(() => {
        $("lesson-" + openLessonIndex).scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }, 100);
    }
  }

  $("sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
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

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    showPage(link.dataset.page);
    history.replaceState(null, "", `#${link.dataset.page}`);
  });
});

$("backButton").addEventListener("click", () => {
  showPage("roadmap");
  history.replaceState(null, "", "#roadmap");
});

$("menuToggle").addEventListener("click", () => {
  $("sidebar").classList.toggle("open");
});

$("currentYear").textContent = new Date().getFullYear();

updateProgress();

const initialPage = location.hash.replace("#", "");
if (["dashboard", "roadmap", "profile"].includes(initialPage)) {
  showPage(initialPage);
} else {
  showPage("dashboard");
}
