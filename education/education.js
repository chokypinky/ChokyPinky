import { levels } from "./levels/index.js";

const $ = (id) => document.getElementById(id);

function totalLessonCount() {
  return levels.reduce(
    (sum, level) => sum + level.lessons.length,
    0
  );
}

export function renderEducationDashboard() {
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
   ROADMAP
============================================================ */

export function renderRoadmap() {
  const container = $("roadmapGrid");

  container.innerHTML = levels.map((level, index) => `

    <article class="level-card">

      <div class="level-top">

        <span class="level-number">
          LEVEL ${index}
        </span>

        <span class="level-status">
          ${level.lessons.length} Materi
        </span>

      </div>

      <h3>
        ${escapeHTML(level.title)}
      </h3>

      <p>
        ${escapeHTML(level.description)}
      </p>

      <div class="level-footer">

        <span>
          ${level.lessons.length} materi pembelajaran
        </span>

        <button
          class="level-button"
          data-level="${index}"
        >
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

export function openLevel(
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

  $("lessonPage").classList.remove("hidden");

  $("lessonHeader").innerHTML = `

    <div class="lesson-heading">

      <span class="eyebrow">
        LEARNING ROADMAP / LEVEL ${levelIndex}
      </span>

      <h1>
        ${escapeHTML(level.title)}
      </h1>

      <p>
        ${escapeHTML(level.description)}
      </p>

    </div>

  `;


  $("lessonList").innerHTML = level.lessons.map(
    (lesson, lessonIndex) => `

      <article
        class="lesson-item"
        id="lesson-${lessonIndex}"
      >

        <button
          class="lesson-title"
          data-lesson="${lessonIndex}"
        >

          <span>
            MATERI ${lessonIndex + 1}
            · ${escapeHTML(lesson.title)}
          </span>

          <span class="lesson-toggle">
            +
          </span>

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


  $("lessonList")
    .querySelectorAll("[data-lesson]")
    .forEach(button => {

      button.addEventListener("click", () => {

        const index = Number(button.dataset.lesson);

        const body = $("body-" + index);

        const icon = button.querySelector(".lesson-toggle");

        body.classList.toggle("hidden");

        icon.textContent =
          body.classList.contains("hidden")
            ? "+"
            : "−";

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
        button.querySelector(
          ".lesson-toggle"
        ).textContent = "−";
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


