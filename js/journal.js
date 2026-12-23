import { journalData } from "./journal-data.js";

const $ = (id) => document.getElementById(id);

const formatDate = (value) => {
  if (!value) return "Tanggal tidak dicantumkan";

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  }).format(date);
};

const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#039;"
})[char]);

const PERIODS = {
  daily: "CATATAN HARIAN",
  weekly: "EVALUASI MINGGUAN",
  monthly: "REKAP BULANAN"
};

function listItems(items, heading, className) {
  if (!Array.isArray(items) || !items.length) return "";

  return `
    <div class="journal-detail ${className}">
      <h4>${heading}</h4>
      <ul>
        ${items.map(item => `<li>${escapeHTML(item)}</li>`).join("")}
      </ul>
    </div>
  `;
}

function entryCard(entry, index) {
  const result = ["profit", "loss"].includes(entry.result)
    ? entry.result
    : "general";

  const resultLabel = result === "profit"
    ? "HASIL PROFIT"
    : result === "loss"
      ? "EVALUASI LOSS"
      : "CATATAN PROSES";

  const period = PERIODS[entry.period] || "JURNAL TRADING";

  return `
    <article class="journal-card" style="--journal-order:${index}">
      <div class="journal-card-top">
        <span class="journal-period">${period}</span>
        <time>${formatDate(entry.date)}</time>
      </div>

      <div class="journal-card-title-row">
        <h3>${escapeHTML(entry.title || "Catatan Trading")}</h3>
        <span class="journal-result ${result}">
          ${resultLabel}
        </span>
      </div>

      ${
        entry.summary
          ? `<p class="journal-summary">${escapeHTML(entry.summary)}</p>`
          : ""
      }

      <div class="journal-details-grid">
        ${listItems(
          entry.mistakes,
          "Hal yang Perlu Diperbaiki",
          "mistakes"
        )}

        ${listItems(
          entry.lessons,
          "Pelajaran yang Didapat",
          "lessons"
        )}
      </div>
    </article>
  `;
}

export function renderTradingJournal() {
  const entriesRoot = $("journalEntries");
  const countNode = $("journalEntryCount");
  const overview = $("journalOverview");

  if (!entriesRoot) return;

  const entries = Array.isArray(journalData.entries)
    ? [...journalData.entries]
        .filter(Boolean)
        .sort((a, b) =>
          String(b.date || "").localeCompare(String(a.date || ""))
        )
    : [];

  if (countNode) {
    countNode.textContent = `${entries.length} CATATAN`;
  }

  const weekly = entries.filter(
    item => item.period === "weekly"
  ).length;

  const monthly = entries.filter(
    item => item.period === "monthly"
  ).length;

  const evaluations = entries.filter(
    item => item.result === "profit" || item.result === "loss"
  ).length;

  if (overview) {
    overview.innerHTML = `
      <article class="journal-overview-card">
        <span>TOTAL CATATAN</span>
        <strong>${entries.length}</strong>
        <small>Dokumentasi perjalanan</small>
      </article>

      <article class="journal-overview-card">
        <span>EVALUASI MINGGUAN</span>
        <strong>${weekly}</strong>
        <small>Catatan per minggu</small>
      </article>

      <article class="journal-overview-card">
        <span>REKAP BULANAN</span>
        <strong>${monthly}</strong>
        <small>Catatan per bulan</small>
      </article>

      <article class="journal-overview-card">
        <span>EVALUASI HASIL</span>
        <strong>${evaluations}</strong>
        <small>Profit dan loss</small>
      </article>
    `;
  }

  if (!entries.length) {
    entriesRoot.innerHTML = `
      <div class="journal-empty">
        <span>✧</span>
        <h3>Catatan akan hadir di sini</h3>
        <p>
          Dokumentasi evaluasi, kesalahan, dan pelajaran trading
          akan ditampilkan di halaman ini.
        </p>
      </div>
    `;

    return;
  }

  entriesRoot.innerHTML = entries
    .map(entryCard)
    .join("");
}
