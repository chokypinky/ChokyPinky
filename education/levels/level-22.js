// ======================================================
// LEVEL 22 — FIBONACCI MENDALAM: RETRACEMENT, EXTENSION, DAN CONFLUENCE
// ======================================================

const materi1 = `
<h2>Dasar yang Benar Sebelum Menarik Fibonacci</h2>
<p>Fibonacci adalah alat ukur <strong>seberapa dalam koreksi</strong> dan <strong>proyeksi lanjutan</strong>. Ia bukan penentu arah.</p>
<ol>
<li>Pastikan ada impuls jelas yang menembus struktur (BOS).</li>
<li>Uptrend: tarik dari swing low ke swing high. Downtrend: dari swing high ke swing low.</li>
<li>Tetapkan aturan swing, misalnya swing sah bila diapit minimal 2 candle lebih rendah/tinggi di kiri dan kanan.</li>
<li>Gunakan sumbu (wick) atau body secara konsisten.</li>
</ol>
<svg viewBox="0 0 520 280" style="width:100%;height:auto;background:#10131a;border:1px solid #252a35;border-radius:10px;margin:14px 0;" role="img" aria-label="Ilustrasi Fibonacci"><line x1="20" x2="400" y1="30" y2="30" stroke="#a78bfa" stroke-width="1" stroke-dasharray="4 4" opacity="0.6"/><text x="408" y="34" font-size="10" fill="#a78bfa">200%</text><line x1="20" x2="400" y1="72" y2="72" stroke="#a78bfa" stroke-width="1" stroke-dasharray="4 4" opacity="0.6"/><text x="408" y="76" font-size="10" fill="#a78bfa">161,8%</text><line x1="20" x2="400" y1="110" y2="110" stroke="#a78bfa" stroke-width="1" stroke-dasharray="4 4" opacity="0.6"/><text x="408" y="114" font-size="10" fill="#a78bfa">127,2%</text><line x1="20" x2="400" y1="140" y2="140" stroke="#d9dee8" stroke-width="1" stroke-dasharray="4 4" opacity="0.6"/><text x="408" y="144" font-size="10" fill="#d9dee8">0% (high)</text><line x1="20" x2="400" y1="182" y2="182" stroke="#8b93a3" stroke-width="1" stroke-dasharray="4 4" opacity="0.6"/><text x="408" y="186" font-size="10" fill="#8b93a3">38,2%</text><line x1="20" x2="400" y1="195" y2="195" stroke="#8b93a3" stroke-width="1" stroke-dasharray="4 4" opacity="0.6"/><text x="408" y="199" font-size="10" fill="#8b93a3">50%</text><line x1="20" x2="400" y1="208" y2="208" stroke="#d7ad62" stroke-width="1" stroke-dasharray="4 4" opacity="0.6"/><text x="408" y="212" font-size="10" fill="#d7ad62">61,8%</text><line x1="20" x2="400" y1="226" y2="226" stroke="#d7ad62" stroke-width="1" stroke-dasharray="4 4" opacity="0.6"/><text x="408" y="230" font-size="10" fill="#d7ad62">78,6%</text><line x1="20" x2="400" y1="250" y2="250" stroke="#d9dee8" stroke-width="1" stroke-dasharray="4 4" opacity="0.6"/><text x="408" y="254" font-size="10" fill="#d9dee8">100% (low)</text><polyline fill="none" stroke="#16c784" stroke-width="2.5" points="30,250 130,140 200,208 300,109 330,136 390,72"/></svg><p class="chart-note">Simulasi: swing 3.600 ke 3.650. Bukan data pasar.</p>
<div class="warning-note"><strong>HINDARI</strong><p>Memindah-mindah titik tarik sampai garisnya "pas" dengan harga. Itu mencocokkan setelah kejadian dan membuat backtest tampak palsu bagus.</p></div>
`;

const materi2 = `
<h2>Retracement dan Extension</h2>
<div class="material-highlight"><strong>RUMUS (uptrend)</strong><p>Level retracement = High − (High − Low) × rasio</p><p>Level extension = Low + (High − Low) × rasio</p></div>
<h3>Contoh: Low 3.600, High 3.650</h3>
<table>
<thead><tr><th>Retracement</th><th>Harga</th><th>Catatan</th></tr></thead>
<tbody>
<tr><td>23,6%</td><td>3.638,2</td><td>Koreksi sangat dangkal</td></tr>
<tr><td>38,2%</td><td>3.630,9</td><td>Umum pada tren kuat</td></tr>
<tr><td>50%</td><td>3.625,0</td><td>Titik tengah; bukan rasio Fibonacci</td></tr>
<tr><td>61,8%</td><td>3.619,1</td><td>Paling banyak dipantau</td></tr>
<tr><td>78,6%</td><td>3.610,7</td><td>Dalam; struktur mulai dipertanyakan</td></tr>
</tbody>
</table>
<table>
<thead><tr><th>Extension</th><th>Harga</th><th>Kegunaan</th></tr></thead>
<tbody>
<tr><td>127,2%</td><td>3.663,6</td><td>Target pertama</td></tr>
<tr><td>161,8%</td><td>3.680,9</td><td>Target lanjutan</td></tr>
<tr><td>200%</td><td>3.700,0</td><td>Tren sangat kuat</td></tr>
</tbody>
</table>
<p>Di atas High 3.650 ada likuiditas. Ambil sebagian profit dengan mempertimbangkan struktur, tidak hanya angka extension.</p>
`;

const materi3 = `
<h2>Confluence: Menggabungkan Alasan yang Berbeda</h2>
<p>Level Fibonacci menjadi lebih layak dipantau bila bertemu dengan alasan lain yang <strong>sumbernya berbeda</strong>.</p>
<table>
<thead><tr><th>Faktor</th><th>Contoh</th><th>Skor</th></tr></thead>
<tbody>
<tr><td>Tren H4/D1 searah</td><td>Struktur bullish</td><td>Wajib</td></tr>
<tr><td>Zona 50% sampai 78,6%</td><td>Discount dari impuls</td><td>1</td></tr>
<tr><td>Struktur</td><td>Bekas resistance jadi support</td><td>1</td></tr>
<tr><td>Imbalance / demand</td><td>FVG di area yang sama</td><td>1</td></tr>
<tr><td>Volume</td><td>POC, HVN, atau VWAP</td><td>1</td></tr>
<tr><td>Likuiditas</td><td>Sweep low kecil sebelum berbalik</td><td>1</td></tr>
</tbody>
</table>
<p>Aturan latihan: entry hanya bila skor minimal 3. Tiga indikator yang menghitung hal yang sama tidak dihitung tiga.</p>
<h3>Fibonacci dua kaki</h3>
<p>Bila retracement impuls besar dan extension impuls kecil jatuh di harga berdekatan, tandai sebagai zona cluster. Jangan memaksa mencari sampai ada.</p>
`;

const materi4 = `
<h2>Entry, Stop Loss, dan Invalidasi</h2>
<ol>
<li><strong>Tunggu</strong> harga masuk zona.</li>
<li><strong>Konfirmasi</strong> di timeframe kecil: perubahan struktur (CHoCH/MSS) atau candle penolakan yang tutup.</li>
<li><strong>SL</strong> di bawah titik yang membatalkan ide, biasanya di bawah swing low impuls atau low penolakan, ditambah ruang spread.</li>
<li><strong>Hitung lot</strong> dari SL memakai kalkulator. Jika lot 0,01 pun melampaui batas, lewati.</li>
</ol>
<div class="example-box"><strong>STUDI KASUS SIMULASI</strong><p>Zona 61,8% di 3.619,1. Harga menyapu 3.617, M5 menembus high kecil, entry 3.620, SL 3.615,5.</p><p>Risiko 4,5 dolar. Target 3.650 = 30 dolar (RR 1:6,7). Target 127,2% 3.663,6 lebih jauh lagi. RR tinggi di kertas tidak berarti peluang tinggi, jadi catat hasil nyatanya.</p><p>Catatan: 45 pips pada lot 0,01 sekitar Rp83 ribu (kurs ilustrasi Rp18.440), jauh di atas 1% dari modal Rp2 juta.</p></div>
<h3>Kapan ide batal?</h3>
<ul>
<li>Candle H1 tutup di bawah swing low impuls.</li>
<li>Harga sudah mencapai target sebelum menyentuh entry.</li>
<li>Rilis berita besar segera terjadi.</li>
</ul>
`;

const materi5 = `
<h2>Menguji Apakah Fibonacci Benar Membantumu</h2>
<p>Banyak pelaku memantau level yang sama, tetapi bukti bahwa rasio tertentu secara konsisten lebih baik dari level acak tidak kuat. Buktikan pada datamu.</p>
<h3>Protokol backtest</h3>
<ol>
<li>Tulis aturan swing, zona, konfirmasi, SL, dan target sebelum melihat hasil.</li>
<li>Kumpulkan minimal 100 sinyal, termasuk yang gagal dan tidak tersentuh.</li>
<li>Bandingkan dengan versi tanpa Fibonacci (misalnya entry di zona struktur saja).</li>
<li>Pisahkan sebagian data untuk uji ulang (out-of-sample).</li>
</ol>
<table>
<thead><tr><th>Kedalaman entry</th><th>Jumlah sinyal</th><th>Win rate</th><th>Rata-rata R</th></tr></thead>
<tbody>
<tr><td>38,2%</td><td>isi</td><td>isi</td><td>isi</td></tr>
<tr><td>50%</td><td>isi</td><td>isi</td><td>isi</td></tr>
<tr><td>61,8%</td><td>isi</td><td>isi</td><td>isi</td></tr>
<tr><td>78,6%</td><td>isi</td><td>isi</td><td>isi</td></tr>
</tbody>
</table>
<h3>Latihan dan Jawaban</h3>
<div class="material-note"><p><strong>Soal 1.</strong> Low 4.000, High 4.080. Berapa level 61,8% dan extension 127,2%?</p><details><summary>Lihat jawaban</summary><p>Range 80. 61,8%: 4.080 − 49,44 = 4.030,56. Extension 127,2%: 4.000 + 101,76 = 4.101,76.</p></details></div>
<div class="material-note"><p><strong>Soal 2.</strong> Harga masuk 61,8% tetapi tren D1 bearish. Entry BUY?</p><details><summary>Lihat jawaban</summary><p>Tidak sesuai aturan, karena tren searah adalah syarat wajib.</p></details></div>
`;

const materi6 = `
<h2>Fibonacci pada Downtrend dan Studi Kasus Gagal</h2>
<p>Pada downtrend, tarik dari swing high ke swing low. Retracement dihitung <strong>ke atas</strong> dari low.</p>
<div class="material-highlight"><strong>RUMUS (downtrend)</strong><p>Retracement = Low + (High − Low) × rasio</p><p>Extension = High − (High − Low) × rasio</p></div>
<h3>Contoh: High 4.100, Low 4.040</h3>
<table>
<thead><tr><th>Level</th><th>Harga</th></tr></thead>
<tbody>
<tr><td>38,2%</td><td>4.062,92</td></tr>
<tr><td>50%</td><td>4.070,00</td></tr>
<tr><td>61,8%</td><td>4.077,08</td></tr>
<tr><td>78,6%</td><td>4.087,16</td></tr>
<tr><td>Extension 127,2%</td><td>4.023,68</td></tr>
<tr><td>Extension 161,8%</td><td>4.002,92</td></tr>
</tbody>
</table>
<div class="example-box"><strong>SKENARIO GAGAL</strong><p>Harga naik ke 4.077, muncul candle penolakan, SELL dengan SL 4.081. Harga menembus, lalu H1 close di 4.104, di atas swing high. Kerugian 1R diterima dan ide dibatalkan.</p><p>Yang <strong>tidak</strong> dilakukan: menambah posisi di 78,6%, menggeser SL, atau menarik ulang Fibonacci supaya analisis tampak masih benar.</p></div>
<h3>Tanda koreksi yang terlalu kuat</h3>
<ul>
<li>Candle koreksi sebesar atau lebih besar dari candle impuls.</li>
<li>Struktur timeframe kecil terus membentuk high lebih tinggi di zona.</li>
<li>Tidak ada reaksi sama sekali di area confluence.</li>
</ul>
`;

const materi7 = `
<h2>Fibonacci Multi-Timeframe</h2>
<table>
<thead><tr><th>Timeframe</th><th>Tugas</th><th>Keputusan</th></tr></thead>
<tbody>
<tr><td>D1</td><td>Arah dan impuls utama</td><td>Hanya cari BUY atau SELL</td></tr>
<tr><td>H1</td><td>Zona retracement dan confluence</td><td>Di mana menunggu</td></tr>
<tr><td>M5</td><td>Perubahan struktur</td><td>Kapan entry dan di mana SL</td></tr>
</tbody>
</table>
<h3>Urutan kerja</h3>
<ol>
<li>Tandai impuls D1 dan zona 50% sampai 78,6%.</li>
<li>Di H1, cari struktur atau imbalance di dalam zona itu.</li>
<li>Pasang alert. Jangan menatap chart tanpa rencana.</li>
<li>Saat harga tiba, tunggu konfirmasi M5 yang sudah tutup.</li>
<li>Hitung risiko. Catat hasil, termasuk sinyal yang dilewati.</li>
</ol>
<p>Jika timeframe saling bertentangan, ikuti aturan yang sudah ditulis sebelumnya. Tidak entry juga merupakan keputusan.</p>
<h3>Latihan dan Jawaban</h3>
<div class="material-note"><p><strong>Soal 1.</strong> High 4.200, Low 4.150 pada downtrend. Di mana retracement 61,8%?</p><details><summary>Lihat jawaban</summary><p>4.150 + 50 × 0,618 = 4.180,90.</p></details></div>
`;

const level22 = {
  title: "FIBONACCI MENDALAM: RETRACEMENT, EXTENSION, DAN CONFLUENCE",
  description:
    "Cara menarik Fibonacci yang konsisten, retracement, extension, confluence, invalidasi, dan cara menguji apakah alat ini benar membantu.",
  lessons: [
    { title: "Menarik Fibonacci dengan Benar", content: materi1 },
    { title: "Retracement dan Extension", content: materi2 },
    { title: "Confluence", content: materi3 },
    { title: "Entry, Stop Loss, dan Invalidasi", content: materi4 },
    { title: "Menguji Fibonacci dengan Data", content: materi5 },
    { title: "Downtrend dan Studi Kasus Gagal", content: materi6 },
    { title: "Fibonacci Multi-Timeframe", content: materi7 }
  ]
};

export default level22;
