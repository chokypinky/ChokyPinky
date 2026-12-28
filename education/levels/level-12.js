
/* ============================================================
   CHOKY PINKY — LEVEL 12
   PRICE ACTION MASTERCLASS XAUUSD

   8 BAGIAN MATERI:
   1. Price Behavior & Market Auction
   2. Advanced Market Structure
   3. Momentum, Displacement & Compression
   4. Supply, Demand & Institutional Price Zones
   5. Liquidity Engineering & Failed Moves
   6. Advanced Candle & Context Reading
   7. Multi-Timeframe Price Action
   8. Execution Model & Professional Trade Management

   Semua chart merupakan simulasi visual XAUUSD.
   Bukan harga live dan bukan data historis broker.
   ============================================================ */

const COLORS = {
  bull: "#16c784",
  bear: "#ea3943",
  bg: "#101722",
  grid: "#263344",
  text: "#a8b4c5",
  gold: "#f5c451",
  blue: "#55a6ff",
  purple: "#b48aff",
  white: "#edf2fa"
};

/* ============================================================
   CHART ENGINE — REALISTIC XAUUSD CANDLESTICK
   ============================================================ */

function realisticCandles(anchors, count = 58, volatility = 1) {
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

function xauChart(config) {
  const {
    title,
    anchors,
    volatility = 1,
    levels = [],
    zones = [],
    markers = [],
    count = 58
  } = config;

  const candles = realisticCandles(anchors, count, volatility);

  const width = 780;
  const height = 340;
  const left = 24;
  const right = 72;
  const top = 34;
  const bottom = 42;

  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;

  const values = candles.flatMap(c => [c.high, c.low]);
  const extra = (Math.max(...values) - Math.min(...values)) * 0.12;
  const min = Math.min(...values) - extra;
  const max = Math.max(...values) + extra;

  const y = value =>
    top + ((max - value) / (max - min)) * plotHeight;

  const step = plotWidth / candles.length;
  const bodyWidth = Math.max(4, step * 0.66);

  let svg = `
  <div style="margin:20px 0 25px;background:${COLORS.bg};border:1px solid #263344;border-radius:12px;overflow:hidden;">
    <div style="padding:13px 15px;color:${COLORS.white};font-size:14px;font-weight:700;border-bottom:1px solid #263344;">
      ${title}
      <span style="float:right;color:#8d9bb0;font-size:10px;font-weight:400;">SIMULASI XAUUSD</span>
    </div>
    <svg viewBox="0 0 ${width} ${height}" style="width:100%;height:auto;display:block;font-family:Arial,sans-serif;">
  `;

  for (let i = 0; i <= 4; i++) {
    const gy = top + (plotHeight / 4) * i;
    const price = max - ((max - min) / 4) * i;

    svg += `
      <line x1="${left}" y1="${gy}" x2="${width - right}" y2="${gy}" stroke="${COLORS.grid}" stroke-width="1"/>
      <text x="${width - right + 8}" y="${gy + 4}" fill="${COLORS.text}" font-size="10">${price.toFixed(2)}</text>
    `;
  }

  zones.forEach(zone => {
    const topY = y(zone.high);
    const bottomY = y(zone.low);

    svg += `
      <rect x="${left}" y="${topY}" width="${plotWidth}" height="${Math.max(2, bottomY - topY)}"
        fill="${zone.color || COLORS.gold}" opacity="0.13"/>
      <text x="${left + 7}" y="${topY + 13}" fill="${zone.color || COLORS.gold}" font-size="10">${zone.label}</text>
    `;
  });

  levels.forEach(level => {
    const ly = y(level.price);

    svg += `
      <line x1="${left}" y1="${ly}" x2="${width - right}" y2="${ly}"
        stroke="${level.color || COLORS.gold}" stroke-width="1.4" stroke-dasharray="6 4"/>
      <text x="${left + 5}" y="${ly - 6}" fill="${level.color || COLORS.gold}" font-size="10">${level.label}</text>
    `;
  });

  candles.forEach((candle, i) => {
    const x = left + i * step + step / 2;
    const color =
      candle.close >= candle.open ? COLORS.bull : COLORS.bear;

    const bodyTop = y(Math.max(candle.open, candle.close));
    const bodyBottom = y(Math.min(candle.open, candle.close));
    const bodyHeight = Math.max(1.5, bodyBottom - bodyTop);

    svg += `
      <line x1="${x}" y1="${y(candle.high)}" x2="${x}" y2="${y(candle.low)}"
        stroke="${color}" stroke-width="1.25"/>
      <rect x="${x - bodyWidth / 2}" y="${bodyTop}" width="${bodyWidth}"
        height="${bodyHeight}" rx="0.5" fill="${color}"/>
    `;
  });

  svg += (() => { const c = candles[candles.length - 1], py = y(c.close), col = c.close >= c.open ? COLORS.bull : COLORS.bear;
      return `<line x1="${left}" y1="${py}" x2="${width - right}" y2="${py}" stroke="${col}" stroke-width="0.8" stroke-dasharray="2 3"/><rect x="${width - right + 2}" y="${py - 8}" width="52" height="16" rx="3" fill="${col}"/><text x="${width - right + 7}" y="${py + 4}" fill="#fff" font-size="10" font-weight="700">${c.close.toFixed(2)}</text>`; })();

  markers.forEach(marker => {
    const mx = left + marker.index * step + step / 2;
    const my = y(marker.price);
    const color = marker.color || COLORS.blue;

    svg += `
      <circle cx="${mx}" cy="${my}" r="4" fill="${color}" stroke="${COLORS.bg}" stroke-width="1.5"/>
      <text x="${mx + 7}" y="${my - 8}" fill="${color}" font-size="10" font-weight="700">${marker.label}</text>
    `;
  });

  svg += `
      <text x="${left}" y="${height - 12}" fill="${COLORS.text}" font-size="10">Awal pergerakan</text>
      <text x="${width - right}" y="${height - 12}" fill="${COLORS.text}" font-size="10" text-anchor="end">Pergerakan terbaru</text>
    </svg>
  </div>`;

  return svg;
}

/* ============================================================
   BAGIAN 1 — PRICE BEHAVIOR & MARKET AUCTION
   ============================================================ */

const part1 = `
<h2>Bagian 1 — Price Behavior &amp; Market Auction</h2>

<p>Price Action bukan sekadar melihat candle hijau dan merah. Kita belajar memahami perilaku harga: bagaimana harga bergerak, berhenti, menerima suatu area, menolak suatu area, dan mencari tingkat harga baru.</p>

<p>Market Auction merupakan kerangka untuk memahami proses pencarian harga. Pasar terus mempertemukan minat beli dan jual. Chart retail hanya memperlihatkan data harga yang tersedia pada platform, bukan seluruh order dan identitas pelaku pasar.</p>

<div class="cp-note">
<strong>PESAN CHOKY PINKY</strong>
Tugas trader bukan menebak ke mana harga akan pergi, tetapi membaca ke mana harga sedang bergerak. Tunggu bukti, baru bereaksi.
</div>

<h3>1. Market Balance</h3>
<p>Market Balance adalah keadaan ketika harga bergerak di dalam rentang yang relatif sama. Pembeli dan penjual belum menunjukkan dominasi yang berkelanjutan.</p>
<p>Contoh simulasi: XAUUSD bergerak antara 2.640 dan 2.655. Harga naik ke area atas, turun kembali ke area bawah, lalu berulang.</p>
<p>Dalam keadaan ini, jangan langsung menganggap kenaikan kecil sebagai awal uptrend. Bisa jadi harga masih berada dalam fase keseimbangan.</p>

${xauChart({
  title: "Market Balance — Harga Bergerak dalam Range",
  anchors: [50, 53, 49, 54, 50, 52, 48, 53, 49, 52, 50],
  volatility: 0.8,
  levels: [
    { price: 53, label: "Batas atas range", color: COLORS.gold },
    { price: 48, label: "Batas bawah range", color: COLORS.blue }
  ]
})}

<h3>2. Market Imbalance</h3>
<p>Market Imbalance menggambarkan kondisi ketika satu arah pergerakan lebih dominan. Harga bergerak lebih jauh ke satu arah dan tidak banyak menghabiskan waktu untuk bergerak bolak-balik.</p>
<p>Contoh: harga naik dari 2.650 menuju 2.670 dengan rangkaian candle bullish yang relatif kuat.</p>
<p>Imbalance tidak menjamin harga akan terus naik. Perhatikan apakah harga memiliki follow-through atau justru kehilangan tenaga.</p>

${xauChart({
  title: "Market Imbalance — Dorongan Harga Dominan",
  anchors: [30, 32, 37, 35, 42, 40, 47, 45, 54, 52, 61],
  volatility: 1.25
})}

<h3>3. Acceptance dan Rejection</h3>
<p><strong>Acceptance</strong> berarti harga terlihat mampu bertahan di suatu area. Harga tidak hanya menyentuh level tersebut, tetapi menunjukkan aktivitas lanjutan di sekitarnya.</p>
<p><strong>Rejection</strong> berarti harga mencoba bergerak ke suatu area, tetapi gagal bertahan dan kembali menjauh.</p>
<p>Jangan menentukan acceptance atau rejection hanya dari satu wick. Perhatikan penutupan candle, respons berikutnya, dan posisi harga terhadap struktur.</p>

<h3>4. Initiative Movement</h3>
<p>Initiative Movement adalah pergerakan agresif yang mendorong harga menjauh dari area sebelumnya. Biasanya terlihat dari rangkaian candle yang relatif kuat.</p>

<h3>5. Responsive Movement</h3>
<p>Responsive Movement adalah pergerakan respons dari area tertentu. Harga bergerak kembali setelah menguji area yang dianggap terlalu jauh atau kurang diterima.</p>
<p>Initiative dan responsive merupakan istilah analisis perilaku pasar. Keduanya tidak membuktikan bahwa institusi tertentu sedang bertransaksi.</p>

<h3>6. Price Discovery</h3>
<p>Price Discovery adalah proses ketika pasar mencari tingkat harga baru. Saat harga keluar dari range lama, pasar akan menguji apakah level baru tersebut dapat diterima.</p>

<h3>7. Auction Failure</h3>
<p>Auction Failure terjadi ketika upaya harga menuju area baru tidak berhasil dipertahankan. Contohnya, harga menembus high sebelumnya tetapi kembali masuk ke range lama.</p>

${xauChart({
  title: "Failed Auction — Breakout Gagal Bertahan",
  anchors: [35, 39, 37, 43, 40, 46, 44, 51, 48, 45, 41, 38],
  volatility: 1.1,
  levels: [{ price: 49, label: "High sebelumnya", color: COLORS.gold }],
  markers: [
    { index: 8, price: 51, label: "Break sementara", color: COLORS.bear },
    { index: 11, price: 38, label: "Kembali ke range", color: COLORS.blue }
  ]
})}

<h3>8. Failed Auction dan Potensi Reversal</h3>
<p>Failed Auction dapat menjadi petunjuk bahwa dorongan sebelumnya kehilangan dukungan. Jika diikuti perubahan struktur dan pergerakan berlawanan, kemungkinan pembalikan perlu dipertimbangkan.</p>
<p>Namun, kegagalan breakout tidak otomatis berarti reversal. Harga bisa saja kembali berkonsolidasi.</p>

<h3>9. Range Expansion</h3>
<p>Range Expansion adalah kondisi ketika rentang pergerakan harga melebar. Candle menjadi lebih besar dan harga menempuh jarak lebih jauh.</p>

<h3>10. Range Contraction</h3>
<p>Range Contraction adalah kondisi ketika rentang pergerakan mengecil. Candle cenderung lebih pendek dan pergerakan harga semakin rapat.</p>

${xauChart({
  title: "Range Contraction Menuju Range Expansion",
  anchors: [50, 51, 50, 51.5, 50.5, 51, 50.8, 53, 56, 54, 61, 65],
  volatility: 0.9,
  markers: [
    { index: 4, price: 51, label: "Konsolidasi", color: COLORS.blue },
    { index: 10, price: 61, label: "Ekspansi", color: COLORS.bull }
  ]
})}

<h3>11. Volatility Expansion dan Contraction</h3>
<p>Volatilitas mengukur besar kecilnya perubahan harga. Volatilitas dapat meningkat saat sesi aktif atau berita ekonomi penting, dan menurun saat pasar relatif sepi.</p>

<h3>12. Effort vs Result</h3>
<p>Effort vs Result membandingkan usaha pergerakan dengan hasil yang dicapai. Jika harga berkali-kali mencoba naik tetapi tidak mampu maju, ada kemungkinan area tersebut menghadirkan hambatan.</p>
<p>Ini hanya petunjuk interpretasi, bukan bukti pasti adanya transaksi institusi.</p>

<h3>13. Context Reading</h3>
<p>Context Reading berarti membaca candle berdasarkan cerita yang lebih besar. Candle bullish di tengah struktur bearish tidak otomatis menjadi pembalikan. Candle bearish di area demand juga belum tentu berarti demand gagal.</p>

<h3>14. Cara Menggabungkan Pembacaan Perilaku Harga</h3>
<ol>
<li>Tentukan apakah pasar sedang balance atau imbalance.</li>
<li>Tandai batas range.</li>
<li>Amati apakah harga diterima atau ditolak.</li>
<li>Perhatikan ekspansi dan kontraksi.</li>
<li>Tunggu follow-through sebelum membuat kesimpulan.</li>
</ol>

<div class="cp-tip">
<strong>TIPS CHOKY PINKY</strong>
Wick memang bisa bercerita, tetapi jangan langsung percaya pada satu candle. Lihat apa yang dilakukan harga setelahnya.
</div>

<h3>Kesimpulan Bagian 1</h3>
<p>Perilaku harga membantu kita memahami kondisi pasar. Kita tidak sedang mencari kepastian masa depan, tetapi menyusun pembacaan berdasarkan bukti yang terlihat.</p>
`;

/* ============================================================
   BAGIAN 2 — ADVANCED MARKET STRUCTURE
   ============================================================ */

const part2 = `
<h2>Bagian 2 — Advanced Market Structure</h2>

<p>Market Structure adalah susunan swing high dan swing low yang membentuk cerita pergerakan harga. Dengan memahami struktur, kamu dapat membedakan tren utama, koreksi, konsolidasi, dan kemungkinan perubahan arah.</p>

<h3>1. Empat Komponen Struktur Dasar</h3>
<ul>
<li><strong>HH:</strong> Higher High, puncak lebih tinggi.</li>
<li><strong>HL:</strong> Higher Low, lembah lebih tinggi.</li>
<li><strong>LH:</strong> Lower High, puncak lebih rendah.</li>
<li><strong>LL:</strong> Lower Low, lembah lebih rendah.</li>
</ul>

<p>HH dan HL umumnya menggambarkan struktur bullish. LH dan LL umumnya menggambarkan struktur bearish. Namun, struktur harus dilihat dalam konteks timeframe.</p>

<h3>2. External Structure vs Internal Structure</h3>
<p><strong>External Structure</strong> adalah kerangka utama pergerakan harga yang terdiri dari swing besar dan lebih berpengaruh.</p>
<p><strong>Internal Structure</strong> adalah susunan swing kecil yang terbentuk di dalam pergerakan external.</p>

${xauChart({
  title: "External Bullish Structure dan Internal Pullback",
  anchors: [30, 36, 33, 42, 38, 48, 44, 54, 50, 61, 57, 67],
  volatility: 1.2,
  markers: [
    { index: 2, price: 33, label: "External HL", color: COLORS.bull },
    { index: 6, price: 44, label: "Internal swing", color: COLORS.blue },
    { index: 10, price: 57, label: "Pullback", color: COLORS.blue }
  ]
})}

<p>Ketika struktur external bullish, struktur internal dapat bergerak bearish selama koreksi. Ini tidak otomatis berarti tren besar sudah berubah.</p>

<h3>3. Major Swing vs Minor Swing</h3>
<p>Major Swing adalah ayunan harga yang membentuk kerangka utama. Minor Swing adalah ayunan lebih kecil yang muncul di dalam pergerakan tersebut.</p>
<p>Tidak ada ukuran pip universal yang menentukan major atau minor. Penilaiannya bergantung pada timeframe, volatilitas, dan konteks.</p>

<h3>4. Swing High dan Swing Low</h3>
<p>Swing High adalah puncak lokal yang terlihat jelas dibandingkan pergerakan di sekitarnya. Swing Low adalah lembah lokal yang terlihat jelas.</p>
<p>Jangan memaksakan setiap candle menjadi swing. Cari titik yang benar-benar menunjukkan perubahan atau respons harga.</p>

<h3>5. Protected High dan Protected Low</h3>
<p>Protected Low adalah swing low penting yang menjadi batas pertahanan struktur bullish. Protected High adalah swing high penting yang menjadi batas pertahanan struktur bearish.</p>

${xauChart({
  title: "Protected Low pada Struktur Bullish",
  anchors: [30, 38, 34, 43, 39, 49, 46, 57, 52, 63, 59, 69],
  volatility: 1.15,
  levels: [{ price: 34, label: "Protected Low", color: COLORS.gold }]
})}

<p>Jika protected low ditembus secara meyakinkan, struktur bullish perlu dievaluasi. Namun, pastikan timeframe yang digunakan sesuai dengan struktur yang sedang dianalisis.</p>

<h3>6. Break of Structure (BOS)</h3>
<p>BOS adalah penembusan swing yang dianggap penting bagi struktur. Bullish BOS terjadi ketika harga menembus swing high relevan. Bearish BOS terjadi ketika harga menembus swing low relevan.</p>

${xauChart({
  title: "Bullish Break of Structure",
  anchors: [30, 37, 34, 43, 40, 48, 45, 54, 51, 61, 57, 67],
  volatility: 1.1,
  levels: [{ price: 54, label: "Swing High", color: COLORS.gold }],
  markers: [
    { index: 6, price: 45, label: "HL", color: COLORS.bull },
    { index: 10, price: 61, label: "BOS", color: COLORS.bull }
  ]
})}

<h3>7. BOS dengan Displacement</h3>
<p>BOS yang disertai displacement memiliki dorongan harga yang relatif kuat. Perhatikan body candle, kecepatan perpindahan harga, dan follow-through.</p>

<h3>8. BOS Tanpa Follow-Through</h3>
<p>Harga bisa menembus swing tetapi gagal melanjutkan pergerakan. Jika harga segera kembali ke bawah level yang ditembus, kualitas breakout perlu dipertanyakan.</p>

<h3>9. Structural Break vs Liquidity Break</h3>
<p>Structural Break adalah penembusan swing yang relevan terhadap struktur. Liquidity Break adalah penembusan level yang mungkin berada di sekitar kumpulan stop atau order, tetapi belum tentu merusak struktur utama.</p>
<p>Penembusan equal highs tidak otomatis berarti bullish BOS. Periksa apakah level tersebut memang swing struktur yang penting.</p>

<h3>10. Change of Character (CHoCH)</h3>
<p>CHoCH digunakan dalam sebagian metode price action untuk menandai petunjuk awal perubahan perilaku struktur.</p>
<p>Contoh bearish menuju potensi bullish: harga sebelumnya membuat LH dan LL, kemudian gagal membuat LL baru dan menembus LH relevan.</p>

<h3>11. Market Structure Shift (MSS)</h3>
<p>MSS adalah istilah yang sering digunakan untuk menggambarkan pergeseran struktur yang lebih jelas. Sebagian pendekatan membedakan MSS dari CHoCH berdasarkan displacement atau kualitas swing yang ditembus. Definisi dapat berbeda antar-metode.</p>

<h3>12. CHoCH Valid vs Noisy</h3>
<p>CHoCH lebih layak diperhatikan ketika terjadi pada swing relevan, didukung dorongan harga, dan diikuti kelanjutan. CHoCH yang hanya muncul pada swing kecil di dalam range bisa menjadi noise.</p>

<h3>13. Structural Failure dan Failed Continuation</h3>
<p>Structural Failure terjadi ketika struktur yang diharapkan tidak mampu dipertahankan. Failed Continuation terjadi ketika harga mencoba melanjutkan tren tetapi gagal menghasilkan kelanjutan yang sehat.</p>

<h3>14. Trend Maturity</h3>
<p>Trend Maturity menggambarkan kondisi ketika tren sudah berjalan dan mulai menunjukkan perubahan karakter. Perhatikan pelemahan momentum, kegagalan membuat swing baru, dan meningkatnya overlap candle.</p>

<h3>15. Peralihan Trending ke Ranging</h3>
<p>Harga dapat beralih dari tren menjadi range ketika pergerakan mulai tumpang tindih, breakout gagal berulang, dan harga bergerak bolak-balik pada rentang yang sama.</p>

<h3>16. Nested Structure</h3>
<p>Nested Structure berarti struktur kecil berada di dalam struktur besar. Contohnya W1 bullish, H4 bearish karena koreksi, dan M15 mulai membentuk bullish structure kecil.</p>

<h3>17. Kualitas Struktur</h3>
<ul>
<li>Apakah swing yang ditembus benar-benar penting?</li>
<li>Apakah ada displacement?</li>
<li>Apakah harga melanjutkan pergerakan?</li>
<li>Apakah pullback merusak protected swing?</li>
<li>Apakah struktur sesuai konteks timeframe besar?</li>
</ul>

<h3>18. Membaca W1 sampai M5</h3>
<ul>
<li><strong>W1:</strong> arah struktur besar.</li>
<li><strong>D1:</strong> struktur harian dan area utama.</li>
<li><strong>H4:</strong> struktur menengah dan koreksi.</li>
<li><strong>H1:</strong> perubahan struktur intraday.</li>
<li><strong>M15:</strong> struktur intraday lebih detail.</li>
<li><strong>M5:</strong> pengamatan pemicu eksekusi.</li>
</ul>

<h3>19. Contoh Kasus XAUUSD</h3>
<p>Bayangkan harga bergerak dari 2.600 menuju 2.680. H4 masih menunjukkan struktur bullish, tetapi M15 sedang membentuk LH dan LL.</p>
<p>Artinya, koreksi jangka pendek masih berlangsung. Kamu tidak perlu membeli hanya karena H4 bullish. Tunggu bukti bahwa struktur kecil mulai berubah.</p>

${xauChart({
  title: "Struktur Besar Bullish dengan Koreksi Internal",
  anchors: [30, 38, 35, 45, 41, 53, 49, 61, 57, 66, 60, 54, 49, 52, 46, 50],
  volatility: 1.25,
  levels: [{ price: 35, label: "HL utama", color: COLORS.gold }],
  markers: [
    { index: 9, price: 66, label: "HH", color: COLORS.bull },
    { index: 14, price: 46, label: "Koreksi", color: COLORS.bear }
  ]
})}

<h3>20. Invalidation Struktur</h3>
<p>Invalidation adalah kondisi yang membuat skenario analisis tidak lagi layak dipertahankan. Jika skenario bullish bergantung pada protected low, penembusan level tersebut mengharuskan evaluasi ulang.</p>

<div class="cp-tip">
<strong>PESAN CHOKY PINKY</strong>
Jangan mempertahankan bias hanya karena kamu sudah terlanjur yakin. Analisis yang baik harus bisa berubah ketika bukti berubah.
</div>

<h3>Kesimpulan Bagian 2</h3>
<p>External structure memberi gambaran utama, sedangkan internal structure membantu membaca pergerakan di dalamnya. BOS, CHoCH, dan MSS harus dinilai bersama konteks, kualitas break, dan kelanjutan harga.</p>
`;

/* ============================================================
   BAGIAN 3 — MOMENTUM, DISPLACEMENT & COMPRESSION
   ============================================================ */

const part3 = `
<h2>Bagian 3 — Momentum, Displacement &amp; Compression</h2>

<p>Setelah memahami struktur, kamu perlu belajar membaca tenaga pergerakan harga. Dua chart dapat sama-sama membentuk bullish BOS, tetapi kualitas dorongannya bisa berbeda jauh.</p>

<h3>1. Apa Itu Momentum?</h3>
<p>Momentum adalah kekuatan atau kecepatan pergerakan harga dalam satu arah. Momentum dapat terlihat dari ukuran candle, konsistensi arah, jarak perpindahan harga, dan minimnya overlap.</p>

<h3>2. Membaca Kekuatan Candle</h3>
<p>Candle dengan body besar dapat menunjukkan dorongan kuat, tetapi jangan menilainya secara terpisah. Bandingkan dengan candle sebelumnya, volatilitas normal, dan posisi candle dalam struktur.</p>

<h3>3. Displacement</h3>
<p>Displacement adalah perpindahan harga yang relatif tegas dan cepat. Pergerakan ini sering memiliki body candle yang menonjol serta meninggalkan area yang dilewati dengan cepat.</p>

${xauChart({
  title: "Displacement — Perpindahan Harga yang Tegas",
  anchors: [35, 36, 35, 37, 36, 42, 49, 56, 61, 64, 67],
  volatility: 1.1
})}

<h3>4. Candle Expansion</h3>
<p>Candle Expansion terjadi ketika ukuran candle membesar dibandingkan candle sebelumnya. Ini dapat menandakan perubahan volatilitas, tetapi tidak selalu berarti tren baru.</p>

<h3>5. Imbalance dan Fair Value Gap</h3>
<p>Dalam sebagian metode, Fair Value Gap (FVG) digunakan untuk menandai area ketidakseimbangan pergerakan tiga candle. Pada pola bullish, low candle ketiga berada di atas high candle pertama. Pada pola bearish, high candle ketiga berada di bawah low candle pertama.</p>
<p>FVG merupakan cara mengamati struktur candle. Ia bukan bukti bahwa semua transaksi di antara dua level tersebut kosong, dan tidak wajib ditutup oleh harga.</p>

<h3>6. Consecutive Displacement</h3>
<p>Beberapa dorongan displacement yang terjadi berurutan dapat menunjukkan dominasi arah. Namun, jika harga sudah bergerak jauh, risiko mengejar harga juga meningkat.</p>

<h3>7. Compression</h3>
<p>Compression adalah kondisi ketika pergerakan harga semakin rapat dan range mengecil. Candle saling tumpang tindih dan harga bergerak dalam ruang yang semakin sempit.</p>

${xauChart({
  title: "Compression — Candle Semakin Rapat",
  anchors: [45, 49, 46, 48, 46.5, 48, 47, 48.2, 47.4, 48, 47.7, 48.1],
  volatility: 0.55
})}

<h3>8. Deceleration</h3>
<p>Deceleration adalah perlambatan pergerakan. Harga masih bergerak ke arah sebelumnya, tetapi jarak dan kecepatan pergerakannya mulai berkurang.</p>

<h3>9. Exhaustion</h3>
<p>Exhaustion adalah istilah untuk kondisi ketika dorongan tren tampak kehilangan tenaga. Tanda yang dapat diamati antara lain candle mengecil, follow-through melemah, atau harga gagal membuat swing baru.</p>
<p>Exhaustion tidak menjamin reversal. Harga dapat beristirahat lalu melanjutkan tren.</p>

<h3>10. Healthy Pullback</h3>
<p>Healthy Pullback adalah koreksi yang tidak merusak struktur utama. Dalam tren bullish, harga turun secara terkendali dan kemudian menunjukkan respons naik sebelum protected low utama rusak.</p>

<h3>11. Unhealthy Pullback</h3>
<p>Pullback perlu diwaspadai jika bergerak sangat agresif, menembus swing penting, atau menghasilkan displacement berlawanan dengan tren sebelumnya.</p>

<h3>12. Retracement Quality</h3>
<p>Kualitas retracement dapat dinilai dari kedalaman koreksi, kecepatan, overlap candle, dan dampaknya terhadap struktur.</p>

<h3>13. Repricing</h3>
<p>Repricing adalah proses penyesuaian harga ke tingkat baru. Harga dapat bergerak cepat menjauh dari area sebelumnya, lalu membentuk area penerimaan baru.</p>

<h3>14. Failed Displacement</h3>
<p>Failed Displacement terjadi ketika dorongan kuat tidak mampu mempertahankan hasilnya. Harga dapat kembali ke area asal dan membatalkan interpretasi awal.</p>

<h3>15. Menggabungkan Momentum dengan Struktur</h3>
<p>Momentum menjelaskan bagaimana harga bergerak. Struktur menjelaskan di mana pergerakan itu terjadi dan swing mana yang dipengaruhi.</p>
<p>Displacement yang menembus swing penting lebih relevan dibandingkan candle besar yang muncul di tengah area tanpa struktur jelas.</p>

${xauChart({
  title: "Momentum dan Struktur — Dorongan, Pullback, Kelanjutan",
  anchors: [30, 34, 41, 38, 48, 45, 55, 52, 62, 59, 69],
  volatility: 1.35,
  levels: [{ price: 55, label: "Swing struktur", color: COLORS.gold }],
  markers: [
    { index: 7, price: 52, label: "Pullback", color: COLORS.blue },
    { index: 10, price: 69, label: "Kelanjutan", color: COLORS.bull }
  ]
})}

<div class="cp-tip">
<strong>TIPS CHOKY PINKY</strong>
Jangan mengejar candle yang sudah berlari terlalu jauh. Perhatikan apakah harga masih memiliki momentum atau justru sedang kehilangan tenaga.
</div>

<h3>Kesimpulan Bagian 3</h3>
<p>Momentum dan displacement membantu menilai kualitas pergerakan. Compression dan deceleration membantu mengenali perubahan karakter. Semua konsep harus digabungkan dengan struktur, bukan dipakai sendirian.</p>
`;

/* ============================================================
   BAGIAN 4 — SUPPLY, DEMAND & PRICE ZONES
   ============================================================ */

const part4 = `
<h2>Bagian 4 — Supply, Demand &amp; Institutional Price Zones</h2>

<p>Supply dan Demand digunakan untuk memetakan area harga yang sebelumnya menunjukkan respons kuat. Tujuannya bukan menebak bahwa harga pasti berbalik di area tersebut, tetapi menentukan lokasi yang layak diamati.</p>

<p>Istilah institutional zone, order block, dan mitigation block merupakan kerangka analisis. Chart candlestick retail tidak dapat membuktikan identitas atau niat institusi yang bertransaksi.</p>

<h3>1. Supply Zone</h3>
<p>Supply Zone adalah area asal pergerakan turun yang kuat. Area ini dapat diamati kembali ketika harga naik mendekatinya.</p>

<h3>2. Demand Zone</h3>
<p>Demand Zone adalah area asal pergerakan naik yang kuat. Area ini dapat menjadi lokasi pengamatan ketika harga kembali turun.</p>

${xauChart({
  title: "Supply dan Demand Zone",
  anchors: [30, 39, 35, 45, 41, 54, 50, 42, 37, 30, 34, 27],
  volatility: 1.25,
  zones: [
    { high: 54, low: 49, label: "Supply Zone", color: COLORS.bear },
    { high: 34, low: 29, label: "Demand Zone", color: COLORS.bull }
  ]
})}

<h3>3. Origin of Move</h3>
<p>Origin of Move adalah area asal sebelum harga melakukan pergerakan yang cukup kuat. Trader mengamati area ini untuk memahami lokasi awal dorongan.</p>

<h3>4. Rally-Base-Rally (RBR)</h3>
<p>RBR menggambarkan harga naik, membentuk base atau konsolidasi, lalu melanjutkan kenaikan. Base dapat menjadi kandidat demand zone.</p>

<h3>5. Drop-Base-Drop (DBD)</h3>
<p>DBD menggambarkan harga turun, membentuk base, lalu melanjutkan penurunan. Base dapat menjadi kandidat supply zone.</p>

<h3>6. Rally-Base-Drop (RBD)</h3>
<p>RBD menggambarkan harga naik, membentuk base, kemudian bergerak turun. Base menjadi kandidat supply zone.</p>

<h3>7. Drop-Base-Rally (DBR)</h3>
<p>DBR menggambarkan harga turun, membentuk base, kemudian bergerak naik. Base menjadi kandidat demand zone.</p>

<h3>8. Fresh Zone</h3>
<p>Fresh Zone adalah zona yang belum terlihat diuji kembali setelah harga meninggalkannya. Sebagian trader memberi perhatian lebih pada zona ini, tetapi fresh bukan jaminan reaksi.</p>

<h3>9. Tested dan Mitigated Zone</h3>
<p>Tested Zone adalah zona yang sudah dikunjungi kembali oleh harga. Mitigated sering digunakan untuk menggambarkan area yang sudah diuji atau sebagian aktivitasnya dianggap telah terserap menurut kerangka analisis tertentu.</p>

<h3>10. Strong Departure</h3>
<p>Strong Departure adalah kondisi ketika harga meninggalkan zona dengan pergerakan tegas. Semakin jelas perpindahannya, semakin menarik zona tersebut untuk dianalisis, tetapi tetap tidak menjamin zona akan bertahan.</p>

<h3>11. Weak Departure</h3>
<p>Weak Departure terjadi ketika harga meninggalkan zona dengan pergerakan kecil atau banyak overlap. Zona seperti ini perlu dinilai lebih hati-hati.</p>

<h3>12. Compression menuju Zone</h3>
<p>Jika harga mendekati zona dengan candle yang semakin rapat, itu dapat menunjukkan perubahan momentum atau persiapan pergerakan. Namun, compression tidak menentukan apakah zona akan menolak atau ditembus.</p>

<h3>13. Nested Zones</h3>
<p>Nested Zones adalah zona kecil yang berada di dalam zona timeframe lebih besar. Zona kecil dapat membantu memperinci area pengamatan, tetapi jangan sampai mengabaikan konteks zona utama.</p>

<h3>14. Order Block</h3>
<p>Order Block adalah istilah dalam beberapa metode analisis untuk menandai candle atau area sebelum dorongan harga yang signifikan. Definisi teknisnya berbeda antar-pendekatan.</p>
<p>Order Block tidak membuktikan bahwa order institusi tertentu masih tersimpan di sana.</p>

<h3>15. Breaker Block</h3>
<p>Breaker Block adalah konsep area yang sebelumnya berfungsi sebagai zona tertentu, tetapi kemudian ditembus dan berpotensi berperan berbeda ketika diuji kembali.</p>

<h3>16. Mitigation Block</h3>
<p>Mitigation Block adalah istilah untuk area yang digunakan dalam sebagian kerangka analisis ketika harga kembali menguji area sebelum melanjutkan atau mengubah pergerakan. Jangan menganggapnya sebagai bukti pasti aktivitas institusi.</p>

<h3>17. Hubungan Zone dan FVG</h3>
<p>Zona supply atau demand dapat berdekatan dengan FVG. Kombinasi tersebut bisa membantu mempersempit area pengamatan, tetapi banyaknya konfluensi tidak otomatis meningkatkan probabilitas tanpa batas.</p>

<h3>18. Zone Failure</h3>
<p>Zona dianggap gagal dalam kerangka analisismu ketika harga menembus batas invalidation yang telah ditetapkan dan mampu bertahan di luar area tersebut.</p>

${xauChart({
  title: "Harga Menguji Demand lalu Menembusnya",
  anchors: [60, 55, 49, 44, 40, 43, 41, 45, 38, 34, 28, 24],
  volatility: 1.15,
  zones: [{ high: 43, low: 39, label: "Demand yang diuji", color: COLORS.bull }],
  markers: [
    { index: 7, price: 45, label: "Reaksi awal", color: COLORS.blue },
    { index: 10, price: 28, label: "Zone failure", color: COLORS.bear }
  ]
})}

<h3>19. Confluence</h3>
<p>Confluence adalah pertemuan beberapa alasan analisis pada area yang sama, misalnya struktur, supply/demand, FVG, dan liquidity. Konfluensi membantu menyusun konteks, bukan memberi kepastian.</p>

<h3>20. Memilih Zona yang Layak Diamati</h3>
<ol>
<li>Mulai dari timeframe lebih besar.</li>
<li>Identifikasi origin of move yang jelas.</li>
<li>Periksa kekuatan departure.</li>
<li>Perhatikan apakah zona masih fresh atau sudah diuji.</li>
<li>Periksa struktur ketika harga kembali mendekati zona.</li>
<li>Tentukan invalidation sebelum mempertimbangkan transaksi.</li>
</ol>

<div class="cp-tip">
<strong>PESAN CHOKY PINKY</strong>
Area itu tempat kita bersiap, bukan tempat kita asal masuk. Tunggu reaksinya, jangan asal pencet tombol.
</div>

<h3>Kesimpulan Bagian 4</h3>
<p>Supply dan demand membantu menentukan lokasi pengamatan. Kualitas zona perlu dinilai dari origin, departure, pengujian ulang, struktur, dan respons harga saat kembali ke area tersebut.</p>
`;

/* ============================================================
   BAGIAN 5 — LIQUIDITY ENGINEERING & FAILED MOVES
   ============================================================ */

const part5 = `
<h2>Bagian 5 — Liquidity Engineering &amp; Failed Moves</h2>

<p>Liquidity adalah kemampuan suatu aset untuk diperdagangkan tanpa perubahan harga yang terlalu besar. Dalam analisis price action, istilah liquidity sering digunakan untuk membahas area yang berpotensi memiliki kumpulan order, termasuk stop loss.</p>

<p>Chart retail tidak memperlihatkan seluruh order book pasar XAUUSD. Karena itu, istilah liquidity pool dan liquidity sweep harus dipahami sebagai kerangka interpretasi harga, bukan bukti pasti tentang order yang berada di pasar.</p>

<h3>1. Buy-Side Liquidity (BSL)</h3>
<p>BSL sering digunakan untuk menyebut area di atas swing high atau equal highs, tempat sebagian trader mungkin menempatkan buy stop atau stop loss posisi sell.</p>

<h3>2. Sell-Side Liquidity (SSL)</h3>
<p>SSL sering digunakan untuk menyebut area di bawah swing low atau equal lows, tempat sebagian trader mungkin menempatkan sell stop atau stop loss posisi buy.</p>

<h3>3. External dan Internal Liquidity</h3>
<p>External Liquidity biasanya mengacu pada level di luar rentang atau struktur utama. Internal Liquidity mengacu pada level yang berada di dalam struktur atau range yang sedang dianalisis.</p>

<h3>4. Equal Highs dan Equal Lows</h3>
<p>Equal Highs adalah dua atau lebih puncak yang berada pada kisaran harga hampir sama. Equal Lows adalah dua atau lebih lembah yang berada pada kisaran harga hampir sama.</p>

${xauChart({
  title: "Equal Highs dan Potensi BSL",
  anchors: [35, 43, 39, 48, 44, 48.2, 42, 47.8, 44, 52, 57],
  volatility: 0.95,
  levels: [{ price: 49, label: "Area Equal Highs / BSL", color: COLORS.gold }]
})}

<h3>5. Relative Equal Highs dan Equal Lows</h3>
<p>Dalam chart nyata, dua high tidak harus identik sampai digit terakhir. Dua puncak yang berdekatan dapat diperlakukan sebagai relative equal highs jika relevan dalam konteks.</p>

<h3>6. Liquidity Pool</h3>
<p>Liquidity Pool adalah istilah analisis untuk area yang diperkirakan menarik perhatian banyak pelaku pasar karena levelnya terlihat jelas. Contohnya swing high, swing low, atau batas range.</p>

<h3>7. Liquidity Sweep</h3>
<p>Liquidity Sweep adalah istilah untuk kondisi ketika harga menembus suatu high atau low, kemudian kembali ke sisi sebelumnya. Penembusan tersebut dapat menjadi false break, tetapi tidak otomatis memicu reversal.</p>

${xauChart({
  title: "Liquidity Sweep di Atas Equal Highs",
  anchors: [35, 42, 39, 47, 43, 47.5, 44, 48, 44, 52, 46, 40],
  volatility: 1.1,
  levels: [{ price: 49, label: "Equal Highs", color: COLORS.gold }],
  markers: [
    { index: 9, price: 52, label: "Sweep", color: COLORS.bear },
    { index: 11, price: 40, label: "Kembali turun", color: COLORS.blue }
  ]
})}

<h3>8. Sweep vs Breakout</h3>
<p>Breakout yang bertahan biasanya menunjukkan acceptance di luar level dan follow-through. Sweep sering ditandai penembusan yang gagal dipertahankan dan harga kembali ke dalam range.</p>
<p>Perbedaan ini baru terlihat lebih jelas setelah harga bereaksi. Jangan buru-buru memberi label pada saat candle masih berjalan.</p>

<h3>9. Inducement</h3>
<p>Inducement adalah istilah yang digunakan sebagian trader untuk menggambarkan level atau pergerakan yang dianggap menarik partisipasi sebelum harga bergerak ke area lain. Konsep ini sulit dibuktikan hanya dari chart. Gunakan dengan hati-hati.</p>

<h3>10. Liquidity Raid</h3>
<p>Liquidity Raid sering digunakan sebagai istilah untuk penembusan level yang diikuti pergerakan menjauh. Secara visual, trader mencari respons setelah level ditembus.</p>

<h3>11. Sweep + Displacement</h3>
<p>Kombinasi sweep dan displacement berlawanan arah dapat menjadi petunjuk perubahan perilaku. Contohnya, harga mengambil low sebelumnya, lalu naik kuat dan menembus swing internal.</p>

<h3>12. Sweep Tanpa Reversal</h3>
<p>Harga dapat menembus low, kembali sedikit, kemudian melanjutkan penurunan. Artinya, sweep tidak selalu menjadi titik pembalikan.</p>

<h3>13. Stop Run</h3>
<p>Stop Run adalah istilah populer untuk pergerakan yang melewati level tempat stop order diperkirakan terkumpul. Namun, wick pada chart tidak membuktikan bahwa pergerakan tersebut sengaja dilakukan untuk mengambil stop loss.</p>

<h3>14. Liquidity Draw</h3>
<p>Liquidity Draw menggambarkan level yang diperkirakan menjadi tujuan pergerakan harga karena terlihat menonjol dalam struktur. Ini merupakan hipotesis analisis, bukan prediksi pasti.</p>

<h3>15. Mapping Liquidity</h3>
<ol>
<li>Tandai swing high dan swing low utama.</li>
<li>Perhatikan equal highs dan equal lows.</li>
<li>Tandai batas range.</li>
<li>Bedakan level internal dan external.</li>
<li>Amati respons setelah level ditembus.</li>
</ol>

<h3>16. Liquidity dan Struktur</h3>
<p>Liquidity menjadi lebih berguna ketika digabungkan dengan struktur. Sweep di area penting yang diikuti displacement dan perubahan swing internal memiliki konteks lebih kuat dibandingkan sweep yang berdiri sendiri.</p>

<div class="cp-tip">
<strong>TIPS CHOKY PINKY</strong>
Harga menyentuh stop loss bukan berarti pasar harus berbalik arah. Jangan mengarang cerita dari satu kejadian. Baca kelanjutannya!
</div>

<h3>Kesimpulan Bagian 5</h3>
<p>Liquidity membantu memetakan level yang mungkin menarik perhatian pelaku pasar. Sweep bukan sinyal reversal otomatis. Tunggu respons, struktur, dan follow-through.</p>
`;

/* ============================================================
   BAGIAN 6 — ADVANCED CANDLE & CONTEXT READING
   ============================================================ */

const part6 = `
<h2>Bagian 6 — Advanced Candle &amp; Context Reading</h2>

<p>Candle adalah ringkasan pergerakan harga dalam satu periode. Setiap candle memiliki open, high, low, dan close. Candle tidak memperlihatkan identitas pembeli atau penjual, tetapi dapat membantu kita membaca hasil pergerakan harga.</p>

<h3>1. Candle dalam Konteks</h3>
<p>Candle yang sama dapat memiliki makna berbeda bergantung pada lokasinya. Bullish engulfing di tengah range tidak otomatis sama pentingnya dengan pola serupa di area struktur yang relevan.</p>

<h3>2. Body Efficiency</h3>
<p>Body Efficiency adalah cara menilai seberapa jauh harga penutupan bergerak dibandingkan rentang keseluruhan candle. Body besar dengan wick relatif pendek dapat menunjukkan perpindahan yang lebih tegas pada periode tersebut.</p>

<h3>3. Wick Rejection</h3>
<p>Wick panjang menunjukkan harga sempat bergerak ke suatu level tetapi tidak menutup di sana. Ini dapat menjadi petunjuk penolakan, tetapi perlu dikonfirmasi oleh candle berikutnya.</p>

<h3>4. Acceptance</h3>
<p>Acceptance terlihat ketika harga mampu bertahan di sekitar level dan tidak segera kembali ke area sebelumnya.</p>

<h3>5. Candle Overlap</h3>
<p>Overlap terjadi ketika rentang beberapa candle saling bertumpang tindih. Overlap yang tinggi sering terlihat saat pasar sedang konsolidasi atau kehilangan arah yang jelas.</p>

<h3>6. Failed Continuation Candle</h3>
<p>Ini adalah kondisi ketika candle mencoba melanjutkan arah sebelumnya tetapi gagal menghasilkan follow-through. Perhatikan penutupan dan candle berikutnya.</p>

<h3>7. Engulfing di Area Penting</h3>
<p>Engulfing adalah pola ketika body satu candle menutupi body candle sebelumnya menurut definisi yang digunakan. Pola ini lebih berguna jika berada di area yang relevan dan didukung struktur.</p>

<h3>8. Rejection Setelah Sweep</h3>
<p>Setelah harga melewati swing high atau low, candle rejection dapat membantu membaca apakah harga gagal bertahan di luar level. Tetap tunggu konfirmasi lanjutan.</p>

${xauChart({
  title: "Sweep dan Rejection — Konteks Lebih Penting dari Satu Candle",
  anchors: [40, 46, 43, 50, 46, 51, 47, 54, 48, 42, 38, 35],
  volatility: 1.2,
  levels: [{ price: 53, label: "High penting", color: COLORS.gold }],
  markers: [
    { index: 8, price: 54, label: "Penembusan", color: COLORS.bear },
    { index: 10, price: 38, label: "Follow-through", color: COLORS.blue }
  ]
})}

<h3>9. Expansion Setelah Compression</h3>
<p>Ketika candle yang sebelumnya rapat mulai melebar, volatilitas sedang meningkat. Perhatikan apakah ekspansi berhasil menembus struktur atau hanya bergerak di dalam range.</p>

<h3>10. Consecutive Candle Analysis</h3>
<p>Jangan membaca candle satu per satu secara terpisah. Amati rangkaian beberapa candle untuk mengetahui apakah harga bergerak konsisten, melambat, atau gagal melanjutkan arah.</p>

<h3>11. Session Close</h3>
<p>Penutupan candle dapat memberikan informasi penting, terutama pada timeframe besar. Namun, waktu penutupan candle bergantung pada zona waktu server broker dan pengaturan chart.</p>

<h3>12. High-Impact News Candle</h3>
<p>Berita ekonomi berdampak tinggi dapat menyebabkan spread melebar, volatilitas meningkat, dan pergerakan tajam. Candle saat berita tidak selalu mencerminkan arah yang stabil.</p>

<h3>13. Candle Signal vs Structure Confirmation</h3>
<p>Candle Signal adalah petunjuk dari bentuk candle. Structure Confirmation adalah bukti tambahan dari perubahan swing. Keduanya tidak sama.</p>
<p>Contohnya, bullish engulfing dapat menunjukkan respons beli, tetapi perubahan struktur baru lebih layak dinilai ketika harga mampu menembus swing yang relevan.</p>

<h3>14. Membaca Candle dengan Urutan yang Benar</h3>
<ol>
<li>Tentukan lokasi candle.</li>
<li>Periksa struktur di sekitarnya.</li>
<li>Amati body dan wick.</li>
<li>Bandingkan dengan candle sebelumnya.</li>
<li>Tunggu penutupan dan reaksi berikutnya.</li>
</ol>

<div class="cp-tip">
<strong>PESAN CHOKY PINKY</strong>
Jangan menilai satu candle seperti membaca seluruh cerita. Satu candle hanya satu bagian kecil dari perjalanan harga.
</div>

<h3>Kesimpulan Bagian 6</h3>
<p>Candle memberi informasi tentang hasil pergerakan harga. Lokasi, struktur, dan respons berikutnya menentukan bagaimana informasi tersebut ditafsirkan.</p>
`;

/* ============================================================
   BAGIAN 7 — MULTI-TIMEFRAME PRICE ACTION
   ============================================================ */

const part7 = `
<h2>Bagian 7 — Multi-Timeframe Price Action</h2>

<p>Multi-Timeframe Analysis adalah cara membaca satu instrumen dari beberapa timeframe. Tujuannya agar kamu tidak terjebak pada pergerakan kecil dan kehilangan gambaran besar.</p>

<h3>1. Mengapa Menggunakan Banyak Timeframe?</h3>
<p>Setiap timeframe memperlihatkan tingkat detail yang berbeda. W1 menunjukkan struktur lebih luas, sedangkan M5 memperlihatkan pergerakan yang lebih detail.</p>

<h3>2. Timeframe Hierarchy</h3>
<ul>
<li>W1: konteks jangka lebih luas.</li>
<li>D1: struktur harian.</li>
<li>H4: struktur menengah.</li>
<li>H1: struktur intraday.</li>
<li>M15: detail intraday.</li>
<li>M5: pengamatan pemicu eksekusi.</li>
</ul>

<h3>3. W1 dan D1 sebagai Context</h3>
<p>Mulai dari W1 dan D1 untuk menentukan arah struktur besar, swing utama, dan area harga yang perlu diperhatikan.</p>

<h3>4. H4 dan H1 sebagai Area Analysis</h3>
<p>Gunakan H4 dan H1 untuk memahami apakah harga sedang melanjutkan tren, melakukan koreksi, atau membangun range.</p>

<h3>5. M15 sebagai Intraday Structure</h3>
<p>M15 dapat membantu melihat struktur intraday lebih detail. Namun, jangan menganggap setiap perubahan M15 sebagai perubahan tren harian.</p>

<h3>6. M5 sebagai Execution Observation</h3>
<p>M5 dapat digunakan untuk mengamati detail pemicu setelah konteks dan area ditentukan. Timeframe kecil memiliki lebih banyak noise dan gerakan palsu.</p>

<h3>7. Alignment</h3>
<p>Alignment terjadi ketika beberapa timeframe menunjukkan kondisi yang searah. Contohnya W1 bullish, D1 bullish, H4 bullish, dan M15 membentuk kelanjutan bullish.</p>

<h3>8. Conflict</h3>
<p>Conflict terjadi ketika timeframe berbeda menunjukkan arah yang berbeda. Ini tidak selalu kesalahan analisis. Bisa jadi timeframe kecil sedang melakukan koreksi terhadap timeframe besar.</p>

<h3>9. HTF Liquidity</h3>
<p>HTF Liquidity adalah level high atau low penting yang terlihat pada timeframe besar. Level tersebut dapat menjadi referensi untuk memahami lokasi harga saat ini.</p>

<h3>10. LTF Confirmation</h3>
<p>LTF Confirmation adalah bukti tambahan dari timeframe lebih kecil, misalnya perubahan struktur internal atau displacement setelah harga mencapai area yang sudah ditentukan.</p>

<h3>11. Multi-Timeframe Narrative</h3>
<p>Narrative adalah rangkaian cerita yang menjelaskan hubungan antar-timeframe.</p>

<p>Contoh:</p>
<ol>
<li>W1 menunjukkan struktur bullish.</li>
<li>D1 sedang mendekati area demand.</li>
<li>H4 masih dalam koreksi bearish.</li>
<li>H1 mulai menunjukkan perlambatan penurunan.</li>
<li>M15 kemudian membentuk perubahan struktur bullish.</li>
</ol>

${xauChart({
  title: "Contoh Narasi: Koreksi pada Struktur Besar Bullish",
  anchors: [30, 37, 34, 44, 41, 52, 49, 60, 56, 64, 59, 53, 49, 52, 57, 63],
  volatility: 1.2,
  zones: [{ high: 51, low: 46, label: "Area pengamatan", color: COLORS.gold }],
  markers: [
    { index: 9, price: 64, label: "Puncak", color: COLORS.blue },
    { index: 13, price: 52, label: "Perubahan internal", color: COLORS.bull }
  ]
})}

<h3>12. Bullish dan Bearish Scenario</h3>
<p>Jangan hanya membuat satu skenario. Buat dua kemungkinan yang masuk akal.</p>

<p><strong>Bullish Scenario:</strong> harga bertahan di area penting, membentuk higher low, dan menembus swing high relevan.</p>
<p><strong>Bearish Scenario:</strong> harga gagal mempertahankan area, menembus protected low, dan membentuk lower high.</p>

<h3>13. Memilih Entry Zone Tanpa Bias</h3>
<p>Area entry harus berasal dari konteks struktur dan level yang relevan. Jangan memilih zona hanya karena kamu ingin membeli atau menjual.</p>

<h3>14. Menyelaraskan Timeframe</h3>
<ol>
<li>Baca W1 dan D1.</li>
<li>Tandai swing besar dan area penting.</li>
<li>Baca H4 dan H1 untuk memahami kondisi saat ini.</li>
<li>Gunakan M15 untuk membaca struktur intraday.</li>
<li>Gunakan M5 hanya setelah skenario dan invalidation jelas.</li>
</ol>

<h3>15. Kesalahan Multi-Timeframe</h3>
<ul>
<li>Terlalu sering berpindah timeframe sampai kehilangan rencana.</li>
<li>Menganggap timeframe kecil selalu lebih akurat.</li>
<li>Mengabaikan level penting timeframe besar.</li>
<li>Memaksakan semua timeframe harus searah.</li>
<li>Menggunakan M5 untuk membantah setiap perubahan kecil di H4.</li>
</ul>

<div class="cp-tip">
<strong>TIPS CHOKY PINKY</strong>
Jangan sampai melihat M5 membuat kamu lupa cerita besar di H4. Lihat gambaran besarnya sebelum sibuk mencari entry kecil.
</div>

<h3>Kesimpulan Bagian 7</h3>
<p>Multi-Timeframe Analysis membantu menghubungkan konteks besar dan detail kecil. Timeframe kecil membantu pengamatan, tetapi tidak boleh membuat kita melupakan struktur utama.</p>
`;

/* ============================================================
   BAGIAN 8 — EXECUTION MODEL & PROFESSIONAL TRADE MANAGEMENT
   ============================================================ */

const part8 = `
<h2>Bagian 8 — Execution Model &amp; Professional Trade Management</h2>

<p>Setelah memahami perilaku harga, struktur, momentum, zona, liquidity, dan multi-timeframe, tahap berikutnya adalah menyusun proses eksekusi yang terencana.</p>

<p>Materi ini bukan sinyal BUY atau SELL. Tujuannya adalah mengajarkan cara menyusun hipotesis, menentukan batas risiko, dan mengelola posisi secara disiplin.</p>

<h3>1. Trading Hypothesis</h3>
<p>Trading Hypothesis adalah alasan yang menjelaskan mengapa suatu skenario mungkin terjadi. Hipotesis harus memiliki dasar struktur, area, dan kondisi yang dapat membatalkannya.</p>

<p>Contoh hipotesis bullish:</p>
<ul>
<li>Struktur H4 masih bullish.</li>
<li>Harga sedang melakukan pullback.</li>
<li>Harga mendekati area demand yang telah ditandai.</li>
<li>Trader menunggu bukti respons, bukan langsung membeli.</li>
</ul>

<h3>2. Pre-Marked Zone</h3>
<p>Pre-Marked Zone adalah area yang ditentukan sebelum harga tiba di sana. Dengan begitu, trader tidak perlu membuat keputusan tergesa-gesa ketika harga sedang bergerak cepat.</p>

<h3>3. Confirmation-Based Entry</h3>
<p>Confirmation-Based Entry berarti menunggu bukti tambahan sebelum mempertimbangkan posisi. Konfirmasi dapat berupa perubahan struktur, displacement, atau respons harga yang sesuai dengan hipotesis.</p>

<h3>4. Breakout-Retest Model</h3>
<p>Model ini mengamati penembusan level, lalu menunggu harga kembali menguji area tersebut. Trader memperhatikan apakah level yang ditembus mampu bertahan sebagai area respons baru.</p>

${xauChart({
  title: "Breakout dan Retest — Simulasi",
  anchors: [35, 40, 37, 43, 40, 46, 43, 51, 56, 61, 57, 59, 64, 68],
  volatility: 1.15,
  levels: [{ price: 51, label: "Level breakout", color: COLORS.gold }],
  markers: [
    { index: 8, price: 56, label: "Breakout", color: COLORS.bull },
    { index: 10, price: 57, label: "Retest", color: COLORS.blue }
  ]
})}

<h3>5. Sweep-Displacement-Retest Model</h3>
<p>Model ini mengamati tiga hal:</p>
<ol>
<li>Harga melewati high atau low penting.</li>
<li>Harga bergerak kuat menjauh dan mengubah struktur internal.</li>
<li>Harga kembali menguji area sebelum pergerakan berikutnya.</li>
</ol>
<p>Ini adalah kerangka pengamatan, bukan pola yang selalu berhasil.</p>

<h3>6. Pullback Continuation Model</h3>
<p>Model ini mencari kelanjutan tren setelah koreksi. Syarat utamanya adalah struktur utama masih terjaga dan pullback tidak merusak batas invalidation.</p>

<h3>7. Reversal Confirmation Model</h3>
<p>Model ini mengamati kemungkinan pembalikan setelah struktur sebelumnya melemah. Perlu bukti perubahan swing, displacement, dan respons lanjutan.</p>

<h3>8. Entry Trigger</h3>
<p>Entry Trigger adalah kondisi spesifik yang harus muncul sebelum posisi dipertimbangkan. Trigger harus dapat diamati dan ditentukan sebelumnya, bukan dibuat setelah posisi dibuka.</p>

<h3>9. Invalidation</h3>
<p>Invalidation adalah kondisi yang membatalkan hipotesis. Tentukan sebelum entry agar keputusan tidak berubah hanya karena emosi.</p>

<h3>10. Structural Stop Loss</h3>
<p>Stop Loss dapat ditempatkan berdasarkan struktur yang membatalkan hipotesis. Jarak stop harus dipertimbangkan bersama ukuran posisi dan risiko yang sanggup diterima.</p>

<h3>11. Position Sizing</h3>
<p>Position Sizing adalah perhitungan ukuran posisi berdasarkan modal, batas risiko, dan jarak stop loss.</p>

<p>Rumus dasar:</p>
<p><strong>Risiko uang = Modal × Persentase risiko</strong></p>
<p><strong>Ukuran posisi = Risiko uang ÷ estimasi kerugian per unit posisi</strong></p>

<p>Perhitungan XAUUSD harus menggunakan spesifikasi kontrak broker, nilai tick, ukuran lot, mata uang akun, dan jarak stop yang berlaku. Spesifikasi setiap broker dapat berbeda.</p>

<h3>12. Risk Management</h3>
<p>Risk Management adalah pengaturan risiko sebelum transaksi. Jangan menentukan ukuran posisi hanya berdasarkan keyakinan terhadap arah harga.</p>
<ul>
<li>Tentukan batas kerugian sebelum entry.</li>
<li>Jangan memperbesar posisi untuk mengejar kerugian.</li>
<li>Jangan menggeser stop loss lebih jauh hanya karena tidak ingin rugi.</li>
<li>Perhitungkan spread, slippage, dan volatilitas.</li>
<li>Hindari menggunakan seluruh modal untuk satu transaksi.</li>
</ul>

<h3>13. Partial Close</h3>
<p>Partial Close adalah menutup sebagian posisi. Ini dapat mengurangi eksposur, tetapi juga mengubah hasil akhir transaksi. Tentukan aturannya sebelum posisi dibuka.</p>

<h3>14. Trade Management</h3>
<p>Trade Management adalah cara mengelola posisi setelah entry. Perhatikan apakah struktur masih mendukung hipotesis, apakah risiko berubah, dan apakah rencana keluar telah tercapai.</p>

<h3>15. Struktur Berubah Saat Posisi Berjalan</h3>
<p>Jika struktur berubah dan membatalkan alasan awal entry, jangan mengabaikan informasi tersebut. Ikuti rencana pengelolaan risiko yang telah ditentukan.</p>

<h3>16. Menghindari Overtrading</h3>
<p>Overtrading adalah aktivitas transaksi berlebihan yang sering muncul karena ingin selalu berada di pasar. Tidak setiap pergerakan harus ditanggapi.</p>

<h3>17. Trading Journal</h3>
<p>Trading Journal adalah catatan proses trading. Catat:</p>
<ul>
<li>Kondisi struktur sebelum entry.</li>
<li>Timeframe yang digunakan.</li>
<li>Alasan memilih area.</li>
<li>Konfirmasi yang muncul.</li>
<li>Entry, stop loss, dan rencana keluar.</li>
<li>Hasil transaksi.</li>
<li>Kesalahan dan hal yang perlu diperbaiki.</li>
</ul>

<h3>18. Contoh Kasus Lengkap XAUUSD</h3>
<p>Bayangkan XAUUSD menunjukkan struktur bullish pada H4. Harga kemudian melakukan koreksi menuju area demand yang telah ditandai.</p>

<p>Urutan pengamatan:</p>
<ol>
<li>W1 dan D1 digunakan untuk membaca konteks utama.</li>
<li>H4 menunjukkan struktur bullish yang belum rusak.</li>
<li>H1 memperlihatkan koreksi menuju area pengamatan.</li>
<li>M15 menunjukkan bahwa tekanan turun mulai melambat.</li>
<li>Trader menunggu bukti perubahan struktur internal.</li>
<li>Jika bukti muncul, trader mengevaluasi apakah rencana entry sesuai aturan.</li>
<li>Jika invalidation terjadi, hipotesis dibatalkan.</li>
</ol>

${xauChart({
  title: "Studi Kasus — Struktur Bullish, Pullback, dan Respons",
  anchors: [30, 38, 35, 45, 41, 53, 49, 60, 56, 51, 47, 49, 55, 52, 61, 67],
  volatility: 1.2,
  zones: [{ high: 51, low: 46, label: "Area pengamatan", color: COLORS.gold }],
  markers: [
    { index: 8, price: 56, label: "Puncak", color: COLORS.blue },
    { index: 10, price: 47, label: "Pullback", color: COLORS.bear },
    { index: 14, price: 61, label: "Perubahan internal", color: COLORS.bull }
  ]
})}

<h3>19. Skenario yang Membatalkan Ide Bullish</h3>
<p>Jika harga menembus protected low yang menjadi dasar hipotesis dan menunjukkan follow-through bearish, skenario bullish perlu dihentikan atau dievaluasi ulang.</p>

<h3>20. Skenario yang Membatalkan Ide Bearish</h3>
<p>Jika harga menembus protected high yang menjadi dasar hipotesis dan menunjukkan follow-through bullish, skenario bearish perlu dievaluasi ulang.</p>

<h3>21. Profesional Bukan Berarti Selalu Benar</h3>
<p>Trader yang disiplin tetap bisa mengalami kerugian. Profesionalisme bukan kemampuan menebak semua pergerakan, tetapi kemampuan mengikuti proses, membatasi risiko, dan mengevaluasi keputusan.</p>

<div class="cp-tip">
<strong>PESAN CHOKY PINKY</strong>
Tidak harus masuk di setiap pergerakan. Kehilangan peluang itu biasa, kehilangan modal karena memaksakan entry itu yang harus dihindari.
</div>

<h3>22. Checklist Sebelum Mempertimbangkan Transaksi</h3>
<ul>
<li>Apakah struktur utama sudah dibaca?</li>
<li>Apakah area pengamatan sudah ditentukan?</li>
<li>Apakah ada bukti yang mendukung hipotesis?</li>
<li>Apakah entry trigger sudah jelas?</li>
<li>Apakah invalidation sudah ditentukan?</li>
<li>Apakah ukuran posisi sesuai batas risiko?</li>
<li>Apakah ada kondisi berita atau volatilitas ekstrem?</li>
<li>Apakah transaksi sesuai rencana, bukan emosi?</li>
</ul>

<h3>Kesimpulan Bagian 8</h3>
<p>Eksekusi yang baik dimulai dari hipotesis, area, konfirmasi, invalidation, dan pengelolaan risiko. Tidak ada model entry yang selalu berhasil. Tujuan utamanya adalah membangun proses yang konsisten dan bertanggung jawab.</p>
`;

/* ============================================================
   LEVEL 12 — FINAL EXPORT
   ============================================================ */

const level12 = {
  title: "PRICE ACTION XAUUSD",

  description:
    "Kurikulum lengkap Price Action XAUUSD dari market auction, market structure, momentum, supply and demand, liquidity, candle context, multi-timeframe analysis, hingga execution model dan professional trade management.",

  lessons: [
    {
      title: "Price Behavior & Market Auction",
      content: part1
    },
    {
      title: "Advanced Market Structure",
      content: part2
    },
    {
      title: "Momentum, Displacement & Compression",
      content: part3
    },
    {
      title: "Supply, Demand & Institutional Price Zones",
      content: part4
    },
    {
      title: "Liquidity Engineering & Failed Moves",
      content: part5
    },
    {
      title: "Advanced Candle & Context Reading",
      content: part6
    },
    {
      title: "Multi-Timeframe Price Action",
      content: part7
    },
    {
      title: "Execution Model & Professional Trade Management",
      content: part8
    }
  ]
};

export default level12;
