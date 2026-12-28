
const COLORS = {
  background: "#0b0d12",
  panel: "#12151d",
  grid: "#252a35",
  text: "#d9dee8",
  muted: "#8b93a3",
  gold: "#d7ad62",
  bullish: "#16c784",
  bearish: "#ea3943",
  blue: "#4da3ff",
  purple: "#a78bfa",
  orange: "#f59e0b"
};

// ======================================================
// SIMULASI CANDLESTICK XAUUSD
// Seluruh harga dan chart di materi ini bersifat simulasi.
// Bukan harga live atau data historis broker.
// ======================================================

function createCandles(anchors, count = 56, volatility = 1) {
  // Seed dari anchors: bentuk chart selalu sama setiap dimuat
  let seed = anchors.reduce((s, v, i) => (s * 31 + Math.round(v * 100) + i) % 2147483647, 7) || 7;
  const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const gauss = () => Math.sqrt(-2 * Math.log(rnd() || 1e-9)) * Math.cos(2 * Math.PI * rnd());
  const candles = [];
  let noise = 0, heat = 1, previous = anchors[0];

  for (let i = 0; i < count; i++) {
    const pos = (i / (count - 1)) * (anchors.length - 1);
    const k = Math.floor(pos), f = pos - k;
    const base = anchors[k] + (anchors[Math.min(k + 1, anchors.length - 1)] - anchors[k]) * f;

    heat = Math.min(2, Math.max(0.5, heat * 0.8 + 0.2 + gauss() * 0.25)); // klaster volatilitas
    noise = noise * 0.55 + gauss() * 0.34 * heat * volatility;
    const pin = 0.3 + 0.7 * Math.sin(Math.PI * f); // dekat swing tetap mengikuti anchor
    const open = previous;
    const close = base + noise * pin;
    const wick = () => (0.05 + Math.pow(rnd(), 2.2) * 0.8) * heat * volatility;

    candles.push({ open, close, high: Math.max(open, close) + wick(), low: Math.min(open, close) - wick() });
    previous = close;
  }

  return candles;
}

function xauChart({
  title = "Simulasi Pergerakan XAUUSD",
  subtitle = "Chart ilustrasi • bukan harga live",
  anchors = [100, 101, 100.5, 102, 101.4, 103, 102.5, 104],
  count = 56,
  volatility = 1,
  zones = [],
  lines = [],
  markers = []
}) {
  const candles = createCandles(anchors, count, volatility);

  const width = 760;
  const height = 350;
  const left = 22;
  const right = 72;
  const top = 42;
  const bottom = 38;
  const chartWidth = width - left - right;
  const chartHeight = height - top - bottom;

  const highest = Math.max(...candles.map(c => c.high));
  const lowest = Math.min(...candles.map(c => c.low));
  const padding = (highest - lowest) * 0.12;
  const maxPrice = highest + padding;
  const minPrice = lowest - padding;

  const y = price =>
    top + ((maxPrice - price) / (maxPrice - minPrice)) * chartHeight;

  const step = chartWidth / candles.length;
  const bodyWidth = Math.max(4, step * 0.62);

  const grid = Array.from({ length: 5 }, (_, i) => {
    const gy = top + (chartHeight / 4) * i;
    const price = maxPrice - ((maxPrice - minPrice) / 4) * i;

    return `
      <line x1="${left}" y1="${gy}" x2="${width - right}" y2="${gy}"
        stroke="${COLORS.grid}" stroke-dasharray="3 5"/>
      <text x="${width - right + 9}" y="${gy + 4}"
        fill="${COLORS.muted}" font-size="10">${price.toFixed(2)}</text>
    `;
  }).join("");

  const zoneMarkup = zones.map(zone => {
    const topY = y(zone.high);
    const bottomY = y(zone.low);

    return `
      <rect x="${left}" y="${topY}" width="${chartWidth}"
        height="${Math.max(1, bottomY - topY)}"
        fill="${zone.color || COLORS.gold}" opacity="0.12"/>
      <line x1="${left}" y1="${topY}" x2="${width - right}" y2="${topY}"
        stroke="${zone.color || COLORS.gold}" stroke-dasharray="5 4"/>
      <line x1="${left}" y1="${bottomY}" x2="${width - right}" y2="${bottomY}"
        stroke="${zone.color || COLORS.gold}" stroke-dasharray="5 4"/>
      <text x="${left + 6}" y="${topY - 5}" fill="${zone.color || COLORS.gold}"
        font-size="10">${zone.label}</text>
    `;
  }).join("");

  const lineMarkup = lines.map(line => `
    <line x1="${left}" y1="${y(line.price)}"
      x2="${width - right}" y2="${y(line.price)}"
      stroke="${line.color || COLORS.blue}" stroke-width="1.3"
      stroke-dasharray="6 4"/>
    <text x="${width - right - 4}" y="${y(line.price) - 6}"
      fill="${line.color || COLORS.blue}" font-size="10"
      text-anchor="end">${line.label}</text>
  `).join("");

  const candleMarkup = candles.map((c, i) => {
    const x = left + i * step + step / 2;
    const bullish = c.close >= c.open;
    const color = bullish ? COLORS.bullish : COLORS.bearish;
    const bodyTop = y(Math.max(c.open, c.close));
    const bodyBottom = y(Math.min(c.open, c.close));
    const bodyHeight = Math.max(1.5, bodyBottom - bodyTop);

    return `
      <line x1="${x}" y1="${y(c.high)}" x2="${x}" y2="${y(c.low)}"
        stroke="${color}" stroke-width="1.3"/>
      <rect x="${x - bodyWidth / 2}" y="${bodyTop}"
        width="${bodyWidth}" height="${bodyHeight}"
        fill="${color}" rx="0.7"/>
    `;
  }).join("");

  const markerMarkup = markers.map(marker => {
    const index = Math.max(0, Math.min(candles.length - 1, marker.index));
    const candle = candles[index];
    const x = left + index * step + step / 2;
    const markerY = y(marker.price ?? candle.close);

    return `
      <circle cx="${x}" cy="${markerY}" r="4"
        fill="${marker.color || COLORS.gold}"/>
      <text x="${x + 7}" y="${markerY - 8}"
        fill="${marker.color || COLORS.gold}" font-size="10">${marker.label}</text>
    `;
  }).join("");

  const timeLabels = [0, 14, 28, 42, 55].map((index, i) => {
    const x = left + (index / 55) * chartWidth;
    return `
      <text x="${x}" y="${height - 12}" fill="${COLORS.muted}"
        font-size="10" text-anchor="middle">
        ${["08:00", "10:00", "12:00", "14:00", "16:00"][i]}
      </text>
    `;
  }).join("");

  return `
    <div style="margin:18px 0;padding:14px;background:${COLORS.background};
      border:1px solid ${COLORS.grid};border-radius:12px;">
      <div style="font-size:14px;font-weight:700;color:${COLORS.text};">
        ${title}
      </div>
      <div style="font-size:11px;color:${COLORS.muted};margin:4px 0 10px;">
        ${subtitle}
      </div>
      <svg viewBox="0 0 ${width} ${height}"
        style="width:100%;height:auto;display:block;"
        xmlns="http://www.w3.org/2000/svg">
        ${grid}
        ${zoneMarkup}
        ${lineMarkup}
        ${candleMarkup}
        ${(() => { const c = candles[candles.length - 1], py = y(c.close), col = c.close >= c.open ? (COLORS.bull || COLORS.green || "#16c784") : (COLORS.bear || COLORS.red || "#ea3943");
      return `<line x1="${left}" y1="${py}" x2="${width - right}" y2="${py}" stroke="${col}" stroke-width="0.8" stroke-dasharray="2 3"/><rect x="${width - right + 2}" y="${py - 8}" width="52" height="16" rx="3" fill="${col}"/><text x="${width - right + 7}" y="${py + 4}" fill="#fff" font-size="10" font-weight="700">${c.close.toFixed(2)}</text>`; })()}
        ${markerMarkup}
        ${timeLabels}
      </svg>
      <div style="display:flex;gap:14px;flex-wrap:wrap;
        font-size:10px;color:${COLORS.muted};margin-top:8px;">
        <span><span style="color:${COLORS.bullish}">■</span> Bullish</span>
        <span><span style="color:${COLORS.bearish}">■</span> Bearish</span>
        <span>Semua angka merupakan simulasi pembelajaran.</span>
      </div>
    </div>
  `;
}

// ======================================================
// BAGIAN 1
// MARKET CONDITION CLASSIFICATION
// ======================================================

const part1 = `
<h2>1. MARKET CONDITION CLASSIFICATION</h2>
<p><strong>Mengenali kondisi market sebelum menentukan strategi.</strong></p>

<p>Selamat datang di Level 13. Di tahap ini, kamu mulai belajar berpikir seperti seorang trader yang memiliki sistem.</p>

<p>Sebelum memikirkan entry, ada satu pertanyaan yang harus kamu jawab terlebih dahulu:</p>

<blockquote>
<strong>Market sedang berada dalam kondisi apa?</strong>
</blockquote>

<p>Banyak trader langsung membuka chart M5, melihat candle bergerak, kemudian mencari alasan untuk entry. Padahal, mereka belum memahami kondisi market yang sedang dihadapi.</p>

<p>Ini seperti mengendarai kendaraan tanpa memperhatikan kondisi jalan. Kamu mungkin bisa bergerak, tetapi belum tentu tahu kapan harus mempercepat, memperlambat, atau berhenti.</p>

<h3>1.1 Trending Market</h3>

<p>Trending adalah kondisi ketika harga menunjukkan kecenderungan bergerak ke satu arah.</p>

<ul>
<li><strong>Uptrend:</strong> harga cenderung membentuk Higher High (HH) dan Higher Low (HL).</li>
<li><strong>Downtrend:</strong> harga cenderung membentuk Lower High (LH) dan Lower Low (LL).</li>
</ul>

<p>Dalam uptrend, pembeli terlihat lebih dominan. Dalam downtrend, penjual terlihat lebih dominan. Namun, dominasi ini bukan berarti harga akan bergerak satu arah tanpa koreksi.</p>

${xauChart({
  title: "Simulasi XAUUSD — Kondisi Uptrend",
  anchors: [100, 101, 100.6, 102, 101.5, 103.2, 102.6, 104.5, 103.8, 105.5],
  zones: [{ high: 102.8, low: 102.2, label: "Area pullback", color: COLORS.gold }],
  markers: [{ index: 9, label: "HH", color: COLORS.bullish }]
})}

<p><strong>Cara membacanya:</strong></p>
<ol>
<li>Harga bergerak naik dan membentuk puncak baru.</li>
<li>Harga mengalami koreksi atau pullback.</li>
<li>Koreksi tidak langsung merusak struktur kenaikan.</li>
<li>Harga kembali bergerak naik.</li>
</ol>

<p>Ketika market sedang trending, pendekatan mengikuti arah struktur biasanya lebih masuk akal daripada terus-menerus mencari pembalikan arah.</p>

<h3>1.2 Ranging Market</h3>

<p>Ranging adalah kondisi ketika harga bergerak bolak-balik dalam batas area tertentu tanpa arah dominan yang jelas.</p>

<p>Biasanya terdapat batas atas dan batas bawah yang beberapa kali mendapatkan reaksi harga.</p>

${xauChart({
  title: "Simulasi XAUUSD — Kondisi Ranging",
  anchors: [102, 103, 101.8, 103.2, 102, 103.1, 101.9, 103.3, 102.1, 103],
  zones: [
    { high: 103.5, low: 103.0, label: "Range High", color: COLORS.bearish },
    { high: 102.0, low: 101.5, label: "Range Low", color: COLORS.bullish }
  ]
})}

<p>Dalam kondisi ini, strategi trend-following dapat menghasilkan banyak sinyal yang gagal jika kamu memaksakan entry pada setiap breakout kecil.</p>

<p>Harga yang menembus batas range juga belum tentu menghasilkan breakout yang valid. Perhatikan apakah harga mampu bertahan di luar area tersebut.</p>

<h3>1.3 High Volatility</h3>

<p>Volatility adalah ukuran seberapa besar perubahan harga dalam suatu periode.</p>

<p>Ketika volatilitas tinggi, candle bisa menjadi lebih panjang, pergerakan lebih cepat, dan jarak harga yang ditempuh dalam waktu singkat bisa lebih besar.</p>

<p>Volatilitas tinggi bukan otomatis berarti peluang lebih baik. Risiko pergerakan cepat, spread melebar, dan slippage juga bisa meningkat, terutama ketika ada berita penting.</p>

<h3>1.4 Low Volatility</h3>

<p>Low volatility adalah kondisi ketika pergerakan harga relatif kecil.</p>

<p>Candle cenderung pendek dan harga bisa bergerak lambat. Kondisi ini dapat membuat target yang terlalu jauh menjadi kurang realistis.</p>

<p>Jangan memaksakan target besar ketika ruang pergerakan harga sedang terbatas.</p>

<h3>1.5 Transition Market</h3>

<p>Transition adalah kondisi peralihan dari satu karakter market ke karakter lainnya.</p>

<p>Contohnya:</p>
<ul>
<li>Uptrend mulai kehilangan kekuatan dan berubah menjadi ranging.</li>
<li>Ranging mulai menghasilkan breakout dan berkembang menjadi trend.</li>
<li>Downtrend berhenti membuat lower low dan mulai membentuk struktur baru.</li>
</ul>

<p>Transition sering menjadi kondisi yang membingungkan karena struktur sebelumnya belum sepenuhnya hilang, tetapi karakter baru mulai muncul.</p>

<h3>1.6 Bagaimana Mengklasifikasikan Market?</h3>

<p>Gunakan urutan sederhana berikut:</p>

<ol>
<li>Lihat timeframe besar, misalnya H4 dan H1.</li>
<li>Periksa apakah struktur menunjukkan HH-HL atau LH-LL.</li>
<li>Perhatikan apakah harga bergerak dalam range.</li>
<li>Amati ukuran candle dan kecepatan pergerakan.</li>
<li>Periksa apakah market sedang berada dalam fase transisi.</li>
<li>Tentukan apakah strategi yang kamu miliki cocok dengan kondisi tersebut.</li>
</ol>

<h3>1.7 Kapan Sebaiknya Tidak Trading?</h3>

<ul>
<li>Struktur belum jelas dan harga bergerak tidak beraturan.</li>
<li>Harga berada di tengah range tanpa alasan entry yang kuat.</li>
<li>Spread sedang tidak normal.</li>
<li>Volatilitas terlalu tinggi untuk batas risiko yang kamu tetapkan.</li>
<li>Berita penting akan dirilis dan kamu belum memiliki rencana menghadapi kondisi tersebut.</li>
<li>Kamu tidak bisa menentukan titik invalidasi analisis.</li>
</ul>

<div style="padding:12px;border-left:3px solid ${COLORS.gold};background:#171923;margin:16px 0;">
<strong>TIPS CHOKY PINKY</strong>
<p>Jangan memaksakan satu strategi untuk semua kondisi market. Strategi yang bagus di trending market belum tentu bagus di ranging market. Kenali dulu kondisi jalannya sebelum menentukan cara berkendara.</p>
</div>

<blockquote>
"Trader yang baik tidak harus selalu berada di pasar. Dia tahu kapan harus bergerak dan kapan lebih baik menunggu."
<br><strong>— Choky Pinky</strong>
</blockquote>
`;

// ======================================================
// BAGIAN 2
// TRADING SESSION & MARKET BEHAVIOR
// ======================================================

const part2 = `
<h2>2. TRADING SESSION & MARKET BEHAVIOR</h2>
<p><strong>Memahami waktu perdagangan dan perubahan aktivitas pasar.</strong></p>

<p>XAUUSD diperdagangkan hampir sepanjang hari kerja melalui jaringan penyedia likuiditas dan broker. Namun, aktivitas pasar tidak selalu sama sepanjang waktu.</p>

<p>Ada periode ketika pergerakan relatif tenang, ada periode ketika aktivitas meningkat, dan ada juga waktu ketika berita ekonomi membuat harga bergerak sangat cepat.</p>

<p>Karena itu, kamu perlu memahami sesi perdagangan.</p>

<h3>2.1 Sesi Asia</h3>

<p>Sesi Asia sering memiliki aktivitas yang relatif lebih tenang dibandingkan periode London dan New York, tetapi bukan berarti harga selalu ranging.</p>

<p>Gold tetap dapat bergerak kuat pada sesi Asia karena berita, perubahan sentimen, atau faktor lain yang memengaruhi pasar.</p>

<p>Yang perlu kamu perhatikan:</p>
<ul>
<li>Apakah harga sedang membentuk range?</li>
<li>Apakah pergerakan melanjutkan arah sesi sebelumnya?</li>
<li>Apakah ada berita penting dari kawasan Asia?</li>
<li>Apakah range sesi Asia berpotensi menjadi referensi untuk sesi berikutnya?</li>
</ul>

<h3>2.2 Sesi London</h3>

<p>Sesi London sering membawa peningkatan aktivitas karena pasar Eropa mulai aktif.</p>

<p>Pada periode ini, harga dapat memperluas range sesi Asia, menguji high atau low sebelumnya, atau membentuk pergerakan baru.</p>

<p>Tetapi jangan menganggap setiap pembukaan London pasti menghasilkan breakout. Itu hanya kemungkinan, bukan aturan yang selalu terjadi.</p>

<h3>2.3 Sesi New York</h3>

<p>Sesi New York menjadi salah satu periode penting untuk XAUUSD karena aktivitas pasar Amerika Serikat dan rilis data ekonomi AS dapat memengaruhi pergerakan emas.</p>

<p>Hal yang perlu diperhatikan:</p>
<ul>
<li>Pergerakan harga sebelum sesi New York.</li>
<li>High dan low sesi sebelumnya.</li>
<li>Berita ekonomi AS yang dijadwalkan.</li>
<li>Apakah arah harga sejalan atau bertentangan dengan konteks timeframe besar.</li>
</ul>

<h3>2.4 London–New York Overlap</h3>

<p>Overlap adalah periode ketika sesi London dan New York berlangsung bersamaan.</p>

<p>Aktivitas pasar pada periode ini sering meningkat karena banyak pelaku pasar dari dua pusat keuangan besar sedang aktif.</p>

<p>Namun, aktivitas yang meningkat tidak selalu berarti peluang entry yang lebih mudah. Harga juga bisa bergerak sangat cepat dan tidak beraturan.</p>

<h3>2.5 Membaca Perilaku Harga Antar-Sesi</h3>

<p>Perhatikan simulasi berikut. Harga membentuk range pada sesi Asia, kemudian bergerak keluar dari range ketika aktivitas London meningkat.</p>

${xauChart({
  title: "Simulasi XAUUSD — Range Asia dan Ekspansi London",
  anchors: [100, 100.2, 99.9, 100.3, 100.1, 100.4, 100.2, 101, 101.8, 102.2, 102.8],
  zones: [{ high: 100.5, low: 99.8, label: "Range Asia", color: COLORS.gold }],
  markers: [{ index: 38, label: "Ekspansi", color: COLORS.bullish }]
})}

<p>Contoh cara membaca:</p>
<ol>
<li>Harga bergerak di dalam range pada periode awal.</li>
<li>High dan low range ditandai sebagai area referensi.</li>
<li>Harga mulai menembus batas atas.</li>
<li>Kamu tidak langsung entry hanya karena melihat candle menembus range.</li>
<li>Kamu menunggu apakah harga mampu bertahan dan menunjukkan kelanjutan.</li>
</ol>

<h3>2.6 Waktu Server Broker dan Jam Sesi</h3>

<p>Ini bagian yang sering membingungkan pemula.</p>

<p>Jam sesi perdagangan yang kamu lihat di kalender ekonomi, platform chart, dan broker belum tentu menggunakan zona waktu yang sama.</p>

<p>Perhatikan hal berikut:</p>
<ul>
<li>Kalender ekonomi dapat menggunakan waktu lokal atau UTC.</li>
<li>Chart broker mengikuti waktu server broker.</li>
<li>Perubahan daylight saving time dapat menggeser jam sesi yang biasa kamu gunakan.</li>
<li>Waktu pembukaan candle harian dan mingguan dapat berbeda antarbroker.</li>
</ul>

<p>Jangan menghafal jam sesi tanpa memeriksa zona waktunya.</p>

<h3>2.7 Membuat Catatan Perilaku Sesi</h3>

<p>Selama mengumpulkan data, kamu bisa mencatat:</p>
<ul>
<li>Jam ketika setup biasanya muncul.</li>
<li>Rata-rata range pada setiap sesi.</li>
<li>Apakah breakout sesi Asia sering berlanjut pada periode pengamatanmu.</li>
<li>Apakah strategi lebih konsisten pada sesi tertentu.</li>
<li>Bagaimana pengaruh berita terhadap hasil strategi.</li>
</ul>

<p>Catatan tersebut bukan untuk membuat kesimpulan berdasarkan dua atau tiga kejadian. Kamu membutuhkan sampel yang cukup sebelum menyimpulkan suatu sesi lebih cocok untuk strategimu.</p>

<div style="padding:12px;border-left:3px solid ${COLORS.gold};background:#171923;margin:16px 0;">
<strong>TIPS CHOKY PINKY</strong>
<p>Jangan memilih jam trading hanya karena orang lain bilang jam itu paling bagus. Catat hasil tradingmu sendiri. Bisa jadi waktu yang cocok untuk orang lain justru tidak cocok dengan strategi dan kebiasaanmu.</p>
</div>

<blockquote>
"Jam ramai bukan berarti wajib entry. Tunggu kesempatan yang sesuai dengan rencana."
<br><strong>— Choky Pinky</strong>
</blockquote>
`;

// ======================================================
// BAGIAN 3
// FUNDAMENTAL INTEGRATION
// ======================================================

const part3 = `
<h2>3. FUNDAMENTAL INTEGRATION</h2>
<p><strong>Menghubungkan analisis teknikal dengan informasi ekonomi.</strong></p>

<p>Di level sebelumnya kamu sudah belajar membaca struktur, liquidity, momentum, dan perilaku harga.</p>

<p>Sekarang kita akan menambahkan satu sudut pandang: fundamental.</p>

<p>Analisis fundamental membantu kamu memahami faktor ekonomi yang dapat memengaruhi nilai emas dan dolar AS. Analisis teknikal membantu kamu membaca bagaimana harga bereaksi di chart.</p>

<p>Keduanya bisa digunakan bersama, tetapi jangan menganggap berita selalu menghasilkan arah harga yang mudah ditebak.</p>

<h3>3.1 Hubungan Emas dan Dolar AS</h3>

<p>Harga XAUUSD menunjukkan harga emas dalam dolar AS per troy ounce.</p>

<p>Karena dolar menjadi mata uang kuotasi, perubahan nilai dolar dapat memengaruhi harga XAUUSD.</p>

<p>Dalam banyak kondisi, dolar AS yang menguat dapat memberi tekanan pada emas. Sebaliknya, dolar yang melemah dapat mendukung emas.</p>

<p>Namun, hubungan ini tidak selalu berjalan berlawanan arah. Emas juga dipengaruhi oleh faktor lain seperti suku bunga, risiko geopolitik, permintaan aset aman, dan kondisi pasar.</p>

<h3>3.2 DXY</h3>

<p>DXY adalah indeks yang mengukur kekuatan dolar AS terhadap sejumlah mata uang utama.</p>

<p>DXY bisa menjadi salah satu referensi untuk memahami kondisi dolar, tetapi bukan alat yang dapat menentukan arah XAUUSD secara pasti.</p>

<p>Contoh:</p>
<ul>
<li>DXY menguat, sementara XAUUSD melemah. Keduanya menunjukkan hubungan yang sejalan dengan pola umum.</li>
<li>DXY menguat, tetapi XAUUSD juga naik. Ada kemungkinan faktor lain sedang lebih dominan.</li>
</ul>

<p>Jangan memaksakan kesimpulan hanya berdasarkan satu indikator.</p>

<h3>3.3 US Treasury Yields</h3>

<p>US Treasury adalah surat utang pemerintah Amerika Serikat. Yield merupakan tingkat imbal hasil yang diperdagangkan di pasar.</p>

<p>Yield, khususnya yield riil, sering menjadi salah satu faktor penting dalam analisis emas.</p>

<p>Secara umum, kenaikan yield riil dapat meningkatkan biaya peluang memegang emas yang tidak memberikan bunga. Kondisi ini dapat menjadi tekanan bagi emas.</p>

<p>Namun, hubungan tersebut tidak selalu langsung terlihat pada setiap pergerakan harga.</p>

<h3>3.4 Kebijakan The Fed</h3>

<p>The Fed atau Federal Reserve adalah bank sentral Amerika Serikat.</p>

<p>Keputusan dan komunikasi The Fed dapat memengaruhi ekspektasi suku bunga, dolar AS, yield obligasi, dan sentimen pasar.</p>

<p>Hal yang perlu kamu perhatikan:</p>
<ul>
<li>Keputusan suku bunga.</li>
<li>Pernyataan pejabat The Fed.</li>
<li>Proyeksi kebijakan moneter.</li>
<li>Ekspektasi pasar terhadap keputusan berikutnya.</li>
</ul>

<p>Perhatikan bahwa pasar sering bergerak berdasarkan perbedaan antara hasil aktual dan ekspektasi, bukan hanya berdasarkan apakah suatu keputusan terlihat baik atau buruk.</p>

<h3>3.5 Inflasi: CPI dan PCE</h3>

<p>CPI adalah Consumer Price Index, yaitu ukuran perubahan harga barang dan jasa yang dibeli konsumen.</p>

<p>PCE adalah Personal Consumption Expenditures Price Index, salah satu ukuran inflasi yang diperhatikan The Fed.</p>

<p>Data inflasi dapat mengubah ekspektasi kebijakan suku bunga.</p>

<p>Misalnya, inflasi yang lebih tinggi dari perkiraan dapat membuat pasar menilai suku bunga mungkin bertahan lebih tinggi lebih lama. Hal tersebut berpotensi memengaruhi dolar, yield, dan emas.</p>

<p>Tetapi reaksi aktual tetap bergantung pada keseluruhan konteks ekonomi dan ekspektasi pasar.</p>

<h3>3.6 NFP dan Data Ketenagakerjaan</h3>

<p>NFP atau Nonfarm Payrolls merupakan data perubahan jumlah tenaga kerja nonpertanian di Amerika Serikat.</p>

<p>Data ketenagakerjaan dapat memengaruhi pandangan pasar terhadap kekuatan ekonomi dan kebijakan The Fed.</p>

<p>Jangan hanya melihat angka utama. Perhatikan juga:</p>
<ul>
<li>Perbandingan dengan perkiraan pasar.</li>
<li>Revisi data bulan sebelumnya.</li>
<li>Tingkat pengangguran.</li>
<li>Pertumbuhan upah.</li>
</ul>

<h3>3.7 FOMC</h3>

<p>FOMC adalah komite di dalam Federal Reserve yang menetapkan kebijakan moneter.</p>

<p>Pengumuman FOMC dan konferensi pers dapat meningkatkan volatilitas pasar.</p>

<p>Ketika agenda besar seperti ini akan berlangsung, kamu perlu menentukan apakah akan tetap trading, mengurangi risiko, atau memilih tidak trading.</p>

<h3>3.8 Cara Menggabungkan Fundamental dan Teknikal</h3>

<p>Gunakan urutan berikut:</p>

<ol>
<li><strong>Periksa kalender ekonomi.</strong> Ketahui apakah ada rilis data penting.</li>
<li><strong>Pahami konteks fundamental.</strong> Perhatikan dolar, yield, dan ekspektasi kebijakan moneter.</li>
<li><strong>Buka timeframe besar.</strong> Lihat struktur dan area penting XAUUSD.</li>
<li><strong>Tentukan skenario.</strong> Apa yang mungkin terjadi jika harga naik atau turun?</li>
<li><strong>Tunggu reaksi harga.</strong> Jangan entry hanya karena kamu membaca berita.</li>
<li><strong>Periksa risiko.</strong> Pastikan spread, volatilitas, dan potensi slippage masih sesuai batasmu.</li>
</ol>

<h3>3.9 Contoh Skenario Berita</h3>

<p>Misalnya, data inflasi AS keluar lebih tinggi daripada perkiraan.</p>

<p>Beberapa kemungkinan yang dapat terjadi:</p>
<ul>
<li>Dolar menguat dan emas melemah.</li>
<li>Harga emas sempat turun, lalu berbalik karena pasar sudah lebih dulu memperhitungkan hasil tersebut.</li>
<li>Emas tetap menguat karena faktor lain lebih dominan.</li>
<li>Harga bergerak naik-turun tajam sebelum arah berikutnya terlihat.</li>
</ul>

<p>Artinya, kamu tidak boleh menganggap satu hasil berita sebagai perintah BUY atau SELL.</p>

<div style="padding:12px;border-left:3px solid ${COLORS.gold};background:#171923;margin:16px 0;">
<strong>TIPS CHOKY PINKY</strong>
<p>Berita memberi konteks, chart memperlihatkan reaksi. Jangan entry hanya karena kamu merasa sudah tahu hasil berita. Tunggu market menunjukkan responsnya.</p>
</div>

<blockquote>
"Jangan merasa lebih pintar dari market hanya karena sudah membaca berita. Tunggu bukti dari pergerakan harga."
<br><strong>— Choky Pinky</strong>
</blockquote>
`;

// ======================================================
// BAGIAN 4
// ADVANCED RISK & POSITION MANAGEMENT
// ======================================================

const part4 = `
<h2>4. ADVANCED RISK & POSITION MANAGEMENT</h2>
<p><strong>Menjaga modal agar sistem memiliki kesempatan untuk berkembang.</strong></p>

<p>Strategi yang bagus tidak akan banyak membantu jika pengelolaan risikonya buruk.</p>

<p>Di tahap ini kamu harus memahami bahwa tugas trader bukan hanya mencari keuntungan. Kamu juga harus membatasi kerugian ketika analisis ternyata salah.</p>

<h3>4.1 Risk Per Trade</h3>

<p>Risk per trade adalah jumlah uang yang siap kamu risikokan pada satu transaksi apabila stop loss tersentuh.</p>

<p>Misalnya:</p>
<ul>
<li>Modal akun: $1.000.</li>
<li>Risiko yang ditetapkan: 0,5%.</li>
<li>Risiko uang: $5.</li>
</ul>

<p>Artinya, jika stop loss tersentuh sesuai perhitungan, kerugian yang direncanakan adalah sekitar $5 sebelum memperhitungkan biaya transaksi dan kemungkinan slippage.</p>

<p>Risiko 0,5% di sini hanya contoh perhitungan, bukan angka wajib untuk semua trader.</p>

<h3>4.2 Menghitung Risiko Berdasarkan Modal</h3>

<p>Rumus dasar:</p>

<div style="padding:14px;background:#171923;border-radius:10px;margin:12px 0;">
<strong>Nilai Risiko = Modal × Persentase Risiko</strong>
</div>

<p>Contoh modal $2.000 dengan risiko 1%:</p>

<p>$2.000 × 1% = $20.</p>

<p>Jadi, batas risiko yang direncanakan adalah $20 untuk satu transaksi.</p>

<h3>4.3 Position Sizing</h3>

<p>Position sizing adalah proses menentukan ukuran posisi atau lot berdasarkan jarak stop loss dan jumlah uang yang siap dirisikokan.</p>

<p>Jangan menentukan lot hanya berdasarkan keinginan mendapatkan profit besar.</p>

<p>Urutan yang benar:</p>
<ol>
<li>Tentukan titik invalidasi analisis.</li>
<li>Tentukan posisi stop loss.</li>
<li>Hitung jarak entry ke stop loss.</li>
<li>Tentukan jumlah uang yang siap dirisikokan.</li>
<li>Hitung ukuran lot berdasarkan spesifikasi kontrak broker.</li>
</ol>

<p>Rumus konsepnya:</p>

<div style="padding:14px;background:#171923;border-radius:10px;margin:12px 0;">
<strong>Ukuran Posisi = Nilai Risiko ÷ Risiko per Unit Posisi</strong>
</div>

<p>Untuk XAUUSD, nilai risiko per unit posisi bergantung pada jarak harga, ukuran kontrak, ukuran lot, nilai tick, dan mata uang akun.</p>

<p>Setiap broker dapat memiliki spesifikasi kontrak yang berbeda. Karena itu, jangan menyalin perhitungan lot dari orang lain tanpa memeriksa contract specification dan kalkulator trading broker yang kamu gunakan.</p>

<h3>4.4 Drawdown</h3>

<p>Drawdown adalah penurunan nilai akun dari titik tertinggi sebelumnya ke titik yang lebih rendah.</p>

<p>Contoh:</p>
<ul>
<li>Saldo atau equity mencapai $1.000.</li>
<li>Kemudian turun menjadi $900.</li>
<li>Drawdown dari puncak tersebut adalah 10%.</li>
</ul>

<p>Rumus persentase drawdown:</p>

<div style="padding:14px;background:#171923;border-radius:10px;margin:12px 0;">
<strong>Drawdown = (Puncak Ekuitas − Ekuitas Saat Ini) ÷ Puncak Ekuitas × 100%</strong>
</div>

<p>Semakin besar drawdown, semakin besar persentase keuntungan yang dibutuhkan untuk kembali ke modal awal.</p>

<table style="width:100%;border-collapse:collapse;margin:12px 0;font-size:13px;">
<thead>
<tr style="background:#202431;">
<th style="padding:9px;border:1px solid #303747;">Drawdown</th>
<th style="padding:9px;border:1px solid #303747;">Profit untuk Pulih</th>
</tr>
</thead>
<tbody>
<tr><td style="padding:9px;border:1px solid #303747;">5%</td><td style="padding:9px;border:1px solid #303747;">5,26%</td></tr>
<tr><td style="padding:9px;border:1px solid #303747;">10%</td><td style="padding:9px;border:1px solid #303747;">11,11%</td></tr>
<tr><td style="padding:9px;border:1px solid #303747;">20%</td><td style="padding:9px;border:1px solid #303747;">25%</td></tr>
<tr><td style="padding:9px;border:1px solid #303747;">30%</td><td style="padding:9px;border:1px solid #303747;">42,86%</td></tr>
<tr><td style="padding:9px;border:1px solid #303747;">50%</td><td style="padding:9px;border:1px solid #303747;">100%</td></tr>
</tbody>
</table>

<p>Perhatikan: kerugian 50% membutuhkan keuntungan 100% hanya untuk kembali ke titik awal.</p>

<h3>4.5 Losing Streak</h3>

<p>Losing streak adalah rangkaian transaksi yang berakhir rugi secara berurutan.</p>

<p>Strategi yang memiliki keunggulan statistik tetap dapat mengalami beberapa kerugian berturut-turut.</p>

<p>Karena itu, kamu harus menentukan batas risiko sebelum mengalami losing streak.</p>

<p>Jangan menaikkan lot untuk membalas kerugian. Tindakan tersebut justru bisa memperbesar drawdown.</p>

<h3>4.6 Daily Loss Limit</h3>

<p>Daily loss limit adalah batas kerugian harian yang ditetapkan sebelum trading.</p>

<p>Contohnya, kamu menetapkan bahwa ketika kerugian harian mencapai batas tertentu, aktivitas trading dihentikan sampai sesi atau hari berikutnya sesuai rencana.</p>

<p>Tujuannya bukan membuat semua hari berakhir profit. Tujuannya membatasi keputusan emosional ketika kondisi sedang tidak baik.</p>

<h3>4.7 Correlated Risk</h3>

<p>Correlation adalah hubungan pergerakan antara dua instrumen atau lebih.</p>

<p>Misalnya, kamu membuka beberapa posisi yang semuanya memiliki eksposur terhadap penguatan dolar AS. Walaupun nama instrumennya berbeda, risikonya bisa saling berkaitan.</p>

<p>Jangan menganggap lima posisi berbeda selalu berarti lima risiko yang terpisah.</p>

<h3>4.8 Risk of Ruin</h3>

<p>Risk of ruin adalah risiko akun mengalami kerugian sangat besar hingga sulit atau tidak mungkin melanjutkan aktivitas trading dengan modal yang tersedia.</p>

<p>Risiko ini dipengaruhi oleh banyak hal, termasuk:</p>
<ul>
<li>Besarnya risiko setiap transaksi.</li>
<li>Win rate dan average win/loss.</li>
<li>Jumlah transaksi.</li>
<li>Drawdown.</li>
<li>Ketergantungan antartransaksi.</li>
<li>Biaya trading dan kondisi eksekusi.</li>
</ul>

<p>Semakin besar risiko yang digunakan, semakin besar dampak rangkaian kerugian terhadap akun.</p>

<h3>4.9 Contoh Perbandingan Risiko</h3>

<p>Misalnya modal awal $1.000 dan kamu mengalami lima kerugian berurutan. Berikut simulasi jika setiap risiko dihitung dari saldo terbaru:</p>

<table style="width:100%;border-collapse:collapse;margin:12px 0;font-size:13px;">
<thead>
<tr style="background:#202431;">
<th style="padding:9px;border:1px solid #303747;">Risiko</th>
<th style="padding:9px;border:1px solid #303747;">Saldo Setelah 5 Loss</th>
</tr>
</thead>
<tbody>
<tr><td style="padding:9px;border:1px solid #303747;">0,5%</td><td style="padding:9px;border:1px solid #303747;">$975,25</td></tr>
<tr><td style="padding:9px;border:1px solid #303747;">1%</td><td style="padding:9px;border:1px solid #303747;">$950,99</td></tr>
<tr><td style="padding:9px;border:1px solid #303747;">2%</td><td style="padding:9px;border:1px solid #303747;">$903,92</td></tr>
<tr><td style="padding:9px;border:1px solid #303747;">5%</td><td style="padding:9px;border:1px solid #303747;">$773,78</td></tr>
</tbody>
</table>

<p>Ini hanya simulasi matematis. Hasil nyata dapat berbeda karena biaya, slippage, perubahan ukuran posisi, dan cara perhitungan risiko.</p>

<div style="padding:12px;border-left:3px solid ${COLORS.gold};background:#171923;margin:16px 0;">
<strong>TIPS CHOKY PINKY</strong>
<p>Jangan sibuk menghitung berapa banyak yang bisa kamu hasilkan sebelum tahu berapa banyak yang bisa kamu kehilangan. Modal adalah alat kerja trader. Jaga alat kerjamu.</p>
</div>

<blockquote>
"Stop loss bukan musuh trader. Yang berbahaya adalah masuk pasar tanpa tahu batas kerugian."
<br><strong>— Choky Pinky</strong>
</blockquote>
`;

// ======================================================
// BAGIAN 5
// STRATEGY DEVELOPMENT & BACKTESTING
// ======================================================

const part5 = `
<h2>5. STRATEGY DEVELOPMENT & BACKTESTING</h2>
<p><strong>Mengubah ide trading menjadi aturan yang bisa diuji.</strong></p>

<p>Di level sebelumnya kamu sudah mengenal banyak konsep: market structure, liquidity, supply and demand, momentum, serta multi-timeframe analysis.</p>

<p>Sekarang masalahnya bukan lagi seberapa banyak istilah yang kamu hafal.</p>

<p>Masalahnya adalah: apakah semua pemahaman tersebut sudah berubah menjadi strategi yang jelas dan bisa diuji?</p>

<h3>5.1 Apa Itu Trading Strategy?</h3>

<p>Trading strategy adalah sekumpulan aturan yang menentukan bagaimana kamu mengambil keputusan trading.</p>

<p>Strategi yang baik setidaknya menjelaskan:</p>
<ul>
<li>Kondisi market yang boleh diperdagangkan.</li>
<li>Timeframe yang digunakan.</li>
<li>Area yang menjadi perhatian.</li>
<li>Syarat konfirmasi entry.</li>
<li>Posisi stop loss.</li>
<li>Aturan take profit atau exit.</li>
<li>Kondisi yang membuat setup dibatalkan.</li>
<li>Batas risiko.</li>
</ul>

<p>Kalau semua keputusan masih bergantung pada perasaan, berarti sistemmu belum memiliki aturan yang cukup jelas.</p>

<h3>5.2 Menentukan Trading Hypothesis</h3>

<p>Hypothesis adalah dugaan yang akan kamu uji menggunakan data.</p>

<p>Contoh hipotesis:</p>

<blockquote>
"Ketika XAUUSD berada dalam uptrend H1, harga melakukan pullback ke area struktur H1, kemudian M15 menunjukkan konfirmasi kelanjutan, setup BUY memiliki hasil yang layak untuk diuji."
</blockquote>

<p>Perhatikan bahwa kalimat tersebut belum membuktikan strategi itu menguntungkan. Itu baru dugaan yang perlu diuji.</p>

<h3>5.3 Membuat Aturan Entry</h3>

<p>Aturan entry harus bisa dipahami dengan cara yang sama setiap kali kamu menguji chart.</p>

<p>Contoh aturan strategi simulasi:</p>

<ol>
<li>H1 menunjukkan struktur bullish.</li>
<li>Harga melakukan pullback menuju area yang sudah ditandai.</li>
<li>M15 menunjukkan reaksi bullish yang sesuai dengan definisi konfirmasi strategi.</li>
<li>Entry dilakukan setelah syarat konfirmasi terpenuhi.</li>
<li>Stop loss ditempatkan pada titik invalidasi yang sudah ditentukan.</li>
<li>Jika harga tidak memenuhi syarat, tidak ada transaksi.</li>
</ol>

<p>Jangan mengganti aturan di tengah pengujian hanya karena hasil satu transaksi tidak sesuai harapan.</p>

<h3>5.4 Contoh Visual Setup</h3>

${xauChart({
  title: "Simulasi XAUUSD — Pullback dan Konfirmasi",
  anchors: [100, 101, 102, 101.6, 102.8, 102.2, 103.5, 102.8, 104, 103.4, 105],
  zones: [{ high: 103.1, low: 102.6, label: "Area pullback", color: COLORS.gold }],
  lines: [{ price: 102.2, label: "Contoh invalidasi", color: COLORS.bearish }],
  markers: [{ index: 43, label: "Konfirmasi", color: COLORS.bullish }]
})}

<p>Chart tersebut hanya ilustrasi. Dalam pengujian sebenarnya, definisi pullback, konfirmasi, dan invalidasi harus dibuat lebih spesifik agar tidak berubah-ubah menurut keinginan trader.</p>

<h3>5.5 Apa Itu Backtesting?</h3>

<p>Backtesting adalah proses menguji aturan strategi pada data harga masa lalu.</p>

<p>Tujuannya untuk mengetahui bagaimana aturan tersebut akan bekerja pada berbagai kondisi market yang sudah terjadi.</p>

<p>Backtesting bukan alat untuk memastikan hasil masa depan. Kondisi market, biaya transaksi, dan kualitas eksekusi bisa berubah.</p>

<h3>5.6 Cara Melakukan Backtesting</h3>

<ol>
<li>Tentukan satu strategi yang ingin diuji.</li>
<li>Tulis semua aturan entry dan exit.</li>
<li>Tentukan instrumen, timeframe, dan periode data.</li>
<li>Gunakan data yang cukup dan mencakup kondisi market berbeda.</li>
<li>Amati chart secara berurutan tanpa melihat masa depan.</li>
<li>Catat setiap setup yang memenuhi aturan.</li>
<li>Catat hasil berdasarkan R-multiple atau satuan risiko.</li>
<li>Hitung statistik setelah pengujian selesai.</li>
<li>Evaluasi kelemahan dan konsistensi aturan.</li>
</ol>

<h3>5.7 Hindari Look-Ahead Bias</h3>

<p>Look-ahead bias terjadi ketika kamu tanpa sadar menggunakan informasi yang pada saat itu belum tersedia.</p>

<p>Contohnya, kamu melihat seluruh chart terlebih dahulu, mengetahui bahwa harga akhirnya naik, lalu memilih area yang terlihat paling bagus untuk entry.</p>

<p>Itu bukan pengujian yang adil karena kamu sudah mengetahui hasil akhirnya.</p>

<p>Untuk menghindarinya, gunakan bar replay atau metode pengujian yang menampilkan data secara berurutan.</p>

<h3>5.8 Hindari Overfitting</h3>

<p>Overfitting terjadi ketika aturan strategi terlalu disesuaikan dengan data masa lalu sampai terlihat sangat bagus, tetapi tidak mampu bekerja dengan baik pada data baru.</p>

<p>Contohnya, kamu mengubah indikator, parameter, jam trading, dan aturan entry berkali-kali sampai menemukan kombinasi yang menghasilkan profit besar pada satu periode.</p>

<p>Masalahnya, hasil tersebut mungkin hanya cocok dengan data yang sudah kamu lihat.</p>

<h3>5.9 In-Sample dan Out-of-Sample</h3>

<p>In-sample adalah data yang digunakan untuk mengembangkan atau menyesuaikan strategi.</p>

<p>Out-of-sample adalah data terpisah yang digunakan untuk menguji apakah strategi masih bekerja pada data yang belum digunakan dalam pengembangan.</p>

<p>Pemisahan data membantu mengurangi risiko strategi hanya menghafal pola masa lalu.</p>

<h3>5.10 Forward Testing</h3>

<p>Forward testing adalah pengujian strategi pada pergerakan market yang berjalan setelah aturan strategi ditetapkan.</p>

<p>Kamu bisa melakukannya melalui akun demo atau simulasi dengan kondisi yang mendekati eksekusi sebenarnya.</p>

<p>Tujuannya melihat apakah aturan dapat diterapkan secara konsisten ketika harga bergerak secara real-time.</p>

<h3>5.11 Biaya Trading Harus Diperhitungkan</h3>

<p>Hasil backtest yang tidak memperhitungkan biaya transaksi bisa terlihat lebih bagus daripada kondisi nyata.</p>

<p>Masukkan komponen yang relevan, seperti:</p>
<ul>
<li>Spread.</li>
<li>Komisi.</li>
<li>Swap atau biaya menginap jika berlaku.</li>
<li>Slippage.</li>
<li>Perbedaan spesifikasi kontrak.</li>
</ul>

<p>Untuk XAUUSD, data dan spesifikasi dari broker yang digunakan perlu diperiksa. Jangan menganggap seluruh broker memiliki kondisi eksekusi yang sama.</p>

<div style="padding:12px;border-left:3px solid ${COLORS.gold};background:#171923;margin:16px 0;">
<strong>TIPS CHOKY PINKY</strong>
<p>Jangan membuat strategi hanya karena terlihat bagus di chart. Buat aturan, uji, catat, lalu evaluasi. Strategi yang terlihat meyakinkan belum tentu memiliki keunggulan statistik.</p>
</div>

<blockquote>
"Jangan jatuh cinta pada strategi buatan sendiri. Kalau data menunjukkan kelemahan, berani mengakuinya dan perbaiki."
<br><strong>— Choky Pinky</strong>
</blockquote>
`;

// ======================================================
// BAGIAN 6
// TRADING STATISTICS & PERFORMANCE ANALYSIS
// ======================================================

const part6 = `
<h2>6. TRADING STATISTICS & PERFORMANCE ANALYSIS</h2>
<p><strong>Belajar menilai strategi menggunakan angka, bukan perasaan.</strong></p>

<p>Setelah melakukan backtesting atau forward testing, kamu akan memiliki kumpulan hasil transaksi.</p>

<p>Pertanyaannya, bagaimana mengetahui apakah strategi tersebut memiliki hasil yang layak?</p>

<p>Jangan hanya melihat berapa kali profit dan berapa kali loss. Ada beberapa ukuran statistik yang perlu kamu pahami.</p>

<h3>6.1 Win Rate</h3>

<p>Win rate adalah persentase transaksi yang berakhir profit dari seluruh transaksi yang dihitung.</p>

<div style="padding:14px;background:#171923;border-radius:10px;margin:12px 0;">
<strong>Win Rate = Jumlah Transaksi Profit ÷ Total Transaksi × 100%</strong>
</div>

<p>Contoh:</p>
<ul>
<li>Total transaksi: 100.</li>
<li>Transaksi profit: 55.</li>
<li>Transaksi loss: 45.</li>
</ul>

<p>Win rate = 55%.</p>

<p>Namun, win rate tinggi tidak otomatis berarti strategi menguntungkan.</p>

<h3>6.2 Risk-to-Reward Ratio</h3>

<p>Risk-to-reward membandingkan potensi keuntungan dengan risiko yang direncanakan.</p>

<p>Contoh:</p>
<ul>
<li>Risiko: $10.</li>
<li>Target keuntungan: $20.</li>
<li>Risk-to-reward: 1:2.</li>
</ul>

<p>Artinya, potensi keuntungan yang direncanakan dua kali nilai risiko.</p>

<p>Perlu diingat, target 1:2 bukan berarti transaksi pasti menghasilkan keuntungan dua kali lipat. Harga bisa berbalik sebelum mencapai target.</p>

<h3>6.3 Expectancy</h3>

<p>Expectancy adalah rata-rata hasil yang diharapkan per transaksi berdasarkan statistik strategi.</p>

<p>Dalam bentuk sederhana, rumusnya:</p>

<div style="padding:14px;background:#171923;border-radius:10px;margin:12px 0;">
<strong>Expectancy = (Win Rate × Average Win) − (Loss Rate × Average Loss)</strong>
</div>

<p>Contoh:</p>
<ul>
<li>Win rate: 50%.</li>
<li>Average win: 2R.</li>
<li>Loss rate: 50%.</li>
<li>Average loss: 1R.</li>
</ul>

<p>Expectancy = (0,50 × 2R) − (0,50 × 1R) = +0,5R per transaksi.</p>

<p>Artinya, berdasarkan data dan asumsi tersebut, rata-rata hasilnya adalah positif 0,5R per transaksi sebelum memperhitungkan biaya jika belum dimasukkan ke perhitungan.</p>

<h3>6.4 Contoh Perbedaan Win Rate</h3>

<table style="width:100%;border-collapse:collapse;margin:12px 0;font-size:12px;">
<thead>
<tr style="background:#202431;">
<th style="padding:8px;border:1px solid #303747;">Strategi</th>
<th style="padding:8px;border:1px solid #303747;">Win Rate</th>
<th style="padding:8px;border:1px solid #303747;">Avg Win</th>
<th style="padding:8px;border:1px solid #303747;">Avg Loss</th>
<th style="padding:8px;border:1px solid #303747;">Expectancy</th>
</tr>
</thead>
<tbody>
<tr>
<td style="padding:8px;border:1px solid #303747;">A</td>
<td style="padding:8px;border:1px solid #303747;">70%</td>
<td style="padding:8px;border:1px solid #303747;">0,5R</td>
<td style="padding:8px;border:1px solid #303747;">1R</td>
<td style="padding:8px;border:1px solid #303747;">+0,05R</td>
</tr>
<tr>
<td style="padding:8px;border:1px solid #303747;">B</td>
<td style="padding:8px;border:1px solid #303747;">45%</td>
<td style="padding:8px;border:1px solid #303747;">2R</td>
<td style="padding:8px;border:1px solid #303747;">1R</td>
<td style="padding:8px;border:1px solid #303747;">+0,35R</td>
</tr>
</tbody>
</table>

<p>Strategi A memiliki win rate lebih tinggi, tetapi expectancy-nya lebih kecil dibandingkan strategi B.</p>

<p>Inilah alasan mengapa kamu tidak boleh menilai strategi hanya dari persentase kemenangan.</p>

<h3>6.5 Profit Factor</h3>

<p>Profit factor membandingkan total keuntungan kotor dengan total kerugian kotor.</p>

<div style="padding:14px;background:#171923;border-radius:10px;margin:12px 0;">
<strong>Profit Factor = Gross Profit ÷ Gross Loss</strong>
</div>

<p>Contoh:</p>
<ul>
<li>Total gross profit: $600.</li>
<li>Total gross loss: $400.</li>
<li>Profit factor: 1,5.</li>
</ul>

<p>Artinya, dalam kumpulan data tersebut, setiap $1 kerugian kotor diimbangi oleh $1,50 keuntungan kotor.</p>

<p>Profit factor di atas 1 menunjukkan total keuntungan kotor lebih besar daripada total kerugian kotor pada data yang dihitung. Namun, biaya transaksi dan kualitas sampel tetap perlu diperhatikan.</p>

<h3>6.6 Average Win dan Average Loss</h3>

<p>Average win adalah rata-rata nilai transaksi profit.</p>

<p>Average loss adalah rata-rata nilai transaksi loss.</p>

<p>Kedua angka ini membantu kamu memahami karakter strategi.</p>

<p>Strategi bisa memiliki win rate tinggi, tetapi average loss yang terlalu besar dapat menghapus banyak keuntungan kecil.</p>

<h3>6.7 Maximum Drawdown</h3>

<p>Maximum drawdown adalah penurunan terbesar dari puncak ekuitas ke titik terendah berikutnya selama periode pengamatan.</p>

<p>Angka ini membantu kamu memahami seberapa besar tekanan penurunan modal yang pernah dialami strategi dalam sampel tersebut.</p>

<p>Maximum drawdown masa lalu bukan batas maksimal kerugian di masa depan. Kondisi yang lebih buruk tetap mungkin terjadi.</p>

<h3>6.8 Sample Size</h3>

<p>Sample size adalah jumlah data atau transaksi yang digunakan untuk menilai strategi.</p>

<p>Jika strategi baru diuji pada lima transaksi, hasilnya belum cukup untuk menyimpulkan bahwa strategi tersebut konsisten.</p>

<p>Semakin banyak sampel yang relevan, semakin baik dasar evaluasinya. Namun, jumlah transaksi saja tidak cukup. Data juga harus mencakup kondisi market yang beragam dan diuji dengan metode yang benar.</p>

<h3>6.9 Losing Streak dalam Statistik</h3>

<p>Strategi yang memiliki expectancy positif tetap bisa mengalami losing streak.</p>

<p>Misalnya, sebuah strategi memiliki win rate 50%. Itu tidak berarti setiap dua transaksi pasti menghasilkan satu profit dan satu loss.</p>

<p>Hasil transaksi datang dalam urutan yang tidak bisa kamu atur.</p>

<p>Karena itu, kamu harus menyiapkan risiko yang mampu ditanggung ketika hasil buruk muncul secara berurutan.</p>

<h3>6.10 Evaluasi Berdasarkan R-Multiple</h3>

<p>R adalah satuan risiko yang kamu tetapkan pada transaksi.</p>

<p>Jika risiko awal $10:</p>
<ul>
<li>Profit $20 = +2R.</li>
<li>Loss $10 = -1R.</li>
<li>Profit $5 = +0,5R.</li>
<li>Loss $5 = -0,5R.</li>
</ul>

<p>Menggunakan R-multiple memudahkan kamu membandingkan hasil strategi meskipun nilai modal atau ukuran lot berbeda.</p>

<h3>6.11 Jangan Mengubah Strategi karena Beberapa Loss</h3>

<p>Ketika mengalami kerugian berurutan, jangan langsung menyimpulkan strategi sudah rusak.</p>

<p>Periksa terlebih dahulu:</p>
<ol>
<li>Apakah kamu mengikuti semua aturan?</li>
<li>Apakah kondisi market masih sesuai dengan strategi?</li>
<li>Apakah kerugian masih berada dalam rentang yang pernah terlihat pada pengujian?</li>
<li>Apakah ada perubahan biaya atau kondisi eksekusi?</li>
<li>Apakah ada bukti yang cukup bahwa keunggulan strategi telah berubah?</li>
</ol>

<div style="padding:12px;border-left:3px solid ${COLORS.gold};background:#171923;margin:16px 0;">
<strong>TIPS CHOKY PINKY</strong>
<p>Jangan menilai kemampuan strategi dari satu atau dua transaksi. Catat hasilnya, kumpulkan data, dan biarkan angka membantu kamu melihat gambaran yang lebih besar.</p>
</div>

<blockquote>
"Trading bukan tentang siapa yang paling sering benar. Yang penting adalah bagaimana hasil keseluruhan dari keputusan yang kamu ambil."
<br><strong>— Choky Pinky</strong>
</blockquote>
`;

// ======================================================
// BAGIAN 7
// EXECUTION PSYCHOLOGY & DECISION MAKING
// ======================================================

const part7 = `
<h2>7. EXECUTION PSYCHOLOGY & DECISION MAKING</h2>
<p><strong>Mengendalikan keputusan agar tidak keluar dari sistem.</strong></p>

<p>Kamu bisa memiliki strategi yang jelas, hasil backtest yang baik, dan perhitungan risiko yang benar.</p>

<p>Namun, semua itu bisa berantakan jika kamu tidak mampu menjalankan aturan ketika sedang menghadapi market.</p>

<p>Di sinilah psikologi trading berperan.</p>

<h3>7.1 FOMO</h3>

<p>FOMO adalah Fear of Missing Out, yaitu rasa takut ketinggalan peluang.</p>

<p>Contohnya:</p>
<ul>
<li>Harga bergerak naik dengan cepat.</li>
<li>Kamu merasa harus segera BUY.</li>
<li>Kamu masuk tanpa menunggu setup.</li>
<li>Harga justru melakukan koreksi.</li>
</ul>

<p>Masalahnya bukan karena harga bergerak tanpa kamu. Masalahnya karena kamu masuk tanpa alasan yang sesuai dengan sistem.</p>

<h3>7.2 Revenge Trading</h3>

<p>Revenge trading adalah tindakan membuka transaksi untuk membalas kerugian sebelumnya.</p>

<p>Contohnya, kamu mengalami loss lalu langsung membuka posisi baru dengan lot lebih besar karena ingin mengembalikan uang yang hilang.</p>

<p>Keputusan tersebut biasanya tidak didasarkan pada setup, tetapi pada emosi.</p>

<h3>7.3 Overtrading</h3>

<p>Overtrading adalah aktivitas trading berlebihan yang tidak sesuai dengan aturan atau kualitas peluang yang dibutuhkan strategi.</p>

<p>Bukan jumlah transaksi semata yang menentukan overtrading. Yang perlu dilihat adalah apakah transaksi tersebut memiliki alasan dan memenuhi aturan sistem.</p>

<p>Jika kamu terus masuk pasar hanya karena ingin mendapatkan profit setiap hari, kamu berisiko memaksakan peluang yang sebenarnya tidak ada.</p>

<h3>7.4 Hesitation</h3>

<p>Hesitation adalah keraguan ketika harus mengambil keputusan.</p>

<p>Contohnya, semua syarat entry sudah terpenuhi, tetapi kamu takut masuk karena masih teringat kerugian sebelumnya.</p>

<p>Jika keraguan muncul karena aturan strategi belum jelas, perbaiki sistemnya.</p>

<p>Jika aturan sudah jelas dan strategi sudah diuji, kamu perlu belajar menjalankan keputusan sesuai rencana, tanpa mengabaikan kondisi risiko.</p>

<h3>7.5 Overconfidence</h3>

<p>Overconfidence adalah rasa percaya diri yang berlebihan.</p>

<p>Biasanya muncul setelah beberapa kali profit.</p>

<p>Contohnya:</p>
<ul>
<li>Mulai menaikkan lot tanpa perhitungan.</li>
<li>Mengabaikan stop loss.</li>
<li>Merasa setiap analisis pasti benar.</li>
<li>Melanggar batas risiko karena merasa market mudah dibaca.</li>
</ul>

<p>Beberapa transaksi profit tidak membuktikan bahwa kamu sudah menguasai market.</p>

<h3>7.6 Confirmation Bias</h3>

<p>Confirmation bias adalah kecenderungan mencari informasi yang mendukung keyakinan sendiri dan mengabaikan informasi yang bertentangan.</p>

<p>Contohnya, kamu sudah yakin XAUUSD akan naik. Kemudian kamu hanya mencari alasan BUY, meskipun struktur mulai menunjukkan kelemahan.</p>

<p>Untuk menghindarinya, biasakan membuat dua skenario:</p>
<ul>
<li>Apa yang membuat skenario bullish tetap valid?</li>
<li>Apa yang membuat skenario bullish batal?</li>
</ul>

<p>Dengan begitu, kamu tidak hanya mencari pembenaran terhadap satu arah.</p>

<h3>7.7 Process-Oriented Thinking</h3>

<p>Process-oriented thinking adalah cara berpikir yang berfokus pada kualitas proses, bukan hanya hasil satu transaksi.</p>

<p>Contoh:</p>
<ul>
<li>Entry sesuai aturan lalu terkena SL: proses bisa tetap benar.</li>
<li>Entry tanpa aturan lalu profit: proses tetap salah.</li>
</ul>

<p>Jangan menilai kualitas keputusan hanya dari hasil akhirnya.</p>

<h3>7.8 Membuat Aturan Emosi</h3>

<p>Kamu bisa membuat aturan sederhana seperti:</p>
<ol>
<li>Tidak entry ketika merasa marah atau ingin membalas loss.</li>
<li>Berhenti setelah mencapai daily loss limit.</li>
<li>Tidak menaikkan lot karena baru mendapat profit.</li>
<li>Tidak mengejar harga yang sudah bergerak jauh.</li>
<li>Mengambil jeda ketika konsentrasi menurun.</li>
<li>Mengevaluasi keputusan setelah sesi selesai.</li>
</ol>

<h3>7.9 Membedakan Loss yang Benar dan Loss karena Kesalahan</h3>

<p><strong>Loss yang sesuai sistem:</strong></p>
<ul>
<li>Setup memenuhi aturan.</li>
<li>Ukuran posisi sesuai risiko.</li>
<li>Stop loss ditempatkan sesuai invalidasi.</li>
<li>Harga bergerak berlawanan dan menyentuh stop loss.</li>
</ul>

<p><strong>Loss karena kesalahan proses:</strong></p>
<ul>
<li>Entry tanpa konfirmasi.</li>
<li>Lot terlalu besar.</li>
<li>Stop loss digeser tanpa alasan sistem.</li>
<li>Entry karena FOMO.</li>
<li>Trading ketika batas kerugian harian sudah tercapai.</li>
</ul>

<p>Kedua kejadian tersebut sama-sama bisa berakhir loss, tetapi evaluasinya berbeda.</p>

<div style="padding:12px;border-left:3px solid ${COLORS.gold};background:#171923;margin:16px 0;">
<strong>TIPS CHOKY PINKY</strong>
<p>Jangan merasa harus membalas setiap kerugian. Market tidak punya utang kepada kita. Tugasmu bukan mengembalikan uang secepat mungkin, tetapi menjaga agar keputusan berikutnya tetap masuk akal.</p>
</div>

<blockquote>
"Kalau belum ada alasan untuk masuk, jangan masuk. Diam juga keputusan trading."
<br><strong>— Choky Pinky</strong>
</blockquote>
`;

// ======================================================
// BAGIAN 8
// BUILDING A COMPLETE XAUUSD TRADING SYSTEM
// ======================================================

const part8 = `
<h2>8. BUILDING A COMPLETE XAUUSD TRADING SYSTEM</h2>
<p><strong>Menyatukan seluruh pembelajaran menjadi sistem trading pribadi.</strong></p>

<p>Inilah bagian yang menjadi tujuan utama Level 13.</p>

<p>Kamu sudah belajar mengenali kondisi market, memahami sesi perdagangan, menghubungkan fundamental dan teknikal, mengelola risiko, menguji strategi, membaca statistik, dan menjaga psikologi.</p>

<p>Sekarang kita akan menyatukan semuanya ke dalam satu sistem.</p>

<h3>8.1 Apa Itu Trading System?</h3>

<p>Trading system adalah kumpulan aturan yang saling terhubung untuk membantu kamu mengambil keputusan trading secara konsisten.</p>

<p>Sistem bukan hanya satu pola entry atau satu indikator.</p>

<p>Sistem yang lengkap harus menjelaskan:</p>
<ul>
<li>Kapan kamu boleh trading.</li>
<li>Kapan kamu tidak boleh trading.</li>
<li>Instrumen dan timeframe yang digunakan.</li>
<li>Bagaimana menentukan arah dan kondisi market.</li>
<li>Bagaimana menemukan setup.</li>
<li>Bagaimana menentukan entry, stop loss, dan exit.</li>
<li>Bagaimana menghitung ukuran posisi.</li>
<li>Bagaimana mengevaluasi hasil.</li>
</ul>

<h3>8.2 Menentukan Identitas Sistem</h3>

<p>Sebelum menyusun aturan, tentukan karakter sistem yang ingin kamu bangun.</p>

<p>Contoh:</p>
<ul>
<li>Instrumen: XAUUSD.</li>
<li>Gaya trading: intraday.</li>
<li>Timeframe konteks: H4 dan H1.</li>
<li>Timeframe setup: M15.</li>
<li>Timeframe eksekusi: M5.</li>
<li>Karakter strategi: mengikuti arah struktur dengan entry saat pullback.</li>
</ul>

<p>Ini hanya contoh rancangan. Kamu tidak wajib menggunakan timeframe tersebut. Pilih berdasarkan strategi, waktu yang tersedia, dan hasil pengujianmu.</p>

<h3>8.3 Menentukan Kondisi Market yang Boleh Diperdagangkan</h3>

<p>Contoh aturan:</p>
<ul>
<li>Strategi hanya digunakan ketika struktur H1 menunjukkan arah yang jelas.</li>
<li>Harga harus berada pada area yang sudah ditentukan.</li>
<li>Setup tidak digunakan ketika harga bergerak di tengah range yang tidak jelas.</li>
<li>Strategi tidak digunakan ketika volatilitas melampaui batas yang sudah diuji.</li>
</ul>

<p>Aturan tersebut membantu mengurangi transaksi yang tidak sesuai dengan karakter strategi.</p>

<h3>8.4 Menentukan Skenario Bullish dan Bearish</h3>

<p>Jangan hanya membuat satu skenario.</p>

<p>Contoh:</p>

<div style="padding:14px;background:#171923;border-radius:10px;margin:12px 0;">
<strong style="color:${COLORS.bullish}">Skenario Bullish</strong>
<ul>
<li>Struktur H1 masih menunjukkan kecenderungan naik.</li>
<li>Harga melakukan pullback ke area yang telah ditandai.</li>
<li>M15 menunjukkan konfirmasi sesuai aturan.</li>
<li>Entry BUY hanya dipertimbangkan setelah seluruh syarat terpenuhi.</li>
</ul>
</div>

<div style="padding:14px;background:#171923;border-radius:10px;margin:12px 0;">
<strong style="color:${COLORS.bearish}">Skenario Bearish</strong>
<ul>
<li>Struktur H1 mulai menunjukkan perubahan yang valid.</li>
<li>Harga gagal mempertahankan area penting.</li>
<li>M15 menunjukkan konfirmasi bearish sesuai aturan.</li>
<li>Entry SELL hanya dipertimbangkan setelah seluruh syarat terpenuhi.</li>
</ul>
</div>

<p>Jika kedua skenario belum memberikan alasan yang cukup, keputusan terbaik bisa jadi tidak trading.</p>

<h3>8.5 Menentukan Entry Trigger</h3>

<p>Entry trigger adalah kondisi spesifik yang harus muncul sebelum kamu membuka posisi.</p>

<p>Contohnya, dalam strategi pullback:</p>
<ol>
<li>Struktur timeframe besar mendukung arah transaksi.</li>
<li>Harga masuk ke area yang telah direncanakan.</li>
<li>Timeframe eksekusi menunjukkan reaksi yang memenuhi definisi konfirmasi.</li>
<li>Harga memberikan titik entry yang dapat dihitung risikonya.</li>
<li>Posisi dibuka hanya jika rasio risiko dan aturan sistem terpenuhi.</li>
</ol>

<p>Jangan membuat definisi konfirmasi terlalu bebas. Jika setiap candle bisa kamu anggap sebagai konfirmasi, sistem akan sulit diuji.</p>

<h3>8.6 Menentukan Invalidation</h3>

<p>Invalidation adalah kondisi yang membuat alasan awal untuk membuka transaksi tidak lagi berlaku.</p>

<p>Contohnya, kamu membuka posisi BUY berdasarkan struktur bullish. Jika harga menembus titik struktur yang menjadi dasar analisis sesuai aturanmu, skenario tersebut dapat dianggap gagal.</p>

<p>Stop loss sebaiknya ditentukan berdasarkan invalidasi dan perhitungan risiko, bukan sekadar jarak yang terlihat nyaman.</p>

<h3>8.7 Menentukan Exit</h3>

<p>Sebelum entry, kamu harus tahu bagaimana transaksi akan diakhiri.</p>

<p>Beberapa metode exit:</p>
<ul>
<li>Target berdasarkan risk-to-reward.</li>
<li>Target pada area struktur berikutnya.</li>
<li>Exit ketika kondisi invalidasi terjadi.</li>
<li>Trailing stop berdasarkan aturan yang sudah diuji.</li>
<li>Partial close jika metode tersebut memang menjadi bagian dari strategi.</li>
</ul>

<p>Jangan mengubah target secara impulsif hanya karena melihat candle bergerak cepat.</p>

<h3>8.8 Menggabungkan Fundamental dan Kalender Ekonomi</h3>

<p>Sebelum trading, periksa apakah ada berita yang dapat memengaruhi XAUUSD.</p>

<p>Contoh aturan:</p>
<ul>
<li>Periksa kalender ekonomi sebelum sesi trading.</li>
<li>Tandai rilis data berdampak tinggi.</li>
<li>Tentukan apakah strategi boleh digunakan menjelang atau setelah berita.</li>
<li>Jika aturan strategi belum diuji untuk kondisi berita, hindari memaksakan entry.</li>
</ul>

<p>Jangan menganggap semua berita harus dihindari. Yang penting, keputusan tersebut sesuai dengan aturan dan hasil pengujian sistem.</p>

<h3>8.9 Menentukan Risk Management</h3>

<p>Sistem trading harus memiliki batas risiko yang tertulis.</p>

<p>Contoh rancangan aturan:</p>
<ul>
<li>Risiko per transaksi ditentukan berdasarkan hasil evaluasi dan kemampuan menanggung kerugian.</li>
<li>Ukuran posisi dihitung berdasarkan jarak stop loss.</li>
<li>Jumlah posisi terbuka dibatasi.</li>
<li>Risiko dari posisi yang saling berkaitan diperhitungkan bersama.</li>
<li>Daily loss limit ditetapkan.</li>
<li>Trading dihentikan jika batas risiko tercapai.</li>
</ul>

<p>Angka risiko tidak boleh dipilih hanya karena terlihat kecil atau besar. Pastikan sesuai modal, kondisi finansial, dan hasil pengujian strategi.</p>

<h3>8.10 Contoh Alur Sistem Trading</h3>

${xauChart({
  title: "Simulasi XAUUSD — Contoh Alur Sistem Pullback",
  anchors: [100, 101, 102, 101.5, 103, 102.6, 104, 103.4, 105, 104.6, 106],
  zones: [{ high: 103.5, low: 103.0, label: "Area rencana", color: COLORS.gold }],
  lines: [{ price: 102.5, label: "Ilustrasi invalidasi", color: COLORS.bearish }],
  markers: [
    { index: 36, label: "Pullback", color: COLORS.gold },
    { index: 42, label: "Konfirmasi", color: COLORS.bullish }
  ]
})}

<p>Contoh urutan berpikir:</p>
<ol>
<li><strong>Market condition:</strong> H1 menunjukkan uptrend.</li>
<li><strong>Area:</strong> harga mendekati area pullback yang sudah ditandai.</li>
<li><strong>Fundamental:</strong> tidak ada kondisi berita yang melanggar aturan strategi.</li>
<li><strong>Konfirmasi:</strong> M15 menunjukkan reaksi yang sesuai kriteria.</li>
<li><strong>Entry:</strong> posisi dibuka sesuai trigger yang sudah diuji.</li>
<li><strong>Stop loss:</strong> diletakkan pada titik invalidasi.</li>
<li><strong>Position sizing:</strong> lot dihitung berdasarkan risiko yang telah ditentukan.</li>
<li><strong>Exit:</strong> mengikuti aturan target atau exit strategi.</li>
<li><strong>Evaluation:</strong> hasil transaksi dicatat dan dievaluasi.</li>
</ol>

<p>Jika satu syarat wajib tidak terpenuhi, transaksi tidak dilakukan. Jangan mengubah aturan hanya supaya tetap bisa entry.</p>

<h3>8.11 Trading Plan Harian</h3>

<p>Sebelum memulai sesi, buat rencana sederhana:</p>

<table style="width:100%;border-collapse:collapse;margin:12px 0;font-size:13px;">
<tbody>
<tr><td style="padding:9px;border:1px solid #303747;width:38%;"><strong>Instrumen</strong></td><td style="padding:9px;border:1px solid #303747;">XAUUSD</td></tr>
<tr><td style="padding:9px;border:1px solid #303747;"><strong>Kondisi market</strong></td><td style="padding:9px;border:1px solid #303747;">Trending / Ranging / Transition</td></tr>
<tr><td style="padding:9px;border:1px solid #303747;"><strong>Bias utama</strong></td><td style="padding:9px;border:1px solid #303747;">Bullish / Bearish / Netral</td></tr>
<tr><td style="padding:9px;border:1px solid #303747;"><strong>Area penting</strong></td><td style="padding:9px;border:1px solid #303747;">Area yang sudah ditandai</td></tr>
<tr><td style="padding:9px;border:1px solid #303747;"><strong>Agenda berita</strong></td><td style="padding:9px;border:1px solid #303747;">Jadwal dan tingkat dampak</td></tr>
<tr><td style="padding:9px;border:1px solid #303747;"><strong>Setup</strong></td><td style="padding:9px;border:1px solid #303747;">Kondisi yang harus terpenuhi</td></tr>
<tr><td style="padding:9px;border:1px solid #303747;"><strong>Risiko</strong></td><td style="padding:9px;border:1px solid #303747;">Sesuai batas sistem</td></tr>
<tr><td style="padding:9px;border:1px solid #303747;"><strong>No-trade condition</strong></td><td style="padding:9px;border:1px solid #303747;">Kondisi yang membatalkan rencana</td></tr>
</tbody>
</table>

<h3>8.12 Trading Journal</h3>

<p>Setiap transaksi harus dicatat, termasuk transaksi yang tidak sesuai rencana.</p>

<p>Informasi yang sebaiknya dicatat:</p>
<ul>
<li>Tanggal dan sesi.</li>
<li>Kondisi market.</li>
<li>Alasan entry.</li>
<li>Screenshot sebelum dan sesudah transaksi.</li>
<li>Entry, stop loss, dan exit.</li>
<li>Risiko dalam R.</li>
<li>Hasil dalam R.</li>
<li>Apakah semua aturan dipatuhi?</li>
<li>Kesalahan yang terjadi.</li>
<li>Pelajaran dari transaksi tersebut.</li>
</ul>

<h3>8.13 Evaluasi Mingguan dan Bulanan</h3>

<p>Jangan hanya melihat total profit.</p>

<p>Evaluasi juga:</p>
<ul>
<li>Berapa transaksi yang sesuai sistem?</li>
<li>Berapa transaksi yang melanggar aturan?</li>
<li>Setup mana yang memberikan hasil terbaik?</li>
<li>Kondisi market mana yang paling sulit?</li>
<li>Apakah risiko tetap terjaga?</li>
<li>Apakah drawdown masih sesuai batas pengujian?</li>
<li>Apakah ada perubahan biaya atau kondisi eksekusi?</li>
</ul>

<p>Jika ingin mengubah sistem, buat perubahan berdasarkan data. Jangan mengganti banyak aturan sekaligus karena kamu akan sulit mengetahui perubahan mana yang benar-benar berpengaruh.</p>

<h3>8.14 Kapan Sistem Boleh Digunakan pada Akun Real?</h3>

<p>Tidak ada jumlah transaksi tertentu yang otomatis menjamin strategi siap digunakan dengan uang sungguhan.</p>

<p>Sebelum mempertimbangkan akun real, pastikan:</p>
<ul>
<li>Aturan strategi sudah tertulis dengan jelas.</li>
<li>Backtesting dilakukan secara disiplin.</li>
<li>Hasil out-of-sample sudah diperiksa.</li>
<li>Forward testing sudah dilakukan.</li>
<li>Biaya transaksi dan risiko eksekusi sudah dipertimbangkan.</li>
<li>Drawdown dapat dipahami dan diterima.</li>
<li>Kamu mampu mengikuti aturan tanpa terus-menerus mengubah keputusan.</li>
</ul>

<p>Jika masih belum konsisten, tidak ada salahnya tetap menggunakan akun demo atau simulasi.</p>

<h3>8.15 Menjadi Trader yang Mandiri</h3>

<p>Trader mandiri bukan trader yang selalu benar.</p>

<p>Trader mandiri adalah orang yang mampu:</p>
<ul>
<li>Memahami kondisi market.</li>
<li>Membuat skenario berdasarkan analisis.</li>
<li>Menunggu setup sesuai sistem.</li>
<li>Menghitung risiko sebelum entry.</li>
<li>Menerima kerugian yang sesuai rencana.</li>
<li>Mengevaluasi hasil berdasarkan data.</li>
<li>Memperbaiki sistem tanpa mengikuti emosi.</li>
</ul>

<p>Kamu tidak harus selalu mendapatkan peluang. Kamu juga tidak harus selalu berada di pasar.</p>

<p>Yang perlu kamu bangun adalah kemampuan mengambil keputusan secara terukur dan bertanggung jawab.</p>

<div style="padding:14px;border-left:3px solid ${COLORS.gold};background:#171923;margin:16px 0;">
<strong>PESAN CHOKY PINKY</strong>
<p>Tugas trader bukan menebak ke mana harga akan pergi, tetapi membaca ke mana harga sedang bergerak. Tunggu bukti, baru bereaksi.</p>
<p>Kalau sibuk menebak, bukan profit yang datang, malah kepala yang pusing!</p>
<p><strong>— Choky Pinky</strong></p>
</div>

<h3>8.16 Penutup Level 13</h3>

<p>Level 13 bukan tentang menemukan strategi yang selalu menang.</p>

<p>Level ini mengajarkan kamu membangun sistem yang memiliki aturan, dapat diuji, memiliki pengelolaan risiko, dan bisa dievaluasi.</p>

<p>Ingat tiga fondasi utama:</p>

<ol>
<li><strong>Aturan yang jelas:</strong> kamu tahu kapan entry, kapan exit, dan kapan tidak trading.</li>
<li><strong>Bukti pengujian:</strong> kamu tidak hanya mengandalkan perasaan, tetapi memiliki data untuk menilai strategi.</li>
<li><strong>Pengendalian risiko:</strong> kamu memahami kemungkinan kerugian dan tidak mempertaruhkan modal secara sembarangan.</li>
</ol>

<p>Kalau ketiga hal tersebut belum terbentuk, jangan terburu-buru menyebut strategi sebagai sistem profesional.</p>

<p>Terus belajar, terus mencatat, dan jangan berhenti mengevaluasi diri.</p>

<blockquote>
"Belajar trading bukan perlombaan siapa yang paling cepat profit. Kita sedang membangun kemampuan agar setiap keputusan memiliki alasan dan setiap risiko memiliki batas."
<br><strong>— Choky Pinky</strong>
</blockquote>
`;

// ======================================================
// DATA LEVEL 13
// ======================================================

const level13 = {
  title: "Advanced Trading System & Market Execution",
  description:
    "Membangun sistem trading XAUUSD yang terukur melalui klasifikasi market, sesi perdagangan, integrasi fundamental, manajemen risiko, backtesting, statistik, psikologi eksekusi, dan evaluasi sistem secara mandiri.",
  lessons: [
    {
      title: "Market Condition Classification",
      content: part1
    },
    {
      title: "Trading Session & Market Behavior",
      content: part2
    },
    {
      title: "Fundamental Integration",
      content: part3
    },
    {
      title: "Advanced Risk & Position Management",
      content: part4
    },
    {
      title: "Strategy Development & Backtesting",
      content: part5
    },
    {
      title: "Trading Statistics & Performance Analysis",
      content: part6
    },
    {
      title: "Execution Psychology & Decision Making",
      content: part7
    },
    {
      title: "Building a Complete XAUUSD Trading System",
      content: part8
    }
  ]
};

export default level13;
