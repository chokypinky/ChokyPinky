
const levels = [
  {
    title:"Pengenalan Trading",
    desc:"Memahami dunia trading, Forex, dan XAUUSD.",
    lessons:[
      ["Apa Itu Trading?","Trading adalah aktivitas jual beli aset untuk memperoleh keuntungan dari perubahan harga. Namun, setiap transaksi memiliki risiko kerugian."],
      ["Mengenal Forex","Forex adalah pasar pertukaran mata uang. Harga bergerak karena berbagai faktor ekonomi dan permintaan pasar."],
      ["Mengenal XAUUSD","XAUUSD adalah pasangan yang menunjukkan harga emas terhadap dolar Amerika Serikat."]
    ]
  },
  {
    title:"Dasar-Dasar Trading",
    desc:"Mengenal platform, candlestick, lot, pip, dan leverage.",
    lessons:[
      ["MT4 dan MT5","MetaTrader 4 dan MetaTrader 5 merupakan platform untuk melihat chart dan melakukan transaksi melalui broker."],
      ["Candlestick","Candlestick menunjukkan harga pembukaan, penutupan, tertinggi, dan terendah dalam periode tertentu."],
      ["Lot, Pip, dan Leverage","Pelajari ukuran transaksi, perubahan harga, serta penggunaan leverage dan risikonya."],
      ["Stop Loss dan Take Profit","Stop Loss membatasi potensi kerugian. Take Profit menentukan target keuntungan."]
    ]
  },
  {
    title:"Analisis Teknikal",
    desc:"Support, resistance, trend, dan indikator.",
    lessons:[
      ["Support dan Resistance","Support merupakan area yang berpotensi menahan penurunan. Resistance merupakan area yang berpotensi menahan kenaikan."],
      ["Trend Market","Kenali uptrend, downtrend, dan sideways sebelum menentukan skenario."],
      ["Indikator Teknikal","Pelajari fungsi indikator sebagai alat bantu, bukan sebagai jaminan arah harga."]
    ]
  },
  {
    title:"Price Action",
    desc:"Market structure, BOS, CHOCH, FVG, dan Order Block.",
    lessons:[
      ["Market Structure","Pelajari rangkaian higher high, higher low, lower high, dan lower low."],
      ["BOS dan CHOCH","BOS menggambarkan break struktur, sedangkan CHOCH mengindikasikan potensi perubahan karakter market."],
      ["Fair Value Gap","FVG adalah area ketidakseimbangan harga yang dapat dipelajari sebagai bagian dari analisis."],
      ["Order Block","Pelajari area asal pergerakan harga kuat dan cara mengujinya."]
    ]
  },
  {
    title:"Strategi Trading",
    desc:"Scalping, day trading, SMC, dan ICT.",
    lessons:[
      ["Scalping","Strategi dengan target pergerakan relatif kecil dan durasi transaksi singkat."],
      ["Day Trading","Strategi membuka dan menutup transaksi dalam hari yang sama."],
      ["SMC dan ICT","Pelajari konsepnya secara kritis dan uji setiap aturan melalui backtesting."]
    ]
  },
  {
    title:"Analisis Fundamental",
    desc:"DXY, The Fed, NFP, CPI, dan FOMC.",
    lessons:[
      ["DXY","Indeks yang mengukur kekuatan dolar AS terhadap sejumlah mata uang utama."],
      ["The Fed","Kebijakan bank sentral AS dapat memengaruhi dolar dan harga emas."],
      ["NFP dan CPI","Data ketenagakerjaan dan inflasi AS dapat memicu volatilitas market."],
      ["FOMC","Pahami keputusan suku bunga dan pernyataan kebijakan moneter."]
    ]
  },
  {
    title:"Manajemen Risiko dan Modal",
    desc:"Risk per trade, lot, dan drawdown.",
    lessons:[
      ["Risk Per Trade","Tentukan batas risiko sebelum membuka posisi. Jangan mempertaruhkan modal secara berlebihan."],
      ["Perhitungan Lot","Sesuaikan ukuran posisi dengan modal, jarak Stop Loss, dan nilai pergerakan harga."],
      ["Drawdown","Pahami penurunan ekuitas dan cara mengendalikan risiko beruntun."]
    ]
  },
  {
    title:"Psikologi Trading",
    desc:"FOMO, revenge trading, dan disiplin.",
    lessons:[
      ["FOMO","Hindari masuk market hanya karena takut tertinggal pergerakan harga."],
      ["Revenge Trading","Jangan membalas kerugian dengan transaksi impulsif."],
      ["Disiplin","Patuhi trading plan meskipun hasil satu transaksi tidak sesuai harapan."]
    ]
  },
  {
    title:"Sistem Trading Profesional",
    desc:"Trading plan, jurnal, dan backtesting.",
    lessons:[
      ["Trading Plan","Tuliskan aturan entry, exit, risiko, dan kondisi market yang sesuai."],
      ["Trading Journal","Catat alasan entry, hasil, kesalahan, dan evaluasi setiap transaksi."],
      ["Backtesting","Uji strategi pada data historis untuk melihat performanya sebelum digunakan."]
    ]
  },
  {
    title:"Praktik Analisis Market",
    desc:"Membaca chart dan menyusun skenario bullish/bearish.",
    lessons:[
      ["Membaca Chart","Latih kemampuan mengidentifikasi struktur dan kondisi market."],
      ["Skenario Bullish","Buat skenario kenaikan beserta kondisi yang membatalkannya."],
      ["Skenario Bearish","Buat skenario penurunan beserta kondisi invalidasinya."]
    ]
  },
  {
    title:"Menuju Trader Profesional",
    desc:"Membangun sistem pribadi dan konsistensi.",
    lessons:[
      ["Sistem Pribadi","Bangun strategi berdasarkan pemahaman dan hasil pengujian sendiri."],
      ["Konsistensi","Fokus menjalankan proses, bukan mengejar keuntungan setiap hari."],
      ["Demo ke Real","Latih sistem di akun demo. Pertimbangkan akun real hanya jika sudah memahami risiko dan siap kehilangan modal."]
    ]
  }
];

const completed = JSON.parse(localStorage.getItem("cpCompleted") || "[]");
const levelLinks = document.getElementById("levelLinks");
const levelCards = document.getElementById("levelCards");

levels.forEach((level, i) => {
  const number = i;
  const link = document.createElement("a");
  link.href = "#level-" + number;
  link.textContent = "Level " + number + " — " + level.title;
  link.addEventListener("click", () => showLevel(number));
  levelLinks.appendChild(link);

  const card = document.createElement("article");
  card.className = "level-card";
  card.innerHTML = `
    <h3>LEVEL ${number}</h3>
    <h4>${level.title}</h4>
    <p>${level.desc}</p>
    <a href="#level-${number}" data-level="${number}">Buka Materi →</a>
  `;
  levelCards.appendChild(card);
});

function updateProgress() {
  const total = levels.reduce((sum, level) => sum + level.lessons.length, 0);
  const percent = Math.round(completed.length / total * 100);
  document.getElementById("progressText").textContent = percent + "%";
  document.getElementById("progressBar").style.width = percent + "%";
}

function showLevel(index) {
  const level = levels[index];
  let html = `
    <section class="lesson-page">
      <a class="back-link" href="#roadmap">← Kembali ke Roadmap</a>
      <div class="eyebrow">LEVEL ${index}</div>
      <h1>${level.title}</h1>
      <p class="muted">${level.desc}</p>
      <p>Pelajari setiap materi dan tandai selesai setelah kamu benar-benar memahaminya.</p>
  `;

  level.lessons.forEach((lesson, j) => {
    const id = index + "-" + j;
    const isDone = completed.includes(id);
    html += `
      <article class="lesson-item">
        <h3>${j + 1}. ${lesson[0]}</h3>
        <p>${lesson[1]}</p>
        <button class="done-btn ${isDone ? "done" : ""}"
          onclick="toggleLesson('${id}')">
          ${isDone ? "✓ Sudah Dipelajari" : "Tandai Selesai"}
        </button>
      </article>
    `;
  });

  html += "</section>";
  const main = document.querySelector("main");
  main.innerHTML = html;
  window.scrollTo(0, 0);
}

function toggleLesson(id) {
  const index = completed.indexOf(id);
  if (index >= 0) completed.splice(index, 1);
  else completed.push(id);
  localStorage.setItem("cpCompleted", JSON.stringify(completed));
  const levelNumber = Number(id.split("-")[0]);
  showLevel(levelNumber);
  updateProgress();
}

document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("show");
});

document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-level]");
  if (link) {
    event.preventDefault();
    showLevel(Number(link.dataset.level));
  }
});

updateProgress();
