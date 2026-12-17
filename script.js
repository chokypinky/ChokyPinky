
/* =====================================
   CHOKY PINKY - XAUUSD ACADEMY
   File: script.js
===================================== */

const levels = [
  {
    title: "Pengenalan Trading",
    desc: "Memahami dunia trading, Forex, dan XAUUSD.",
    lessons: [
      ["Apa Itu Trading?", "Trading adalah aktivitas jual beli aset untuk memperoleh keuntungan dari perubahan harga. Setiap transaksi memiliki risiko kerugian."],
      ["Mengenal Forex", "Forex adalah pasar pertukaran mata uang. Harga bergerak karena berbagai faktor ekonomi, kebijakan, dan permintaan pasar."],
      ["Mengenal XAUUSD", "XAUUSD adalah simbol perdagangan emas terhadap dolar Amerika Serikat. Pergerakan harganya dipengaruhi kondisi ekonomi dan pasar global."]
    ]
  },
  {
    title: "Dasar-Dasar Trading",
    desc: "Mengenal platform, candlestick, lot, pip, dan leverage.",
    lessons: [
      ["Mengenal MT4 dan MT5", "MetaTrader 4 dan MetaTrader 5 merupakan platform untuk melihat chart, menganalisis harga, dan melakukan transaksi melalui broker."],
      ["Mengenal Candlestick", "Candlestick menunjukkan harga pembukaan, penutupan, tertinggi, dan terendah dalam periode waktu tertentu."],
      ["Mengenal Lot dan Pip", "Lot adalah ukuran volume transaksi. Pip digunakan untuk mengukur perubahan harga."],
      ["Mengenal Leverage", "Leverage memungkinkan trader mengendalikan posisi lebih besar dari modal yang tersedia, tetapi juga memperbesar risiko."],
      ["Stop Loss dan Take Profit", "Stop Loss membatasi potensi kerugian. Take Profit menentukan target keuntungan."]
    ]
  },
  {
    title: "Analisis Teknikal",
    desc: "Support, resistance, trend, dan indikator.",
    lessons: [
      ["Support dan Resistance", "Support merupakan area yang berpotensi menahan penurunan harga. Resistance merupakan area yang berpotensi menahan kenaikan harga."],
      ["Mengenal Trend Market", "Pelajari uptrend, downtrend, dan sideways untuk memahami kondisi market."],
      ["Indikator Teknikal", "Indikator merupakan alat bantu analisis. Pahami fungsi dan keterbatasannya, jangan menggunakannya secara membabi buta."]
    ]
  },
  {
    title: "Price Action",
    desc: "Market structure, BOS, CHOCH, FVG, dan Order Block.",
    lessons: [
      ["Market Structure", "Pelajari rangkaian Higher High, Higher Low, Lower High, dan Lower Low."],
      ["Break of Structure (BOS)", "BOS merupakan konsep untuk membaca terjadinya penembusan struktur harga."],
      ["Change of Character (CHOCH)", "CHOCH digunakan untuk mengamati potensi perubahan karakter pergerakan market."],
      ["Fair Value Gap (FVG)", "FVG merupakan area ketidakseimbangan harga yang dipelajari dalam pendekatan price action."],
      ["Order Block", "Pelajari area yang dikaitkan dengan awal pergerakan harga kuat dan cara mengujinya."]
    ]
  },
  {
    title: "Strategi Trading",
    desc: "Scalping, day trading, SMC, dan ICT.",
    lessons: [
      ["Scalping", "Strategi trading dengan target pergerakan relatif kecil dan durasi transaksi singkat."],
      ["Day Trading", "Strategi membuka dan menutup transaksi dalam hari yang sama."],
      ["Smart Money Concepts", "Pelajari konsep SMC dan bagaimana menggunakannya dalam analisis market."],
      ["ICT Concepts", "Pelajari konsep ICT secara bertahap dan uji setiap aturan melalui backtesting."]
    ]
  },
  {
    title: "Analisis Fundamental",
    desc: "DXY, The Fed, NFP, CPI, dan FOMC.",
    lessons: [
      ["Mengenal DXY", "DXY merupakan indeks yang mengukur kekuatan dolar AS terhadap sejumlah mata uang utama."],
      ["Kebijakan The Fed", "Kebijakan bank sentral Amerika Serikat dapat memengaruhi dolar dan harga emas."],
      ["NFP", "Non-Farm Payrolls merupakan data ketenagakerjaan Amerika Serikat yang dapat memengaruhi volatilitas market."],
      ["CPI dan Inflasi", "Consumer Price Index digunakan untuk mengukur perubahan harga barang dan jasa."],
      ["FOMC", "Pahami keputusan suku bunga dan pernyataan kebijakan moneter Federal Reserve."]
    ]
  },
  {
    title: "Manajemen Risiko dan Modal",
    desc: "Risk per trade, lot, dan drawdown.",
    lessons: [
      ["Risk Per Trade", "Tentukan batas risiko sebelum membuka posisi. Hindari mempertaruhkan modal secara berlebihan."],
      ["Menghitung Lot", "Sesuaikan ukuran posisi dengan modal, jarak Stop Loss, dan nilai pergerakan harga."],
      ["Risk Reward Ratio", "Pahami perbandingan risiko dan potensi keuntungan sebelum mengambil transaksi."],
      ["Drawdown", "Drawdown adalah penurunan nilai akun dari titik tertinggi. Pelajari cara mengendalikan risiko kerugian beruntun."]
    ]
  },
  {
    title: "Psikologi Trading",
    desc: "FOMO, revenge trading, dan disiplin.",
    lessons: [
      ["FOMO", "Hindari masuk market hanya karena takut tertinggal pergerakan harga."],
      ["Revenge Trading", "Jangan membalas kerugian dengan transaksi impulsif tanpa analisis."],
      ["Kesabaran", "Tidak semua kondisi market memberikan peluang yang sesuai dengan strategi."],
      ["Disiplin", "Patuhi trading plan meskipun hasil satu transaksi tidak sesuai harapan."]
    ]
  },
  {
    title: "Sistem Trading Profesional",
    desc: "Trading plan, jurnal, dan backtesting.",
    lessons: [
      ["Membuat Trading Plan", "Tuliskan aturan entry, exit, risiko, timeframe, dan kondisi market yang sesuai."],
      ["Trading Journal", "Catat alasan entry, hasil transaksi, kesalahan, dan evaluasi."],
      ["Backtesting", "Uji strategi menggunakan data historis untuk mengetahui performanya."],
      ["Evaluasi Strategi", "Perbaiki sistem berdasarkan data dan hasil pengujian, bukan emosi."]
    ]
  },
  {
    title: "Praktik Analisis Market",
    desc: "Membaca chart dan menyusun skenario bullish/bearish.",
    lessons: [
      ["Membaca Chart", "Latih kemampuan mengidentifikasi struktur dan kondisi market."],
      ["Membuat Skenario Bullish", "Susun kemungkinan kenaikan harga beserta kondisi yang membatalkan skenario."],
      ["Membuat Skenario Bearish", "Susun kemungkinan penurunan harga beserta kondisi invalidasinya."],
      ["Menentukan Entry dan Exit", "Latih menentukan alasan entry, Stop Loss, dan Take Profit berdasarkan sistem."]
    ]
  },
  {
    title: "Menuju Trader Profesional",
    desc: "Membangun sistem pribadi dan konsistensi.",
    lessons: [
      ["Membangun Sistem Pribadi", "Bangun strategi berdasarkan pemahaman dan hasil pengujian sendiri."],
      ["Konsistensi", "Fokus menjalankan proses dan aturan, bukan mengejar keuntungan setiap hari."],
      ["Evaluasi Performa", "Gunakan jurnal dan data untuk mengevaluasi perkembangan kemampuan."],
      ["Dari Demo ke Real", "Latih sistem di akun demo terlebih dahulu. Pertimbangkan akun real hanya setelah memahami risiko dan kesiapan modal."]
    ]
  }
];

/* =====================================
   ELEMENT WEBSITE
===================================== */

const mainContent = document.getElementById("mainContent");
const levelCards = document.getElementById("levelCards");
const levelLinks = document.getElementById("levelLinks");
const sidebar = document.getElementById("sidebar");

/* =====================================
   SIMPAN PROGRESS BELAJAR
===================================== */

let completed = new Set();

try {
  const saved = JSON.parse(
    localStorage.getItem("chokyPinkyProgress") || "[]"
  );

  if (Array.isArray(saved)) {
    completed = new Set(saved);
  }
} catch (error) {
  completed = new Set();
}

function saveProgress() {
  try {
    localStorage.setItem(
      "chokyPinkyProgress",
      JSON.stringify([...completed])
    );
  } catch (error) {
    console.warn("Progress tidak dapat disimpan.", error);
  }

  updateProgress();
}

/* =====================================
   HITUNG PROGRESS
===================================== */

function totalLessons() {
  return levels.reduce(
    (total, level) => total + level.lessons.length,
    0
  );
}

function updateProgress() {
  const total = totalLessons();
  const done = completed.size;
  const percent = Math.round((done / total) * 100);

  const progressText = document.getElementById("progressText");
  const progressBar = document.getElementById("progressBar");
  const progressCount = document.getElementById("progressCount");

  if (progressText) {
    progressText.textContent = percent + "%";
  }

  if (progressBar) {
    progressBar.style.width = percent + "%";
  }

  if (progressCount) {
    progressCount.textContent =
      done + " dari " + total + " materi selesai";
  }
}

/* =====================================
   BUAT KARTU ROADMAP DAN MENU LEVEL
===================================== */

function renderCards() {
  levelCards.innerHTML = "";
  levelLinks.innerHTML = "";

  levels.forEach((level, index) => {
    const done = level.lessons.filter((lesson, i) =>
      completed.has(index + "-" + i)
    ).length;

    const card = document.createElement("article");
    card.className = "level-card";

    const number = document.createElement("div");
    number.className = "level-number";
    number.textContent = "LEVEL " + index;

    const title = document.createElement("h3");
    title.textContent = level.title;

    const description = document.createElement("p");
    description.textContent = level.desc;

    const count = document.createElement("div");
    count.className = "lesson-count";
    count.textContent =
      done + "/" + level.lessons.length + " materi selesai";

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "BUKA MATERI →";
    button.addEventListener("click", () => showLevel(index));

    card.append(number, title, description, count, button);
    levelCards.appendChild(card);

    const link = document.createElement("a");
    link.href = "#";
    link.className = "nav-link";
    link.textContent = "Level " + index + " — " + level.title;

    link.addEventListener("click", (event) => {
      event.preventDefault();
      showLevel(index);
    });

    levelLinks.appendChild(link);
  });
}

/* =====================================
   NAVIGASI AKTIF
===================================== */

function setActiveNav(index) {
  document.querySelectorAll(".sidebar .nav-link").forEach(link => {
    link.classList.remove("active");
  });

  if (index === null) {
    document.getElementById("homeNav").classList.add("active");
  } else {
    const links = levelLinks.querySelectorAll(".nav-link");

    if (links[index]) {
      links[index].classList.add("active");
    }
  }
}

/* =====================================
   TAMPILKAN HALAMAN LEVEL
===================================== */

function showLevel(index) {
  const level = levels[index];

  if (!level) return;

  let html = `
    <section class="lesson-header">
      <button class="back-btn" id="backHome">
        ← KEMBALI KE BERANDA
      </button>

      <div class="eyebrow">
        XAUUSD LEARNING JOURNEY • LEVEL ${index}
      </div>

      <h1>${level.title}</h1>
      <p>${level.desc}</p>
      <div class="lesson-count" id="levelProgress"></div>
    </section>

    <p class="section-desc">
      Pelajari materi berikut secara berurutan.
      Tandai selesai setelah kamu benar-benar memahami materinya.
    </p>
  `;

  level.lessons.forEach((lesson, lessonIndex) => {
    const id = index + "-" + lessonIndex;
    const done = completed.has(id);

    html += `
      <article class="lesson-item">
        <h3>${lessonIndex + 1}. ${lesson[0]}</h3>
        <p>${lesson[1]}</p>

        <button
          class="done-btn ${done ? "done" : ""}"
          data-level="${index}"
          data-lesson="${lessonIndex}"
        >
          ${done ? "✓ SUDAH DIPELAJARI" : "TANDAI SELESAI"}
        </button>
      </article>
    `;
  });

  html += `
    <div class="lesson-item">
      <p>Sudah memahami seluruh materi pada level ini?</p>
      <button class="back-btn" id="backHomeBottom">
        ← Kembali ke roadmap
      </button>
    </div>

    <footer>
      © 2026 CHOKY PINKY<br>
      INDEPENDENT RETAIL TRADER • XAUUSD
    </footer>
  `;

  mainContent.innerHTML = html;

  setActiveNav(index);
  sidebar.classList.remove("show");

  const done = level.lessons.filter((lesson, i) =>
    completed.has(index + "-" + i)
  ).length;

  document.getElementById("levelProgress").textContent =
    done + " dari " + level.lessons.length + " materi selesai";

  document.getElementById("backHome").addEventListener(
    "click",
    showHome
  );

  document.getElementById("backHomeBottom").addEventListener(
    "click",
    showHome
  );

  window.scrollTo(0, 0);
}

/* =====================================
   TANDAI MATERI SELESAI
===================================== */

mainContent.addEventListener("click", (event) => {
  const button = event.target.closest(".done-btn");

  if (!button) return;

  const levelIndex = Number(button.dataset.level);
  const lessonIndex = Number(button.dataset.lesson);
  const id = levelIndex + "-" + lessonIndex;

  if (completed.has(id)) {
    completed.delete(id);
  } else {
    completed.add(id);
  }

  saveProgress();
  renderCards();
  showLevel(levelIndex);
});

/* =====================================
   KEMBALI KE BERANDA
===================================== */

function showHome() {
  window.location.hash = "";
  window.location.reload();
}

/* =====================================
   MENU MOBILE
===================================== */

document.getElementById("menuBtn").addEventListener("click", () => {
  sidebar.classList.toggle("show");
});

/* =====================================
   NAVIGASI BERANDA
===================================== */

document.getElementById("brandHome").addEventListener(
  "click",
  (event) => {
    event.preventDefault();
    showHome();
  }
);

document.getElementById("homeNav").addEventListener(
  "click",
  (event) => {
    event.preventDefault();
    showHome();
  }
);

/* =====================================
   TUTUP MENU SETELAH MEMILIH BAGIAN
===================================== */

document.getElementById("roadmapNav").addEventListener(
  "click",
  () => sidebar.classList.remove("show")
);

document.getElementById("profileNav").addEventListener(
  "click",
  () => sidebar.classList.remove("show")
);

/* =====================================
   INISIALISASI WEBSITE
===================================== */

renderCards();
updateProgress();
