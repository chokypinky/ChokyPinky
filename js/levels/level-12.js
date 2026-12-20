
// ============================================================
// CHOKY PINKY
// LEVEL 12 — PRICE ACTION MASTERCLASS XAUUSD
// Pelajaran 1 — Price Action, Market Auction & Price Behavior
//
// REALISTIC XAUUSD CANDLESTICK CHART
// - Candle lebih rapat dan lebih banyak
// - Bullish hijau, bearish merah
// - Body dan wick bervariasi
// - Pullback, spike, konsolidasi, dan volatility
// - Skala harga di sisi kanan
// - Waktu simulasi di sisi bawah
// - Semua harga adalah simulasi edukasi
// ============================================================


// ============================================================
// 1. PEMBUAT DATA CANDLESTICK SIMULASI
// ============================================================

// Membuat candle dari rangkaian titik harga.
// Pergerakan dibuat dengan variasi kecil agar tidak terlihat
// seperti garis lurus atau tangga yang terlalu sempurna.

function createRealisticCandles(anchors, count = 48, volatility = 1) {
  const candles = [];

  for (let i = 0; i < count; i++) {
    const position = (i / (count - 1)) * (anchors.length - 1);
    const segment = Math.floor(position);
    const fraction = position - segment;

    const start = anchors[segment];
    const end = anchors[Math.min(segment + 1, anchors.length - 1)];

    const base = start + (end - start) * fraction;

    // Variasi deterministik agar setiap candle tidak seragam.
    const wave =
      Math.sin(i * 2.17) * 0.42 +
      Math.sin(i * 0.83) * 0.31 +
      Math.cos(i * 1.39) * 0.19;

    const previousWave =
      Math.sin((i - 1) * 2.17) * 0.42 +
      Math.sin((i - 1) * 0.83) * 0.31 +
      Math.cos((i - 1) * 1.39) * 0.19;

    const openBase = i === 0
      ? base - wave * volatility * 0.45
      : candles[i - 1].c;

    const close = base + wave * volatility;
    const open = openBase + previousWave * volatility * 0.16;

    const body = Math.abs(close - open);

    const upperWick =
      (0.18 + Math.abs(Math.sin(i * 1.73)) * 0.72) *
      volatility +
      body * 0.12;

    const lowerWick =
      (0.16 + Math.abs(Math.cos(i * 1.21)) * 0.68) *
      volatility +
      body * 0.12;

    // Beberapa candle diberi wick lebih panjang untuk
    // menggambarkan spike dan penolakan harga.
    const spike = i % 13 === 5 || i % 17 === 9;

    const high = Math.max(open, close) +
      upperWick * (spike ? 2.0 : 1);

    const low = Math.min(open, close) -
      lowerWick * (spike ? 1.8 : 1);

    candles.push({
      o: Number(open.toFixed(2)),
      h: Number(high.toFixed(2)),
      l: Number(low.toFixed(2)),
      c: Number(close.toFixed(2))
    });
  }

  return candles;
}


// ============================================================
// 2. PEMBUAT CHART CANDLESTICK PROFESIONAL
// ============================================================

function candlestickChart({
  title,
  description,
  candles,
  levels = [],
  zones = [],
  annotations = [],
  timeLabel = "M15"
}) {
  const width = 820;
  const height = 390;

  const left = 48;
  const right = 748;
  const top = 48;
  const bottom = 310;

  const chartWidth = right - left;
  const chartHeight = bottom - top;

  const allPrices = candles.flatMap(c => [c.h, c.l]);

  levels.forEach(item => allPrices.push(item.price));

  zones.forEach(item => {
    allPrices.push(item.top, item.bottom);
  });

  let minPrice = Math.min(...allPrices);
  let maxPrice = Math.max(...allPrices);

  const padding = (maxPrice - minPrice) * 0.13 || 1;

  minPrice -= padding;
  maxPrice += padding;

  const priceRange = maxPrice - minPrice;

  const priceToY = price =>
    bottom - ((price - minPrice) / priceRange) * chartHeight;

  const step = chartWidth / candles.length;
  const candleWidth = Math.max(4, Math.min(9, step * 0.68));

  // Grid harga dan label sisi kanan.
  const gridMarkup = [];

  for (let i = 0; i <= 5; i++) {
    const y = top + (chartHeight / 5) * i;
    const price = maxPrice - (priceRange / 5) * i;

    gridMarkup.push(`
      <line
        x1="${left}"
        y1="${y}"
        x2="${right}"
        y2="${y}"
        stroke="#263548"
        stroke-width="0.8"
      />

      <text
        x="756"
        y="${y + 4}"
        fill="#a7b3c5"
        font-size="11"
        text-anchor="start"
      >${price.toFixed(2)}</text>
    `);
  }

  // Garis vertikal tipis.
  const verticalGrid = [];

  for (let i = 0; i <= 8; i++) {
    const x = left + (chartWidth / 8) * i;

    verticalGrid.push(`
      <line
        x1="${x}"
        y1="${top}"
        x2="${x}"
        y2="${bottom}"
        stroke="#1e2b3c"
        stroke-width="0.7"
      />
    `);
  }

  // Zona harga.
  const zoneMarkup = zones.map(zone => {
    const yTop = priceToY(zone.top);
    const yBottom = priceToY(zone.bottom);
    const color = zone.color || "#f59e0b";

    return `
      <rect
        x="${left}"
        y="${Math.min(yTop, yBottom)}"
        width="${chartWidth}"
        height="${Math.max(2, Math.abs(yBottom - yTop))}"
        fill="${color}"
        opacity="0.13"
      />

      <line
        x1="${left}"
        y1="${yTop}"
        x2="${right}"
        y2="${yTop}"
        stroke="${color}"
        stroke-width="1"
        stroke-dasharray="4 4"
      />

      <text
        x="${right - 7}"
        y="${Math.min(yTop, yBottom) + 13}"
        text-anchor="end"
        fill="${color}"
        font-size="10"
        font-weight="bold"
      >${zone.label}</text>
    `;
  }).join("");

  // Level harga.
  const levelMarkup = levels.map(level => {
    const y = priceToY(level.price);
    const color = level.color || "#38bdf8";

    return `
      <line
        x1="${left}"
        y1="${y}"
        x2="${right}"
        y2="${y}"
        stroke="${color}"
        stroke-width="1.2"
        stroke-dasharray="6 4"
      />

      <text
        x="${right - 6}"
        y="${y - 5}"
        text-anchor="end"
        fill="${color}"
        font-size="10"
        font-weight="bold"
      >${level.label}</text>
    `;
  }).join("");

  // Candlestick.
  const candleMarkup = candles.map((candle, index) => {
    const x = left + step * index + step / 2;

    const openY = priceToY(candle.o);
    const closeY = priceToY(candle.c);
    const highY = priceToY(candle.h);
    const lowY = priceToY(candle.l);

    const bullish = candle.c >= candle.o;
    const color = bullish ? "#16c784" : "#ea3943";

    const bodyTop = Math.min(openY, closeY);
    const bodyHeight = Math.max(1.5, Math.abs(closeY - openY));

    return `
      <g>
        <line
          x1="${x}"
          y1="${highY}"
          x2="${x}"
          y2="${lowY}"
          stroke="${color}"
          stroke-width="1.25"
        />

        <rect
          x="${x - candleWidth / 2}"
          y="${bodyTop}"
          width="${candleWidth}"
          height="${bodyHeight}"
          fill="${color}"
          stroke="${color}"
          stroke-width="0.6"
          rx="0.35"
        />
      </g>
    `;
  }).join("");

  // Anotasi.
  const annotationMarkup = annotations.map(item => {
    const index = Math.max(0, Math.min(candles.length - 1, item.index));
    const candle = candles[index];

    const x = left + step * index + step / 2;
    const y = priceToY(item.price ?? candle.c);
    const color = item.color || "#facc15";
    const labelY = item.labelY || Math.max(25, y - 28);

    return `
      <g>
        <line
          x1="${x}"
          y1="${labelY + 5}"
          x2="${x}"
          y2="${y - 4}"
          stroke="${color}"
          stroke-width="1"
        />

        <circle
          cx="${x}"
          cy="${y}"
          r="2.8"
          fill="${color}"
        />

        <text
          x="${x}"
          y="${labelY}"
          text-anchor="middle"
          fill="${color}"
          font-size="10"
          font-weight="bold"
          paint-order="stroke"
          stroke="#0b1220"
          stroke-width="3"
          stroke-linejoin="round"
        >${item.text}</text>
      </g>
    `;
  }).join("");

  // Label waktu.
  const timeMarkup = [
    { x: left, label: "09:00" },
    { x: left + chartWidth * 0.25, label: "10:00" },
    { x: left + chartWidth * 0.5, label: "11:00" },
    { x: left + chartWidth * 0.75, label: "12:00" },
    { x: right, label: "13:00" }
  ].map(item => `
    <text
      x="${item.x}"
      y="334"
      text-anchor="middle"
      fill="#8493a8"
      font-size="10"
    >${item.label}</text>
  `).join("");

  return `
    <div class="cp-chart-box">
      <h4>${title}</h4>
      <p>${description}</p>

      <div style="width:100%;overflow-x:auto;">
        <svg
          viewBox="0 0 ${width} ${height}"
          role="img"
          aria-label="${title}"
          style="
            width:100%;
            min-width:340px;
            height:auto;
            display:block;
            background:#0b1220;
            border:1px solid #263548;
            border-radius:10px;
          "
        >
          <defs>
            <clipPath id="clip-${title.replace(/[^a-z0-9]/gi, "")}">
              <rect
                x="${left}"
                y="${top}"
                width="${chartWidth}"
                height="${chartHeight}"
              />
            </clipPath>
          </defs>

          <text
            x="${left}"
            y="23"
            fill="#e5edf7"
            font-size="13"
            font-weight="bold"
          >XAUUSD</text>

          <text
            x="${left + 57}"
            y="23"
            fill="#91a0b5"
            font-size="10"
          >${timeLabel} · SIMULASI</text>

          ${gridMarkup.join("")}
          ${verticalGrid.join("")}

          <g clip-path="url(#clip-${title.replace(/[^a-z0-9]/gi, "")})">
            ${zoneMarkup}
            ${levelMarkup}
            ${candleMarkup}
            ${annotationMarkup}
          </g>

          ${timeMarkup}

          <text
            x="${left}"
            y="365"
            fill="#64748b"
            font-size="10"
          >Waktu simulasi</text>

          <text
            x="${right}"
            y="365"
            fill="#64748b"
            font-size="10"
            text-anchor="end"
          >Harga USD</text>

          <rect
            x="${left}"
            y="${top}"
            width="${chartWidth}"
            height="${chartHeight}"
            fill="none"
            stroke="#3b4b60"
            stroke-width="0.8"
          />
        </svg>
      </div>

      <div style="
        display:flex;
        flex-wrap:wrap;
        gap:14px;
        margin-top:10px;
        color:#cbd5e1;
        font-size:11px;
      ">
        <span><span style="color:#16c784;">■</span> Bullish</span>
        <span><span style="color:#ea3943;">■</span> Bearish</span>
        <span><span style="color:#38bdf8;">━</span> Level harga</span>
        <span><span style="color:#f59e0b;">━</span> Zona penting</span>
      </div>

      <p class="cp-caption">
        Chart candlestick simulasi untuk pembelajaran.
        Harga bukan data live atau data historis broker.
      </p>
    </div>
  `;
}


// ============================================================
// 3. DATA ANCHOR PERILAKU HARGA
// Setiap rangkaian memiliki karakter berbeda.
// ============================================================

const balanceCandles = createRealisticCandles(
  [
    2650, 2647, 2652, 2645, 2651, 2646,
    2650, 2644, 2649, 2653, 2647, 2651,
    2645, 2649, 2644, 2650, 2646, 2651
  ],
  54,
  1.7
);

const imbalanceCandles = createRealisticCandles(
  [
    2650, 2652, 2651, 2655, 2658, 2656,
    2662, 2660, 2666, 2670, 2667, 2674,
    2678, 2675, 2681, 2685, 2682, 2689
  ],
  54,
  2.0
);

const acceptanceCandles = createRealisticCandles(
  [
    2650, 2653, 2657, 2655, 2660, 2663,
    2661, 2665, 2668, 2666, 2670, 2673,
    2670, 2675, 2678, 2676, 2680, 2683
  ],
  54,
  1.45
);

const rejectionCandles = createRealisticCandles(
  [
    2660, 2663, 2667, 2670, 2673, 2676,
    2679, 2681, 2677, 2673, 2670, 2667,
    2664, 2660, 2658, 2655, 2652, 2650
  ],
  54,
  1.8
);

const failedAuctionCandles = createRealisticCandles(
  [
    2650, 2653, 2656, 2659, 2662, 2665,
    2668, 2670, 2674, 2678, 2682, 2679,
    2675, 2671, 2668, 2663, 2660, 2657
  ],
  54,
  1.9
);

const expansionCandles = createRealisticCandles(
  [
    2650, 2651, 2652, 2651, 2653, 2655,
    2659, 2662, 2667, 2671, 2677, 2681,
    2686, 2690, 2694, 2691, 2697, 2701
  ],
  54,
  2.2
);

const contractionCandles = createRealisticCandles(
  [
    2670, 2678, 2673, 2677, 2674, 2676,
    2675, 2677, 2676, 2678, 2677, 2679,
    2678, 2679, 2678, 2680, 2679, 2680
  ],
  54,
  0.8
);


// ============================================================
// 4. CHART PELAJARAN
// ============================================================

const balanceChart = candlestickChart({
  title: "Gambar 1 — Market Balance",
  description:
    "Harga bergerak bolak-balik dalam range. Candle saling tumpang tindih dan belum menunjukkan dominasi arah yang konsisten.",
  candles: balanceCandles,
  levels: [
    { price: 2654, label: "Batas atas", color: "#f59e0b" },
    { price: 2640, label: "Batas bawah", color: "#38bdf8" }
  ]
});

const imbalanceChart = candlestickChart({
  title: "Gambar 2 — Market Imbalance",
  description:
    "Dorongan bullish membawa harga bergerak lebih jauh. Tetap terlihat koreksi kecil di antara candle yang kuat.",
  candles: imbalanceCandles,
  annotations: [
    { index: 24, text: "Dorongan kuat", labelY: 70 },
    { index: 43, text: "Kelanjutan", labelY: 115 }
  ]
});

const acceptanceChart = candlestickChart({
  title: "Gambar 3 — Acceptance",
  description:
    "Harga menembus level, kemudian beberapa candle berikutnya tetap beraktivitas di atas area tersebut.",
  candles: acceptanceCandles,
  levels: [
    { price: 2660, label: "Level yang ditembus", color: "#38bdf8" }
  ],
  zones: [
    { top: 2665, bottom: 2658, label: "Area pengujian", color: "#22c55e" }
  ]
});

const rejectionChart = candlestickChart({
  title: "Gambar 4 — Rejection",
  description:
    "Harga mencoba naik ke area atas, tetapi gagal mempertahankan posisinya dan mulai bergerak turun.",
  candles: rejectionCandles,
  levels: [
    { price: 2680, label: "Area penolakan", color: "#f59e0b" }
  ],
  annotations: [
    { index: 28, text: "Gagal bertahan", labelY: 70 }
  ]
});

const failedAuctionChart = candlestickChart({
  title: "Gambar 5 — Failed Auction",
  description:
    "Harga mencoba keluar dari range, tetapi tidak mampu bertahan dan kembali ke area sebelumnya.",
  candles: failedAuctionCandles,
  levels: [
    { price: 2676, label: "Batas range", color: "#f59e0b" }
  ],
  annotations: [
    { index: 32, text: "Percobaan breakout", labelY: 70 },
    { index: 46, text: "Kembali turun", labelY: 210 }
  ]
});

const expansionChart = candlestickChart({
  title: "Gambar 6 — Range Expansion",
  description:
    "Rentang candle semakin besar. Harga bergerak lebih jauh dibandingkan fase awal yang relatif tenang.",
  candles: expansionCandles,
  annotations: [
    { index: 8, text: "Range kecil", labelY: 205 },
    { index: 42, text: "Range membesar", labelY: 65 }
  ]
});

const contractionChart = candlestickChart({
  title: "Gambar 7 — Range Contraction",
  description:
    "Rentang pergerakan mengecil. Candle menjadi lebih rapat setelah fase pergerakan yang lebih lebar.",
  candles: contractionCandles,
  annotations: [
    { index: 5, text: "Range lebar", labelY: 70 },
    { index: 44, text: "Range mengecil", labelY: 190 }
  ]
});


// ============================================================
// 5. MATERI PELAJARAN
// ============================================================

const lessonContent = `

<div class="cp-lesson">

  <div class="cp-intro">
    <h1>PRICE ACTION MASTERCLASS</h1>
    <h2>Pelajaran 1 — Price Action, Market Auction &amp; Price Behavior</h2>

    <p>
      Selamat datang di Level 12. Di level ini, kamu akan belajar
      membaca pergerakan harga dengan lebih mendalam. Kita tidak
      hanya melihat bentuk candle, tetapi juga memahami apa yang
      sedang dilakukan harga di dalam pasar.
    </p>

    <p>
      Materi ini menggunakan contoh candlestick XAUUSD dengan
      karakter pergerakan yang lebih bervariasi. Kamu akan melihat
      candle kecil, candle besar, wick, spike, pullback, dan
      konsolidasi seperti yang sering dijumpai pada chart Gold.
    </p>

    <div class="cp-note">
      <strong>Catatan penting:</strong>
      Semua harga dan chart dalam pelajaran ini adalah simulasi
      edukasi. Bukan harga XAUUSD live dan bukan sinyal BUY atau SELL.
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

  ${balanceChart}

  <p>Hal yang perlu kamu amati:</p>

  <ul>
    <li>Harga beberapa kali bergerak menuju batas atas.</li>
    <li>Harga juga beberapa kali bergerak menuju batas bawah.</li>
    <li>Belum ada pergerakan satu arah yang konsisten.</li>
    <li>Body candle cenderung saling tumpang tindih.</li>
    <li>Wick dapat muncul di kedua sisi candle.</li>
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

  <p>Ciri yang bisa kamu amati:</p>

  <ul>
    <li>Harga bergerak lebih jauh dalam satu arah.</li>
    <li>Body candle relatif besar dibandingkan candle sebelumnya.</li>
    <li>Penutupan candle cenderung berada dekat ujung pergerakan.</li>
    <li>Harga tidak terlalu lama berhenti di area yang sama.</li>
    <li>Masih mungkin terjadi pullback di antara dorongan kuat.</li>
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

  <p>Beberapa pertanyaan yang perlu kamu perhatikan:</p>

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

  <p>Hal yang perlu diperhatikan:</p>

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

  <p>Dalam pembacaan chart, kamu dapat mengamati:</p>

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

  <p>Sebuah candle bullish besar dapat memiliki arti berbeda:</p>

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

  <p>Kamu mengamati beberapa hal:</p>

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
    <li>Menganggap satu candle bullish sebagai jaminan harga akan naik.</li>
    <li>Menganggap satu candle bearish sebagai jaminan harga akan turun.</li>
    <li>Menganggap setiap wick panjang sebagai manipulasi.</li>
    <li>Menganggap setiap breakout pasti valid.</li>
    <li>Menganggap setiap rejection pasti menghasilkan reversal.</li>
    <li>Mengabaikan struktur dan lokasi harga.</li>
    <li>Memaksakan entry ketika pasar masih berada di tengah range.</li>
    <li>Menganggap volatilitas tinggi selalu berarti peluang lebih baik.</li>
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
// 6. EXPORT LEVEL 12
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
