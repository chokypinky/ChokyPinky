// ============================================================
// CHOKY PINKY
// LEVEL 12 — PRICE ACTION MASTERCLASS XAUUSD
// Pelajaran 1 — Price Action, Market Auction & Price Behavior
//
// Ilustrasi menggunakan candlestick OHLC:
// - Bullish candle : hijau
// - Bearish candle : merah
// - Wick            : garis high-low
// - Body            : area open-close
// - Harga           : simulasi, bukan harga live
// ============================================================


// ============================================================
// FUNGSI PEMBUAT CHART CANDLESTICK
// ============================================================

function candlestickChart({
  id,
  title,
  description,
  candles,
  levels = [],
  zones = [],
  annotations = []
}) {
  const width = 760;
  const height = 350;
  const left = 65;
  const right = 710;
  const top = 48;
  const bottom = 280;

  const allPrices = candles.flatMap(c => [c.h, c.l]);

  levels.forEach(level => allPrices.push(level.price));

  zones.forEach(zone => {
    allPrices.push(zone.top, zone.bottom);
  });

  let minPrice = Math.min(...allPrices);
  let maxPrice = Math.max(...allPrices);

  const padding = (maxPrice - minPrice) * 0.15 || 1;
  minPrice -= padding;
  maxPrice += padding;

  const priceToY = price =>
    bottom - ((price - minPrice) / (maxPrice - minPrice)) * (bottom - top);

  const chartWidth = right - left;
  const step = chartWidth / candles.length;
  const candleWidth = Math.min(18, step * 0.58);

  const grid = [];

  for (let i = 0; i <= 4; i++) {
    const y = top + ((bottom - top) / 4) * i;
    const price = maxPrice - ((maxPrice - minPrice) / 4) * i;

    grid.push(`
      <line x1="${left}" y1="${y}" x2="${right}" y2="${y}"
        stroke="#334155" stroke-width="1" stroke-dasharray="4 5"/>
      <text x="8" y="${y + 4}" fill="#94a3b8"
        font-size="11">${price.toFixed(2)}</text>
    `);
  }

  const zoneMarkup = zones.map(zone => {
    const y1 = priceToY(zone.top);
    const y2 = priceToY(zone.bottom);
    const color = zone.color || "#f59e0b";

    return `
      <rect x="${left}" y="${Math.min(y1, y2)}"
        width="${chartWidth}" height="${Math.abs(y2 - y1)}"
        fill="${color}" opacity="0.13"/>
      <line x1="${left}" y1="${y1}" x2="${right}" y2="${y1}"
        stroke="${color}" stroke-dasharray="5 4" opacity="0.8"/>
      <text x="${right - 5}" y="${Math.min(y1, y2) + 14}"
        text-anchor="end" fill="${color}" font-size="11"
        font-weight="bold">${zone.label}</text>
    `;
  }).join("");

  const levelMarkup = levels.map(level => {
    const y = priceToY(level.price);
    const color = level.color || "#38bdf8";

    return `
      <line x1="${left}" y1="${y}" x2="${right}" y2="${y}"
        stroke="${color}" stroke-width="1.5"
        stroke-dasharray="7 4"/>
      <text x="${right - 5}" y="${y - 6}"
        text-anchor="end" fill="${color}" font-size="11"
        font-weight="bold">${level.label} (${level.price.toFixed(2)})</text>
    `;
  }).join("");

  const candleMarkup = candles.map((candle, index) => {
    const x = left + step * index + step / 2;

    const openY = priceToY(candle.o);
    const closeY = priceToY(candle.c);
    const highY = priceToY(candle.h);
    const lowY = priceToY(candle.l);

    const bullish = candle.c >= candle.o;
    const color = bullish ? "#22c55e" : "#ef4444";

    const bodyTop = Math.min(openY, closeY);
    const bodyHeight = Math.max(2, Math.abs(closeY - openY));

    return `
      <g>
        <line x1="${x}" y1="${highY}" x2="${x}" y2="${lowY}"
          stroke="${color}" stroke-width="2"/>
        <rect x="${x - candleWidth / 2}" y="${bodyTop}"
          width="${candleWidth}" height="${bodyHeight}"
          fill="${color}" stroke="${color}" rx="1"/>
      </g>
    `;
  }).join("");

  const annotationMarkup = annotations.map(item => {
    const x = left + step * item.index + step / 2;
    const y = priceToY(item.price);
    const color = item.color || "#facc15";
    const labelY = item.labelY || y - 24;

    return `
      <g>
        <line x1="${x}" y1="${labelY + 5}" x2="${x}" y2="${y - 5}"
          stroke="${color}" stroke-width="1.5"/>
        <circle cx="${x}" cy="${y}" r="3" fill="${color}"/>
        <text x="${x}" y="${labelY}" text-anchor="middle"
          fill="${color}" font-size="11" font-weight="bold">
          ${item.text}
        </text>
      </g>
    `;
  }).join("");

  const xLabels = [
    { x: left, text: "Awal" },
    { x: left + chartWidth * 0.5, text: "Pergerakan" },
    { x: right, text: "Akhir" }
  ].map(item => `
    <text x="${item.x}" y="310" text-anchor="middle"
      fill="#94a3b8" font-size="11">${item.text}</text>
  `).join("");

  return `
    <div class="cp-chart-box">
      <h4>${title}</h4>
      <p>${description}</p>

      <div style="width:100%;overflow-x:auto;">
        <svg viewBox="0 0 ${width} ${height}"
          role="img"
          aria-label="${title}"
          style="width:100%;min-width:320px;height:auto;
          background:#0f172a;border-radius:12px;">

          <text x="${left}" y="25" fill="#e2e8f0"
            font-size="12" font-weight="bold">
            XAUUSD — SIMULASI CANDLESTICK
          </text>

          ${grid.join("")}
          ${zoneMarkup}
          ${levelMarkup}
          ${candleMarkup}
          ${annotationMarkup}
          ${xLabels}

          <rect x="${left}" y="${top}" width="${chartWidth}"
            height="${bottom - top}" fill="none"
            stroke="#475569" stroke-width="1"/>
        </svg>
      </div>

      <div style="display:flex;gap:16px;flex-wrap:wrap;
        margin-top:10px;font-size:12px;color:#cbd5e1;">
        <span><span style="color:#22c55e;">■</span> Bullish</span>
        <span><span style="color:#ef4444;">■</span> Bearish</span>
        <span><span style="color:#38bdf8;">━</span> Level harga</span>
        <span><span style="color:#f59e0b;">━</span> Area penting</span>
      </div>

      <p class="cp-caption">
        Ilustrasi edukasi. Angka harga dan bentuk pergerakan
        merupakan simulasi, bukan data pasar langsung.
      </p>
    </div>
  `;
}


// ============================================================
// DATA CANDLESTICK SIMULASI
// Format: { o: Open, h: High, l: Low, c: Close }
// ============================================================

const balanceCandles = [
  { o: 2650, h: 2655, l: 2644, c: 2648 },
  { o: 2648, h: 2652, l: 2642, c: 2650 },
  { o: 2650, h: 2654, l: 2645, c: 2647 },
  { o: 2647, h: 2651, l: 2641, c: 2649 },
  { o: 2649, h: 2653, l: 2644, c: 2646 },
  { o: 2646, h: 2650, l: 2640, c: 2648 },
  { o: 2648, h: 2652, l: 2643, c: 2645 },
  { o: 2645, h: 2651, l: 2642, c: 2649 },
  { o: 2649, h: 2653, l: 2644, c: 2647 },
  { o: 2647, h: 2650, l: 2641, c: 2645 },
  { o: 2645, h: 2652, l: 2643, c: 2650 },
  { o: 2650, h: 2654, l: 2646, c: 2648 },
  { o: 2648, h: 2652, l: 2642, c: 2646 },
  { o: 2646, h: 2651, l: 2641, c: 2649 }
];

const imbalanceCandles = [
  { o: 2650, h: 2654, l: 2647, c: 2652 },
  { o: 2652, h: 2658, l: 2650, c: 2657 },
  { o: 2657, h: 2665, l: 2656, c: 2663 },
  { o: 2663, h: 2672, l: 2661, c: 2670 },
  { o: 2670, h: 2678, l: 2668, c: 2676 },
  { o: 2676, h: 2684, l: 2674, c: 2682 },
  { o: 2682, h: 2687, l: 2679, c: 2684 },
  { o: 2684, h: 2689, l: 2680, c: 2686 },
  { o: 2686, h: 2692, l: 2683, c: 2690 },
  { o: 2690, h: 2694, l: 2686, c: 2691 }
];

const acceptanceCandles = [
  { o: 2650, h: 2654, l: 2647, c: 2652 },
  { o: 2652, h: 2658, l: 2650, c: 2656 },
  { o: 2656, h: 2662, l: 2654, c: 2660 },
  { o: 2660, h: 2668, l: 2659, c: 2666 },
  { o: 2666, h: 2672, l: 2664, c: 2670 },
  { o: 2670, h: 2675, l: 2667, c: 2672 },
  { o: 2672, h: 2676, l: 2669, c: 2671 },
  { o: 2671, h: 2677, l: 2668, c: 2674 },
  { o: 2674, h: 2679, l: 2671, c: 2676 },
  { o: 2676, h: 2682, l: 2673, c: 2680 },
  { o: 2680, h: 2685, l: 2677, c: 2682 }
];

const rejectionCandles = [
  { o: 2660, h: 2665, l: 2655, c: 2662 },
  { o: 2662, h: 2670, l: 2660, c: 2668 },
  { o: 2668, h: 2676, l: 2666, c: 2674 },
  { o: 2674, h: 2680, l: 2671, c: 2677 },
  { o: 2677, h: 2684, l: 2674, c: 2678 },
  { o: 2678, h: 2687, l: 2675, c: 2677 },
  { o: 2677, h: 2682, l: 2668, c: 2670 },
  { o: 2670, h: 2673, l: 2662, c: 2665 },
  { o: 2665, h: 2669, l: 2658, c: 2661 },
  { o: 2661, h: 2665, l: 2652, c: 2655 },
  { o: 2655, h: 2660, l: 2648, c: 2651 }
];

const failedAuctionCandles = [
  { o: 2650, h: 2655, l: 2647, c: 2653 },
  { o: 2653, h: 2660, l: 2651, c: 2658 },
  { o: 2658, h: 2665, l: 2656, c: 2662 },
  { o: 2662, h: 2669, l: 2660, c: 2667 },
  { o: 2667, h: 2676, l: 2665, c: 2673 },
  { o: 2673, h: 2681, l: 2671, c: 2678 },
  { o: 2678, h: 2688, l: 2675, c: 2680 },
  { o: 2680, h: 2691, l: 2677, c: 2679 },
  { o: 2679, h: 2684, l: 2670, c: 2673 },
  { o: 2673, h: 2677, l: 2664, c: 2667 },
  { o: 2667, h: 2670, l: 2658, c: 2661 },
  { o: 2661, h: 2665, l: 2652, c: 2656 }
];

const expansionCandles = [
  { o: 2650, h: 2653, l: 2647, c: 2651 },
  { o: 2651, h: 2655, l: 2649, c: 2653 },
  { o: 2653, h: 2656, l: 2650, c: 2652 },
  { o: 2652, h: 2657, l: 2651, c: 2655 },
  { o: 2655, h: 2662, l: 2654, c: 2660 },
  { o: 2660, h: 2670, l: 2658, c: 2668 },
  { o: 2668, h: 2680, l: 2666, c: 2678 },
  { o: 2678, h: 2690, l: 2675, c: 2687 },
  { o: 2687, h: 2697, l: 2684, c: 2694 },
  { o: 2694, h: 2700, l: 2690, c: 2697 }
];

const contractionCandles = [
  { o: 2670, h: 2684, l: 2665, c: 2678 },
  { o: 2678, h: 2683, l: 2670, c: 2674 },
  { o: 2674, h: 2680, l: 2668, c: 2676 },
  { o: 2676, h: 2680, l: 2671, c: 2675 },
  { o: 2675, h: 2679, l: 2672, c: 2676 },
  { o: 2676, h: 2679, l: 2673, c: 2675 },
  { o: 2675, h: 2678, l: 2673, c: 2676 },
  { o: 2676, h: 2679, l: 2674, c: 2677 },
  { o: 2677, h: 2680, l: 2675, c: 2678 },
  { o: 2678, h: 2681, l: 2676, c: 2679 }
];


// ============================================================
// CHART YANG DIGUNAKAN DALAM PELAJARAN
// ============================================================

const balanceChart = candlestickChart({
  id: "balance",
  title: "Gambar 1 — Market Balance",
  description:
    "Harga bergerak bolak-balik dalam rentang yang relatif sama. Candle menunjukkan aktivitas dua arah.",
  candles: balanceCandles,
  levels: [
    { price: 2654, label: "Batas atas", color: "#f59e0b" },
    { price: 2640, label: "Batas bawah", color: "#38bdf8" }
  ]
});

const imbalanceChart = candlestickChart({
  id: "imbalance",
  title: "Gambar 2 — Market Imbalance",
  description:
    "Dorongan bullish terlihat melalui candle yang relatif besar dan penutupan yang bergerak naik.",
  candles: imbalanceCandles,
  annotations: [
    { index: 3, price: 2670, text: "Dorongan kuat", labelY: 80 },
    { index: 7, price: 2686, text: "Kelanjutan", labelY: 125 }
  ]
});

const acceptanceChart = candlestickChart({
  id: "acceptance",
  title: "Gambar 3 — Acceptance di Atas Level",
  description:
    "Harga melewati area penting lalu beberapa candle berikutnya tetap mampu bertahan di atasnya.",
  candles: acceptanceCandles,
  levels: [
    { price: 2660, label: "Level yang ditembus", color: "#38bdf8" }
  ],
  zones: [
    { top: 2663, bottom: 2658, label: "Area penerimaan", color: "#22c55e" }
  ]
});

const rejectionChart = candlestickChart({
  id: "rejection",
  title: "Gambar 4 — Rejection dari Area Atas",
  description:
    "Harga sempat naik ke area atas, tetapi gagal mempertahankan posisi dan kemudian bergerak turun.",
  candles: rejectionCandles,
  levels: [
    { price: 2680, label: "Area penolakan", color: "#f59e0b" }
  ],
  annotations: [
    { index: 5, price: 2687, text: "Gagal bertahan", labelY: 75 }
  ]
});

const failedAuctionChart = candlestickChart({
  id: "failed-auction",
  title: "Gambar 5 — Failed Auction",
  description:
    "Harga mencoba keluar dari batas atas, tetapi tidak mampu bertahan dan kembali masuk ke area sebelumnya.",
  candles: failedAuctionCandles,
  levels: [
    { price: 2676, label: "Batas range", color: "#f59e0b" }
  ],
  annotations: [
    { index: 7, price: 2691, text: "Percobaan breakout", labelY: 75 },
    { index: 10, price: 2661, text: "Kembali turun", labelY: 190 }
  ]
});

const expansionChart = candlestickChart({
  id: "expansion",
  title: "Gambar 6 — Range Expansion",
  description:
    "Rentang pergerakan candle membesar. Harga mulai bergerak lebih jauh dibandingkan candle sebelumnya.",
  candles: expansionCandles,
  annotations: [
    { index: 1, price: 2653, text: "Range kecil", labelY: 205 },
    { index: 7, price: 2687, text: "Range membesar", labelY: 75 }
  ]
});

const contractionChart = candlestickChart({
  id: "contraction",
  title: "Gambar 7 — Range Contraction",
  description:
    "Ukuran candle dan rentang high-low mengecil. Pergerakan harga terlihat semakin rapat.",
  candles: contractionCandles,
  annotations: [
    { index: 0, price: 2678, text: "Range lebar", labelY: 80 },
    { index: 8, price: 2678, text: "Range mengecil", labelY: 170 }
  ]
});


// ============================================================
// ISI PELAJARAN
// ============================================================

const lessonContent = `

<div class="cp-lesson">

  <div class="cp-intro">
    <h1>PRICE ACTION MASTERCLASS</h1>
    <h2>Pelajaran 1 — Price Action, Market Auction &amp; Price Behavior</h2>

    <p>
      Di level ini, kamu akan belajar
      membaca pergerakan harga dengan lebih mendalam. Kita tidak
      hanya melihat bentuk candle, tetapi juga memahami apa yang
      sedang dilakukan harga di dalam pasar.
    </p>

    <p>
      Materi ini menggunakan contoh candlestick XAUUSD agar kamu
      bisa memahami hubungan antara candle, area harga, tekanan
      beli, tekanan jual, dan perubahan perilaku pasar.
    </p>

    <div class="cp-note">
      <strong>Catatan penting:</strong>
      Seluruh angka harga dan chart pada materi ini merupakan
      simulasi untuk pembelajaran. Bukan harga XAUUSD saat ini
      dan bukan sinyal BUY atau SELL.
    </div>
  </div>


  <h3>1. Apa Itu Price Action?</h3>

  <p>
    Price Action adalah cara membaca pergerakan harga berdasarkan
    apa yang terlihat pada chart. Kita mengamati bagaimana harga
    naik, turun, berhenti, menolak suatu area, menembus level,
    atau kembali ke area sebelumnya.
  </p>

  <p>
    Dalam praktiknya, Price Action tidak cukup hanya membaca satu
    candle. Kamu harus melihat hubungan antara beberapa candle,
    posisi harga, struktur pasar, dan area yang sedang diuji.
  </p>

  <p>
    Contohnya, sebuah candle bullish besar memang menunjukkan
    bahwa harga ditutup lebih tinggi daripada pembukaannya.
    Namun, candle itu belum otomatis membuktikan bahwa harga
    akan terus naik.
  </p>

  <div class="cp-tip">
    <strong>TIPS CHOKY PINKY</strong>
    <p>
      Jangan menilai pasar hanya dari warna candle. Lihat lokasi
      candle tersebut, pergerakan sebelumnya, dan apa yang terjadi
      setelah candle selesai terbentuk.
    </p>
  </div>


  <h3>2. Memahami Candlestick</h3>

  <p>
    Setiap candle memiliki empat informasi utama yang disebut OHLC:
  </p>

  <ul>
    <li><strong>Open:</strong> harga pembukaan candle.</li>
    <li><strong>High:</strong> harga tertinggi selama periode candle.</li>
    <li><strong>Low:</strong> harga terendah selama periode candle.</li>
    <li><strong>Close:</strong> harga penutupan candle.</li>
  </ul>

  <p>
    Body candle menunjukkan jarak antara Open dan Close.
    Wick atau shadow menunjukkan seberapa jauh harga sempat
    bergerak ke atas atau ke bawah selama periode tersebut.
  </p>

  <p>
    Candle bullish terbentuk ketika Close lebih tinggi daripada
    Open. Candle bearish terbentuk ketika Close lebih rendah
    daripada Open.
  </p>

  <div class="cp-note">
    Candle tidak memperlihatkan siapa pelaku transaksi,
    niat institusi, atau seluruh antrean order di pasar.
    Candle hanya memperlihatkan rangkuman pergerakan harga
    selama periode yang dipilih.
  </div>


  <h3>3. Apa Itu Market Auction?</h3>

  <p>
    Market Auction adalah cara memahami pasar sebagai proses
    pencarian harga. Harga bergerak untuk mencari area yang
    bersedia diterima oleh pembeli dan penjual.
  </p>

  <p>
    Ketika harga berada di suatu area, aktivitas pasar dapat
    menjadi relatif seimbang. Jika salah satu sisi mulai lebih
    dominan, harga dapat bergerak menjauh dari area tersebut.
  </p>

  <p>
    Bayangkan sebuah pasar tempat pembeli dan penjual terus
    melakukan transaksi. Jika keduanya masih nyaman bertransaksi
    di sekitar harga yang sama, harga cenderung bergerak bolak-balik.
    Jika keseimbangan berubah, harga dapat mencari area baru.
  </p>

  <p>
    Market Auction merupakan kerangka untuk memahami perilaku
    harga. Ini bukan bukti bahwa kita dapat melihat seluruh
    transaksi atau mengetahui identitas pelaku pasar dari chart.
  </p>


  <h3>4. Market Balance — Kondisi Seimbang</h3>

  <p>
    Market Balance terjadi ketika harga bergerak dalam rentang
    tertentu dan belum menunjukkan dominasi arah yang jelas.
  </p>

  <p>
    Dalam kondisi ini, pembeli dan penjual masih sama-sama
    mampu memberikan respons. Harga bisa naik menuju batas
    atas, turun menuju batas bawah, lalu kembali bergerak
    di tengah rentang.
  </p>

  <p>
    Perhatikan chart berikut. Candle bergerak naik dan turun
    di dalam rentang yang relatif sama.
  </p>

  ${balanceChart}

  <p>
    Hal yang perlu kamu amati:
  </p>

  <ul>
    <li>Harga beberapa kali bergerak menuju batas atas.</li>
    <li>Harga juga beberapa kali bergerak menuju batas bawah.</li>
    <li>Belum ada pergerakan satu arah yang konsisten.</li>
    <li>Body candle cenderung saling tumpang tindih.</li>
  </ul>

  <p>
    Pada kondisi seperti ini, jangan memaksakan kesimpulan
    bahwa pasar sedang bullish atau bearish hanya karena
    beberapa candle terakhir berwarna sama.
  </p>

  <div class="cp-tip">
    <strong>TIPS CHOKY PINKY</strong>
    <p>
      Saat harga masih berada di dalam range, pahami dulu
      batas atas dan batas bawahnya. Jangan menganggap setiap
      candle bullish sebagai awal kenaikan besar.
    </p>
  </div>


  <h3>5. Market Imbalance — Kondisi Tidak Seimbang</h3>

  <p>
    Market Imbalance menggambarkan kondisi ketika harga bergerak
    lebih kuat ke satu arah. Salah satu sisi terlihat lebih
    dominan dalam mendorong harga.
  </p>

  <p>
    Contohnya, harga XAUUSD bergerak naik dengan beberapa candle
    bullish yang memiliki body relatif besar dan penutupan
    yang semakin tinggi.
  </p>

  ${imbalanceChart}

  <p>
    Ciri yang bisa kamu amati:
  </p>

  <ul>
    <li>Harga bergerak lebih jauh dalam satu arah.</li>
    <li>Body candle relatif besar dibandingkan candle sebelumnya.</li>
    <li>Penutupan candle cenderung berada dekat ujung pergerakan.</li>
    <li>Harga tidak terlalu lama berhenti di area yang sama.</li>
  </ul>

  <p>
    Namun, imbalance bukan berarti harga akan terus bergerak
    tanpa koreksi. Setelah dorongan kuat, harga masih bisa
    beristirahat, melakukan pullback, atau bahkan berubah arah.
  </p>


  <h3>6. Perbedaan Balance dan Imbalance</h3>

  <p>
    Balance menunjukkan aktivitas harga yang relatif seimbang.
    Imbalance menunjukkan adanya dorongan yang lebih dominan
    ke satu arah.
  </p>

  <ul>
    <li><strong>Balance:</strong> harga cenderung bergerak bolak-balik.</li>
    <li><strong>Imbalance:</strong> harga cenderung bergerak menjauh.</li>
    <li><strong>Balance:</strong> candle sering saling tumpang tindih.</li>
    <li><strong>Imbalance:</strong> candle dapat menunjukkan ekspansi.</li>
  </ul>

  <p>
    Kedua kondisi tersebut dapat bergantian. Harga yang bergerak
    kuat bisa berhenti dan membentuk balance. Sebaliknya, harga
    yang lama bergerak dalam range bisa mengalami ekspansi.
  </p>


  <h3>7. Acceptance — Harga Diterima di Suatu Area</h3>

  <p>
    Acceptance berarti harga mampu bertahan atau melakukan
    aktivitas di suatu area setelah mencapai area tersebut.
  </p>

  <p>
    Misalnya, XAUUSD berhasil melewati level simulasi 2660.
    Setelah itu, beberapa candle tetap ditutup di atas area
    tersebut. Kondisi ini dapat menjadi petunjuk bahwa harga
    mulai diterima di area yang lebih tinggi.
  </p>

  ${acceptanceChart}

  <p>
    Perhatikan bahwa kita tidak hanya melihat candle yang
    pertama kali menembus level. Kita juga memperhatikan
    candle-candle setelahnya.
  </p>

  <p>
    Beberapa pertanyaan yang perlu kamu perhatikan:
  </p>

  <ul>
    <li>Apakah candle berhasil ditutup di atas level?</li>
    <li>Apakah candle berikutnya tetap bertahan di atasnya?</li>
    <li>Apakah harga kembali turun dan gagal mempertahankan area?</li>
    <li>Apakah terbentuk kelanjutan pergerakan?</li>
  </ul>

  <p>
    Acceptance bukan jaminan bahwa harga akan terus naik.
    Ini adalah pembacaan kondisi yang perlu dikonfirmasi
    oleh perkembangan harga berikutnya.
  </p>


  <h3>8. Rejection — Harga Ditolak dari Suatu Area</h3>

  <p>
    Rejection menggambarkan kondisi ketika harga mencoba
    bergerak ke suatu area, tetapi gagal mempertahankan
    posisinya dan kembali menjauh.
  </p>

  <p>
    Contohnya, harga XAUUSD naik menuju area 2680, sempat
    bergerak lebih tinggi, tetapi kemudian ditutup kembali
    di bawah area tersebut.
  </p>

  ${rejectionChart}

  <p>
    Hal yang perlu diperhatikan:
  </p>

  <ul>
    <li>Harga mencoba memasuki area atas.</li>
    <li>Terlihat penolakan atau kegagalan mempertahankan harga.</li>
    <li>Candle berikutnya mulai bergerak turun.</li>
    <li>Pergerakan lanjutan membantu menilai kekuatan rejection.</li>
  </ul>

  <p>
    Wick panjang dapat menjadi petunjuk bahwa harga sempat
    bergerak jauh lalu kembali. Namun, wick saja tidak cukup
    untuk memastikan bahwa area tersebut benar-benar ditolak.
  </p>

  <div class="cp-note">
    Jangan mengartikan setiap wick panjang sebagai manipulasi.
    Perhatikan penutupan candle, lokasi, struktur, dan respons
    harga setelahnya.
  </div>


  <h3>9. Perbedaan Acceptance dan Rejection</h3>

  <p>
    Acceptance dan Rejection sama-sama berkaitan dengan respons
    harga terhadap suatu area, tetapi keduanya memiliki
    karakter yang berbeda.
  </p>

  <ul>
    <li>
      <strong>Acceptance:</strong> harga mampu bertahan atau
      melakukan aktivitas di area yang diuji.
    </li>
    <li>
      <strong>Rejection:</strong> harga gagal mempertahankan
      posisi di area yang diuji dan bergerak menjauh.
    </li>
  </ul>

  <p>
    Jangan terburu-buru menyimpulkan hanya berdasarkan satu candle.
    Tunggu perkembangan berikutnya agar pembacaanmu memiliki konteks.
  </p>


  <h3>10. Initiative dan Responsive Movement</h3>

  <p>
    Dalam konsep Auction Market, terdapat dua istilah yang
    berguna untuk memahami perilaku harga.
  </p>

  <p>
    <strong>Initiative Activity</strong> menggambarkan aktivitas
    yang mendorong harga keluar dari area sebelumnya untuk
    mencari area harga yang berbeda.
  </p>

  <p>
    <strong>Responsive Activity</strong> menggambarkan respons
    harga ketika kembali menghadapi area yang dianggap menarik
    atau penting oleh pelaku pasar.
  </p>

  <p>
    Sebagai contoh, harga bergerak kuat menembus batas range.
    Kemudian, harga kembali menguji area yang sebelumnya
    ditembus. Pergerakan awal dapat dibaca sebagai dorongan
    initiative, sedangkan respons saat pengujian kembali
    dapat diamati sebagai responsive activity.
  </p>

  <div class="cp-note">
    Istilah initiative dan responsive merupakan kerangka
    analisis perilaku pasar. Chart candlestick tidak membuktikan
    secara langsung siapa pelaku yang melakukan transaksi.
  </div>


  <h3>11. Failed Auction — Kegagalan Mencari Harga Baru</h3>

  <p>
    Failed Auction terjadi ketika harga mencoba bergerak keluar
    dari suatu area, tetapi gagal mempertahankan pergerakan
    tersebut dan kembali ke area sebelumnya.
  </p>

  <p>
    Contohnya, harga berada dalam range. Kemudian harga naik
    melewati batas atas, tetapi tidak mampu bertahan dan
    kembali turun.
  </p>

  ${failedAuctionChart}

  <p>
    Dalam chart tersebut, harga sempat bergerak melewati
    batas atas range. Namun, candle berikutnya tidak mampu
    melanjutkan kenaikan dan harga kembali masuk ke area lama.
  </p>

  <p>
    Kondisi ini bisa menjadi peringatan bahwa breakout
    belum mendapatkan penerimaan yang cukup.
  </p>

  <p>
    Tetapi ingat, Failed Auction tidak otomatis berarti
    harga harus berbalik jauh ke arah sebaliknya. Harga
    bisa saja kembali berkonsolidasi.
  </p>

  <div class="cp-tip">
    <strong>TIPS CHOKY PINKY</strong>
    <p>
      Satu kali tembus belum tentu perubahan arah. Jangan
      buru-buru jatuh cinta pada breakout. Tunggu harga
      membuktikan dirinya.
    </p>
  </div>


  <h3>12. Price Discovery — Pencarian Area Harga Baru</h3>

  <p>
    Price Discovery adalah proses ketika pasar bergerak
    mencari area harga yang baru.
  </p>

  <p>
    Ketika harga terus bergerak naik dan berhasil membentuk
    area aktivitas yang lebih tinggi, pasar sedang mengeksplorasi
    tingkat harga yang berbeda dari sebelumnya.
  </p>

  <p>
    Dalam pembacaan chart, kamu dapat mengamati:
  </p>

  <ul>
    <li>Apakah harga berhasil melewati area sebelumnya?</li>
    <li>Apakah harga mampu bertahan di area yang baru?</li>
    <li>Apakah terbentuk struktur pergerakan yang mendukung?</li>
    <li>Apakah pergerakan masih kuat atau mulai melemah?</li>
  </ul>

  <p>
    Price Discovery bukan berarti kita tahu harga tertinggi
    atau terendah yang akan terbentuk. Kita hanya membaca
    proses pergerakan yang sedang berlangsung.
  </p>


  <h3>13. Range Expansion — Rentang Harga Membesar</h3>

  <p>
    Range Expansion terjadi ketika rentang pergerakan harga
    menjadi lebih besar dibandingkan periode sebelumnya.
  </p>

  <p>
    Candle memiliki jarak High-Low yang semakin lebar.
    Jika terjadi bersama dorongan satu arah, kondisi ini
    dapat menunjukkan peningkatan aktivitas pergerakan.
  </p>

  ${expansionChart}

  <p>
    Pada chart tersebut, candle awal memiliki rentang relatif
    kecil. Kemudian ukuran candle dan jarak pergerakan
    semakin besar.
  </p>

  <p>
    Perlu diingat, range expansion tidak selalu bullish.
    Ekspansi bisa terjadi ke atas maupun ke bawah.
  </p>


  <h3>14. Range Contraction — Rentang Harga Mengecil</h3>

  <p>
    Range Contraction adalah kondisi ketika rentang pergerakan
    harga semakin kecil.
  </p>

  <p>
    Body candle dan jarak High-Low cenderung mengecil.
    Pergerakan terlihat semakin rapat dibandingkan sebelumnya.
  </p>

  ${contractionChart}

  <p>
    Kondisi ini dapat menunjukkan bahwa aktivitas pergerakan
    sedang menyempit. Namun, contraction tidak memberitahu
    kita secara pasti ke mana arah ekspansi berikutnya.
  </p>

  <p>
    Jangan langsung menganggap contraction sebagai sinyal
    BUY atau SELL. Perhatikan konteks dan tunggu bukti
    arah pergerakan berikutnya.
  </p>


  <h3>15. Volatility Expansion dan Volatility Contraction</h3>

  <p>
    Volatility menggambarkan seberapa besar perubahan harga
    dalam suatu periode.
  </p>

  <p>
    <strong>Volatility Expansion</strong> berarti perubahan
    harga menjadi lebih besar atau lebih cepat dibandingkan
    kondisi sebelumnya.
  </p>

  <p>
    <strong>Volatility Contraction</strong> berarti perubahan
    harga menjadi lebih kecil atau lebih tenang.
  </p>

  <p>
    Pada XAUUSD, perubahan volatilitas dapat terjadi ketika
    pasar memasuki sesi perdagangan yang lebih aktif,
    merespons berita ekonomi, atau mengalami perubahan
    kondisi pasar lainnya.
  </p>

  <div class="cp-note">
    Volatilitas tinggi berarti pergerakan harga lebih besar,
    bukan berarti peluang profit otomatis lebih besar.
    Risiko pergerakan yang merugikan juga dapat meningkat.
  </div>


  <h3>16. Effort vs Result</h3>

  <p>
    Effort vs Result adalah cara membandingkan besarnya
    aktivitas pergerakan dengan hasil yang berhasil dicapai.
  </p>

  <p>
    Misalnya, harga membentuk beberapa candle bullish dengan
    wick atas yang panjang, tetapi harga tidak berhasil
    bergerak jauh lebih tinggi.
  </p>

  <p>
    Ini dapat menjadi petunjuk bahwa dorongan naik belum
    menghasilkan kemajuan harga yang sebanding.
  </p>

  <p>
    Sebaliknya, jika beberapa candle dengan pergerakan relatif
    efisien mampu membawa harga bergerak jauh, hasilnya
    terlihat lebih besar dibandingkan usaha pergerakannya.
  </p>

  <p>
    Effort vs Result harus dibaca dalam konteks. Kita tidak
    bisa menyimpulkan adanya distribusi, akumulasi, atau
    aktivitas institusi hanya dari bentuk candle.
  </p>


  <h3>17. Context Reading — Membaca Konteks Harga</h3>

  <p>
    Context Reading adalah kemampuan memahami candle
    berdasarkan kondisi pasar secara keseluruhan.
  </p>

  <p>
    Sebuah candle bullish besar dapat memiliki arti berbeda
    tergantung lokasinya:
  </p>

  <ul>
    <li>
      Di tengah range, candle tersebut bisa saja hanya
      bagian dari pergerakan bolak-balik.
    </li>
    <li>
      Setelah breakout yang valid, candle tersebut bisa
      menjadi bagian dari dorongan lanjutan.
    </li>
    <li>
      Tepat di area resistance, candle tersebut tetap perlu
      diperhatikan respons setelahnya.
    </li>
    <li>
      Setelah penurunan panjang, candle tersebut belum
      otomatis membuktikan perubahan tren.
    </li>
  </ul>

  <p>
    Karena itu, jangan pernah membaca candle secara terpisah.
    Perhatikan struktur, lokasi, volatilitas, dan reaksi
    harga berikutnya.
  </p>


  <h3>18. Studi Kasus Simulasi XAUUSD</h3>

  <p>
    Bayangkan XAUUSD bergerak di sekitar harga simulasi 2650.
    Harga beberapa kali bergerak di antara 2640 dan 2654.
    Kondisi ini menunjukkan range yang relatif seimbang.
  </p>

  <p>
    Kemudian harga berhasil naik melewati batas atas range.
    Setelah breakout, kamu tidak langsung menyimpulkan bahwa
    harga pasti akan terus naik.
  </p>

  <p>
    Kamu mengamati beberapa hal:
  </p>

  <ol>
    <li>Apakah candle berhasil ditutup di atas batas range?</li>
    <li>Apakah harga tetap bertahan di atas area tersebut?</li>
    <li>Apakah ada dorongan lanjutan?</li>
    <li>Apakah harga justru kembali masuk ke dalam range?</li>
    <li>Di titik mana skenario awal dianggap tidak berlaku?</li>
  </ol>

  <p>
    Jika harga bertahan dan membentuk kelanjutan pergerakan,
    skenario acceptance dapat dipertimbangkan.
  </p>

  <p>
    Jika harga gagal bertahan dan kembali masuk ke range,
    skenario failed auction dapat dipertimbangkan.
  </p>

  <p>
    Kedua skenario tersebut harus tetap terbuka sampai
    pergerakan harga memberikan bukti yang lebih jelas.
  </p>


  <h3>19. Kesalahan Umum Saat Membaca Price Action</h3>

  <ul>
    <li>
      Menganggap satu candle bullish sebagai jaminan harga akan naik.
    </li>
    <li>
      Menganggap satu candle bearish sebagai jaminan harga akan turun.
    </li>
    <li>
      Menganggap setiap wick panjang sebagai manipulasi.
    </li>
    <li>
      Menganggap setiap breakout pasti valid.
    </li>
    <li>
      Menganggap setiap rejection pasti menghasilkan reversal.
    </li>
    <li>
      Mengabaikan struktur dan lokasi harga.
    </li>
    <li>
      Memaksakan entry ketika pasar masih berada di tengah range.
    </li>
    <li>
      Menganggap volatilitas tinggi selalu berarti peluang lebih baik.
    </li>
  </ul>

  <div class="cp-tip">
    <strong>PESAN CHOKY PINKY</strong>
    <p>
      Tugas trader bukan menebak ke mana harga akan pergi,
      tetapi membaca ke mana harga sedang bergerak.
      Tunggu bukti, baru bereaksi. Kalau sibuk menebak,
      bukan profit yang datang, malah kepala yang pusing!
    </p>
  </div>


  <h3>20. Checklist Membaca Price Action</h3>

  <p>
    Saat membuka chart XAUUSD, biasakan memperhatikan
    urutan pembacaan berikut:
  </p>

  <ol>
    <li>Identifikasi apakah pasar sedang balance atau imbalance.</li>
    <li>Tandai batas atas dan batas bawah range jika ada.</li>
    <li>Perhatikan area yang sedang diuji oleh harga.</li>
    <li>Amati apakah harga menunjukkan acceptance atau rejection.</li>
    <li>Periksa apakah breakout mendapatkan kelanjutan.</li>
    <li>Amati apakah range sedang membesar atau mengecil.</li>
    <li>Bandingkan dorongan harga dengan hasil pergerakannya.</li>
    <li>Tentukan kondisi yang dapat membatalkan skenario.</li>
    <li>Jangan mengambil keputusan tanpa rencana risiko.</li>
  </ol>


  <h3>21. Catatan Khusus untuk XAUUSD</h3>

  <p>
    XAUUSD umumnya menunjukkan harga emas terhadap dolar AS.
    Dalam banyak platform retail, instrumen ini ditawarkan
    sebagai produk derivatif atau CFD, bukan kepemilikan
    emas fisik.
  </p>

  <p>
    Nilai kontrak, ukuran lot, spread, swap, komisi, dan
    ketentuan perdagangan dapat berbeda antarbroker.
    Karena itu, jangan menganggap spesifikasi satu broker
    berlaku untuk semua broker.
  </p>

  <p>
    Pergerakan XAUUSD dapat dipengaruhi oleh berbagai faktor,
    termasuk kondisi dolar AS, suku bunga, ekspektasi kebijakan
    bank sentral, data ekonomi, dan sentimen pasar.
  </p>

  <p>
    Ketika berita berdampak tinggi dirilis, candle dapat
    bergerak cepat dan memiliki rentang yang jauh lebih besar.
    Hindari mengambil keputusan hanya berdasarkan satu
    candle yang terbentuk saat kondisi pasar sangat cepat.
  </p>


  <h3>22. Kesimpulan Pelajaran 1</h3>

  <div class="cp-summary">
    <p>
      Pada pelajaran pertama ini, kamu sudah mempelajari
      dasar membaca Price Action melalui Market Auction
      dan perilaku harga.
    </p>

    <ul>
      <li>Price Action adalah pembacaan perilaku harga.</li>
      <li>Market Auction menjelaskan proses pencarian harga.</li>
      <li>Balance menunjukkan kondisi relatif seimbang.</li>
      <li>Imbalance menunjukkan dorongan yang lebih dominan.</li>
      <li>Acceptance menunjukkan harga mampu bertahan di area.</li>
      <li>Rejection menunjukkan kegagalan mempertahankan area.</li>
      <li>Failed Auction adalah kegagalan mempertahankan pergerakan keluar dari area.</li>
      <li>Range Expansion menunjukkan rentang harga membesar.</li>
      <li>Range Contraction menunjukkan rentang harga mengecil.</li>
      <li>Context Reading membantu memahami candle secara menyeluruh.</li>
    </ul>

    <p>
      Intinya, jangan hanya melihat candle. Pahami lokasi,
      struktur, dan apa yang dilakukan harga setelahnya.
    </p>
  </div>


  <div class="cp-note">
    <strong>PESAN PENUTUP CHOKY PINKY</strong>
    <p>
      Jangan sibuk meramal harga. Belajar membaca apa yang
      sedang dilakukan harga. Trader yang baik tidak harus
      tahu masa depan, cukup tahu kapan harus bertindak.
    </p>
    <p>
      Ingat, tidak setiap pergerakan harus kamu ikuti.
      Menunggu juga bagian dari trading.
    </p>
    <p><strong>— Choky Pinky</strong></p>
  </div>

  <div class="cp-disclaimer">
    <strong>Disclaimer edukasi:</strong>
    Materi ini hanya untuk pembelajaran dan bukan rekomendasi
    transaksi. Price Action tidak menjamin hasil trading.
    Selalu pahami risiko, gunakan ukuran posisi yang sesuai,
    dan tentukan batas kerugian sebelum melakukan transaksi.
  </div>

</div>
`;


// ============================================================
// EXPORT LEVEL 12
// ============================================================

const level12 = {
  title: "Level 12 — Price Action Masterclass XAUUSD",

  description:
    "Belajar membaca perilaku harga XAUUSD melalui Price Action, Market Auction, struktur pasar, momentum, liquidity, dan eksekusi trading.",

  lessons: [
    {
      title: "Pelajaran 1 — Price Action, Market Auction & Price Behavior",
      content: lessonContent
    }
  ]
};

export default level12;
