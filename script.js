
const levels = [
  {
    title: "Pengenalan Trading",
    desc: "Memahami dasar trading, XAUUSD, dan cara kerja market.",
    lessons: [
      [
        "Materi 1 — Pengertian Trading dan Cara Kerja Trading XAUUSD",
        `
        <div class="material-content">

          <h2>1. Pengertian Trading</h2>
          <p>Trading adalah aktivitas membeli dan menjual suatu aset di pasar keuangan dengan tujuan mendapatkan keuntungan dari perubahan harga.</p>
          <p>Dalam trading, kita tidak harus menunggu harga naik untuk mendapatkan keuntungan. Kita bisa mengambil peluang dari pergerakan harga naik maupun turun.</p>
          <div class="material-highlight"><strong>Intinya:</strong> Trading adalah aktivitas memanfaatkan pergerakan harga untuk mencari peluang keuntungan dengan tetap memperhitungkan risiko.</div>

          <h2>2. Apa Itu XAUUSD?</h2>
          <p>XAUUSD adalah simbol yang umum digunakan untuk menunjukkan harga emas terhadap dolar Amerika Serikat (USD).</p>
          <ul>
            <li><strong>XAU:</strong> kode untuk emas.</li>
            <li><strong>USD:</strong> mata uang dolar Amerika Serikat.</li>
          </ul>
          <p>Secara umum, harga XAUUSD menunjukkan nilai emas dalam dolar AS per troy ounce. Namun, produk yang diperdagangkan melalui broker biasanya berupa kontrak derivatif, bukan pembelian emas fisik. Karena itu, pahami spesifikasi kontrak dari broker masing-masing.</p>

          <h2>3. Fungsi Trading</h2>
          <p>Beberapa tujuan seseorang melakukan trading antara lain:</p>
          <ul>
            <li>Mencari peluang keuntungan dari perubahan harga.</li>
            <li>Memanfaatkan peluang ketika harga naik maupun turun.</li>
            <li>Melatih kemampuan analisis dan pengambilan keputusan.</li>
            <li>Mengelola risiko melalui perencanaan trading.</li>
          </ul>

          <h2>4. Bagaimana Cara Kerja Trading XAUUSD?</h2>
          <p>Secara sederhana, proses trading dapat dipahami melalui lima langkah:</p>
          <ol>
            <li><strong>Menganalisis market:</strong> mengamati pergerakan harga, struktur market, dan kondisi pasar.</li>
            <li><strong>Menentukan arah:</strong> membuat skenario apakah harga berpotensi naik atau turun.</li>
            <li><strong>Menentukan entry:</strong> memilih area masuk berdasarkan strategi yang sudah direncanakan.</li>
            <li><strong>Mengatur risiko:</strong> menentukan Stop Loss (SL), ukuran lot, dan batas kerugian.</li>
            <li><strong>Menutup posisi:</strong> menutup transaksi sesuai target keuntungan atau batas kerugian yang telah ditentukan.</li>
          </ol>

          <h2>5. Penjelasan Lebih Mendalam</h2>
          <h3>Siapa yang Menggerakkan Harga?</h3>
          <p>Pergerakan harga terbentuk dari aktivitas transaksi dan perubahan penawaran serta permintaan di pasar. Berbagai pihak berpartisipasi dalam pasar, seperti:</p>
          <ul>
            <li><strong>Trader:</strong> melakukan transaksi untuk memanfaatkan perubahan harga.</li>
            <li><strong>Investor:</strong> mengambil posisi berdasarkan tujuan investasi.</li>
            <li><strong>Broker:</strong> menyediakan akses dan fasilitas transaksi kepada klien.</li>
            <li><strong>Market maker:</strong> menyediakan kuotasi harga beli dan jual sesuai model bisnisnya.</li>
            <li><strong>Liquidity provider:</strong> menyediakan likuiditas atau kuotasi untuk mendukung transaksi.</li>
          </ul>
          <p>Mekanisme setiap broker dan penyedia likuiditas bisa berbeda. Karena itu, penting memahami bagaimana broker mengeksekusi transaksi.</p>

          <h3>Bagaimana Harga Bisa Bergerak?</h3>
          <p>Dalam mekanisme pasar, transaksi terjadi ketika pihak yang ingin membeli dan menjual bertemu pada harga yang disepakati. Aktivitas pembelian agresif yang mengambil penawaran jual dapat mendorong harga naik, sedangkan aktivitas penjualan agresif yang mengambil penawaran beli dapat mendorong harga turun.</p>

          <h3>Apakah Bisa Profit Saat Harga Turun?</h3>
          <p>Bisa. Dalam produk derivatif XAUUSD, trader umumnya dapat mengambil posisi BUY maupun SELL, tergantung ketentuan broker.</p>
          <ul>
            <li><strong>BUY:</strong> mengambil posisi dengan harapan harga naik.</li>
            <li><strong>SELL:</strong> mengambil posisi dengan harapan harga turun.</li>
          </ul>
          <div class="material-highlight">Pada transaksi derivatif, membuka posisi SELL tidak selalu berarti meminjam dan mengembalikan emas fisik. Mekanismenya mengikuti spesifikasi kontrak dan ketentuan broker.</div>

          <h2>6. Contoh Nyata Trading XAUUSD</h2>

          <h3>Contoh 1 — Posisi BUY Menghasilkan Profit</h3>
          <ul>
            <li>Harga entry: 2.000</li>
            <li>Harga keluar: 2.010</li>
            <li>Arah transaksi: BUY</li>
          </ul>
          <p>Harga naik dari 2.000 ke 2.010. Posisi BUY berpotensi menghasilkan keuntungan sebesar selisih harga, sebelum memperhitungkan biaya transaksi.</p>

          <h3>Contoh 2 — Posisi BUY Mengalami Loss</h3>
          <ul>
            <li>Harga entry: 2.000</li>
            <li>Harga keluar: 1.990</li>
            <li>Arah transaksi: BUY</li>
          </ul>
          <p>Harga turun dari 2.000 ke 1.990. Posisi BUY mengalami kerugian berdasarkan selisih harga, sebelum biaya transaksi.</p>

          <h3>Contoh 3 — Posisi SELL Menghasilkan Profit</h3>
          <ul>
            <li>Harga entry: 2.000</li>
            <li>Harga keluar: 1.990</li>
            <li>Arah transaksi: SELL</li>
          </ul>
          <p>Harga turun dari 2.000 ke 1.990. Posisi SELL berpotensi menghasilkan keuntungan berdasarkan selisih harga, sebelum biaya transaksi.</p>

          <h3>Contoh 4 — Posisi SELL Mengalami Loss</h3>
          <ul>
            <li>Harga entry: 2.000</li>
            <li>Harga keluar: 2.010</li>
            <li>Arah transaksi: SELL</li>
          </ul>
          <p>Harga naik dari 2.000 ke 2.010. Posisi SELL mengalami kerugian berdasarkan selisih harga, sebelum biaya transaksi.</p>

          <div class="material-highlight"><strong>Catatan:</strong> Nilai keuntungan dan kerugian sebenarnya juga dipengaruhi ukuran lot, contract size, spread, komisi, swap, dan ketentuan broker.</div>

          <h2>7. Gambaran Sederhana dalam Kehidupan Sehari-hari</h2>
          <p>Bayangkan seseorang membeli emas ketika harganya Rp1.000.000 per gram. Beberapa waktu kemudian, harga emas naik menjadi Rp1.100.000 per gram. Jika emas tersebut dijual, terdapat selisih harga sebesar Rp100.000 per gram sebelum biaya.</p>
          <p>Prinsip mengambil peluang dari perubahan harga ini membantu kita memahami konsep dasar trading. Namun, trading XAUUSD melalui broker memiliki mekanisme kontrak dan perhitungan yang berbeda dari jual beli emas fisik.</p>

          <h2>8. Penerapan Sebelum Entry</h2>
          <p>Sebelum membuka posisi, biasakan menjawab tiga pertanyaan berikut:</p>
          <ol>
            <li>Mengapa saya ingin BUY atau SELL di area ini?</li>
            <li>Di mana batas analisis saya dinyatakan salah?</li>
            <li>Berapa risiko yang siap saya tanggung jika transaksi mengalami loss?</li>
          </ol>
          <p>Jika belum bisa menjawabnya, tidak perlu terburu-buru membuka posisi. Menunggu juga merupakan bagian dari proses trading.</p>

          <h2>9. Kesalahan Umum Pemula</h2>
          <ul>
            <li>Masuk market hanya karena melihat harga bergerak cepat.</li>
            <li>BUY atau SELL tanpa alasan analisis yang jelas.</li>
            <li>Tidak menggunakan Stop Loss atau tidak memahami risikonya.</li>
            <li>Menggunakan lot terlalu besar dibandingkan modal.</li>
            <li>Mengikuti signal tanpa memahami alasan entry.</li>
            <li>Menganggap setiap transaksi harus menghasilkan profit.</li>
          </ul>

          <h2>10. Catatan dari Choky Pinky</h2>
          <div class="material-highlight">
            Jangan terburu-buru mencari keuntungan sebelum memahami bagaimana market bekerja. Fokuslah membangun pemahaman, belajar membaca harga, melakukan backtest, dan mengembangkan sistem sendiri.
            <br><br>
            Jangan bergantung pada signal atau grup trading yang alasannya tidak kamu pahami. Pelajari alasan di balik setiap entry dan bangun kepercayaan terhadap strategi yang sudah kamu uji sendiri.
          </div>

          <h2>11. Rangkuman Materi</h2>
          <ul>
            <li>Trading adalah aktivitas memanfaatkan perubahan harga.</li>
            <li>XAUUSD menunjukkan harga emas terhadap dolar AS.</li>
            <li>Trader dapat mengambil peluang dari pergerakan naik maupun turun.</li>
            <li>BUY berpotensi profit ketika harga naik.</li>
            <li>SELL berpotensi profit ketika harga turun.</li>
            <li>Setiap transaksi memiliki risiko kerugian.</li>
            <li>Analisis, strategi, dan manajemen risiko harus berjalan bersama.</li>
          </ul>
          <div class="material-highlight"><strong>Kesimpulan:</strong> Sebelum memikirkan seberapa besar keuntungan yang bisa didapatkan, pahami terlebih dahulu apa yang sedang diperdagangkan, bagaimana harga bergerak, dan bagaimana risiko dikelola.</div>

        </div>
        `
      ],
      [
        "Materi 2 — Mengenal Platform Trading",
        "Materi ini akan membahas platform trading, fungsi chart, Market Watch, serta cara memahami tampilan dasar platform."
      ],
      [
        "Materi 3 — Mengenal Istilah Dasar Trading",
        "Materi ini akan membahas istilah penting seperti lot, spread, leverage, margin, Stop Loss, Take Profit, dan istilah lainnya."
      ]
    ]
  },

  {
    title: "Dasar-Dasar Trading",
    desc: "Mengenal istilah, instrumen, dan mekanisme transaksi.",
    lessons: [
      ["Materi 1 — Mengenal Candlestick", "Materi ini akan membahas dasar candlestick dan cara membaca informasi harga."],
      ["Materi 2 — Timeframe", "Materi ini akan membahas fungsi timeframe dan perbedaan penggunaannya."],
      ["Materi 3 — Spread, Lot, dan Leverage", "Materi ini akan membahas komponen penting dalam transaksi trading."]
    ]
  },

  {
    title: "Analisis Teknikal",
    desc: "Mempelajari cara membaca chart dan struktur pergerakan harga.",
    lessons: [
      ["Materi 1 — Support dan Resistance", "Materi ini akan membahas area support dan resistance."],
      ["Materi 2 — Trend Market", "Materi ini akan membahas tren naik, tren turun, dan kondisi sideways."],
      ["Materi 3 — Struktur Market", "Materi ini akan membahas struktur pergerakan harga."]
    ]
  },

  {
    title: "Price Action",
    desc: "Memahami perilaku harga tanpa bergantung pada banyak indikator.",
    lessons: [
      ["Materi 1 — Dasar Price Action", "Materi ini akan membahas konsep dasar price action."],
      ["Materi 2 — Break of Structure", "Materi ini akan membahas konsep BOS."],
      ["Materi 3 — Change of Character", "Materi ini akan membahas konsep CHoCH."]
    ]
  },

  {
    title: "Strategi Trading",
    desc: "Membangun sistem entry dan exit berdasarkan aturan.",
    lessons: [
      ["Materi 1 — Trading Plan", "Materi ini akan membahas cara menyusun trading plan."],
      ["Materi 2 — Entry dan Exit", "Materi ini akan membahas perencanaan entry dan exit."],
      ["Materi 3 — Backtesting Strategi", "Materi ini akan membahas cara menguji strategi menggunakan data historis."]
    ]
  },

  {
    title: "Analisis Fundamental",
    desc: "Memahami berita ekonomi dan faktor yang memengaruhi emas.",
    lessons: [
      ["Materi 1 — Fundamental XAUUSD", "Materi ini akan membahas faktor fundamental yang memengaruhi harga emas."],
      ["Materi 2 — Data Ekonomi Amerika", "Materi ini akan membahas data ekonomi Amerika Serikat."],
      ["Materi 3 — News dan Volatilitas", "Materi ini akan membahas pengaruh berita terhadap volatilitas market."]
    ]
  },

  {
    title: "Manajemen Risiko dan Modal",
    desc: "Belajar menjaga modal dan mengendalikan risiko.",
    lessons: [
      ["Materi 1 — Risk Management", "Materi ini akan membahas dasar manajemen risiko."],
      ["Materi 2 — Risk Reward Ratio", "Materi ini akan membahas perbandingan risiko dan potensi keuntungan."],
      ["Materi 3 — Position Sizing", "Materi ini akan membahas penentuan ukuran posisi."]
    ]
  },

  {
    title: "Psikologi Trading",
    desc: "Membangun disiplin dan mengendalikan emosi.",
    lessons: [
      ["Materi 1 — Psikologi Trader", "Materi ini akan membahas pengaruh psikologi dalam trading."],
      ["Materi 2 — FOMO dan Overtrading", "Materi ini akan membahas kesalahan akibat emosi."],
      ["Materi 3 — Disiplin Trading", "Materi ini akan membahas pentingnya konsistensi menjalankan sistem."]
    ]
  },

  {
    title: "Sistem Trading Profesional",
    desc: "Menyusun sistem trading yang terukur dan dapat dievaluasi.",
    lessons: [
      ["Materi 1 — Membangun Trading System", "Materi ini akan membahas penyusunan sistem trading."],
      ["Materi 2 — Trading Journal", "Materi ini akan membahas pencatatan transaksi."],
      ["Materi 3 — Evaluasi Performa", "Materi ini akan membahas evaluasi hasil trading."]
    ]
  },

  {
    title: "Praktik Analisis Market",
    desc: "Menerapkan materi pada chart dan kondisi market.",
    lessons: [
      ["Materi 1 — Analisis Chart", "Materi ini akan membahas latihan membaca chart."],
      ["Materi 2 — Menyusun Skenario", "Materi ini akan membahas penyusunan skenario market."],
      ["Materi 3 — Review Analisis", "Materi ini akan membahas evaluasi hasil analisis."]
    ]
  },

  {
    title: "Menuju Trader Profesional",
    desc: "Membangun kebiasaan, evaluasi, dan pengembangan jangka panjang.",
    lessons: [
      ["Materi 1 — Konsistensi Trading", "Materi ini akan membahas pentingnya konsistensi."],
      ["Materi 2 — Evaluasi Jangka Panjang", "Materi ini akan membahas evaluasi performa dalam jangka panjang."],
      ["Materi 3 — Pengembangan Sistem", "Materi ini akan membahas pengembangan sistem berdasarkan hasil evaluasi."]
    ]
  }
];

/* =====================================
   PROGRESS BELAJAR
===================================== */

const STORAGE_KEY = "chokyPinkyProgress";

let completedLessons = [];

try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  completedLessons = Array.isArray(saved) ? saved : [];
} catch (error) {
  completedLessons = [];
}

const roadmapContainer = document.getElementById("roadmap");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");
const progressCount = document.getElementById("progressCount");
const sidebar = document.getElementById("sidebar");
const mobileMenu = document.getElementById("mobileMenu");

function getTotalLessons() {
  return levels.reduce((total, level) => total + level.lessons.length, 0);
}

function isLessonCompleted(levelIndex, lessonIndex) {
  return completedLessons.includes(`${levelIndex}-${lessonIndex}`);
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedLessons));
  } catch (error) {
    console.warn("Progress tidak dapat disimpan di browser.", error);
  }
}

function updateProgress() {
  const total = getTotalLessons();
  const completed = completedLessons.length;
  const percentage = total ? Math.round((completed / total) * 100) : 0;

  if (progressText) {
    progressText.textContent = `${percentage}%`;
  }

  if (progressBar) {
    progressBar.style.width = `${percentage}%`;
  }

  if (progressCount) {
    progressCount.textContent = `${completed} dari ${total} materi`;
  }
}

/* =====================================
   ROADMAP
===================================== */

function renderRoadmap() {
  if (!roadmapContainer) return;

  roadmapContainer.innerHTML = levels.map((level, index) => {
    const completed = level.lessons.filter((_, lessonIndex) =>
      isLessonCompleted(index, lessonIndex)
    ).length;

    return `
      <button class="roadmap-card" type="button" data-level="${index}">
        <span class="roadmap-number">LEVEL ${String(index).padStart(2, "0")}</span>
        <h3>${level.title}</h3>
        <p>${level.desc}</p>
        <span class="roadmap-progress">
          ${completed}/${level.lessons.length} materi selesai
        </span>
      </button>
    `;
  }).join("");

  roadmapContainer.querySelectorAll("[data-level]").forEach(button => {
    button.addEventListener("click", () => {
      showLevel(Number(button.dataset.level));
    });
  });
}

/* =====================================
   TAMPILKAN MATERI
===================================== */

function showLevel(index) {
  const level = levels[index];
  if (!level) return;

  const roadmapSection = document.getElementById("roadmapSection");

  let viewer = document.getElementById("lessonViewer");

  if (!viewer) {
    viewer = document.createElement("section");
    viewer.className = "section lesson-viewer";
    viewer.id = "lessonViewer";
    roadmapSection.insertAdjacentElement("afterend", viewer);
  }

  const lessonHTML = level.lessons.map((lesson, lessonIndex) => {
    const completed = isLessonCompleted(index, lessonIndex);

    return `
      <article class="lesson-item ${completed ? "completed" : ""}">
        <div class="lesson-heading">
          <span class="lesson-number">MATERI ${lessonIndex + 1}</span>
          <span class="lesson-status">
            ${completed ? "SELESAI" : "BELUM SELESAI"}
          </span>
        </div>

        <h3>${lesson[0]}</h3>

        <div class="lesson-body">
          ${lesson[1]}
        </div>

        <button
          type="button"
          class="done-btn ${completed ? "done" : ""}"
          data-lesson="${lessonIndex}"
        >
          ${completed ? "Batalkan Selesai" : "Tandai Selesai"}
        </button>
      </article>
    `;
  }).join("");

  viewer.innerHTML = `
    <div class="section-heading">
      <div>
        <div class="eyebrow">LEARNING MATERIAL</div>
        <h2>LEVEL ${String(index).padStart(2, "0")}</h2>
        <p>${level.title} — ${level.desc}</p>
      </div>
    </div>

    <div class="lesson-list">
      ${lessonHTML}
    </div>

    <button type="button" class="back-btn" id="backToRoadmap">
      ← Kembali ke Roadmap
    </button>
  `;

  viewer.querySelectorAll("[data-lesson]").forEach(button => {
    button.addEventListener("click", () => {
      toggleLesson(index, Number(button.dataset.lesson));
    });
  });

  document.getElementById("backToRoadmap").addEventListener("click", () => {
    viewer.remove();
    roadmapSection.scrollIntoView({ behavior: "smooth" });
  });

  viewer.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

/* =====================================
   TANDAI MATERI SELESAI
===================================== */

function toggleLesson(levelIndex, lessonIndex) {
  const lessonId = `${levelIndex}-${lessonIndex}`;

  if (completedLessons.includes(lessonId)) {
    completedLessons = completedLessons.filter(id => id !== lessonId);
  } else {
    completedLessons.push(lessonId);
  }

  saveProgress();
  updateProgress();
  renderRoadmap();
  showLevel(levelIndex);
}

/* =====================================
   NAVIGASI
===================================== */

function setupNavigation() {
  document.querySelectorAll("[data-nav]").forEach(link => {
    link.addEventListener("click", event => {
      const target = link.getAttribute("href");

      if (!target || !target.startsWith("#")) return;

      const destination = document.querySelector(target);

      if (!destination) return;

      event.preventDefault();

      destination.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

      sidebar?.classList.remove("active");

      document.querySelectorAll(".nav-link").forEach(item => {
        item.classList.remove("active");
      });

      if (link.classList.contains("nav-link")) {
        link.classList.add("active");
      }
    });
  });
}

/* =====================================
   MENU MOBILE
===================================== */

function setupMobileMenu() {
  if (!mobileMenu || !sidebar) return;

  mobileMenu.addEventListener("click", () => {
    sidebar.classList.toggle("active");
  });

  document.addEventListener("click", event => {
    const clickedInsideSidebar = sidebar.contains(event.target);
    const clickedMenuButton = mobileMenu.contains(event.target);

    if (!clickedInsideSidebar && !clickedMenuButton) {
      sidebar.classList.remove("active");
    }
  });
}

/* =====================================
   INISIALISASI WEBSITE
===================================== */

function initWebsite() {
  renderRoadmap();
  updateProgress();
  setupNavigation();
  setupMobileMenu();
}

document.addEventListener("DOMContentLoaded", initWebsite);
