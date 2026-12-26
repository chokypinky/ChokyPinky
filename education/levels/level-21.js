// ======================================================
// LEVEL 21 — DATA POSISI PELAKU BESAR: COT, ETF, DAN BANK SENTRAL
// ======================================================

const materi1 = `
<h2>Laporan COT: Posisi di Pasar Futures</h2>
<p><strong>Commitments of Traders (COT)</strong> diterbitkan CFTC (regulator Amerika) dan menunjukkan posisi long serta short kelompok pelaku di futures, termasuk emas COMEX.</p>
<table>
<thead><tr><th>Kelompok (Disaggregated)</th><th>Siapa</th><th>Catatan membaca</th></tr></thead>
<tbody>
<tr><td>Producer/Merchant</td><td>Penambang, pengolah, pedagang fisik</td><td>Banyak posisi lindung nilai</td></tr>
<tr><td>Swap Dealers</td><td>Bank dan dealer swap</td><td>Sering menjadi lawan posisi klien</td></tr>
<tr><td>Managed Money</td><td>Hedge fund dan pengelola dana</td><td>Paling sering dipantau untuk sentimen spekulatif</td></tr>
<tr><td>Other Reportables</td><td>Pelaku besar lain</td><td>Campuran</td></tr>
<tr><td>Nonreportable</td><td>Pelaku di bawah batas lapor</td><td>Perkiraan posisi trader kecil</td></tr>
</tbody>
</table>
<h3>Jadwal terbit</h3>
<div class="warning-note"><strong>PERUBAHAN DESEMBER 2026</strong><p>Mulai 16 Desember 2026, CFTC menerbitkan COT <strong>dua kali seminggu</strong>: data posisi Senin terbit Rabu, dan data posisi Rabu terbit Jumat, pukul 15.30 waktu New York. Sebelumnya mingguan (data Selasa, terbit Jumat). Hari libur bisa menggeser jadwal, jadi cek cftc.gov.</p></div>
<p>Dalam WIB, 15.30 New York adalah sekitar <strong>03.30</strong> hari berikutnya (musim dingin AS) atau <strong>02.30</strong> (musim panas).</p>
<p>Data COT selalu tertinggal beberapa hari. Gunakan untuk konteks, bukan sinyal entry.</p>
`;

const materi2 = `
<h2>Cara Mengolah Data COT</h2>
<div class="material-highlight"><strong>RUMUS</strong><p>Net posisi = long − short</p><p>COT Index = (net sekarang − net terendah) ÷ (net tertinggi − net terendah) × 100</p></div>
<div class="example-box"><strong>CONTOH ILUSTRASI (bukan data asli)</strong><p>Managed Money: long 160.000, short 40.000, net +120.000. Dalam 3 tahun terakhir net terendah +10.000 dan tertinggi +210.000.</p><p>COT Index = (120.000 − 10.000) ÷ 200.000 × 100 = <strong>55</strong>, artinya netral.</p></div>
<h3>Interpretasi</h3>
<ul>
<li>Di atas sekitar 80: posisi spekulatif padat di long. Tren bisa lanjut, tetapi rawan koreksi tajam bila mereka keluar.</li>
<li>Di bawah sekitar 20: posisi long tipis. Ada ruang pembeli baru.</li>
<li>Perubahan net sering lebih informatif daripada angkanya.</li>
<li>Pisahkan: net naik karena <strong>long baru</strong> atau karena <strong>short ditutup</strong>?</li>
</ul>
<p>Sejak jadwal dua kali seminggu, bandingkan laporan pada seri yang sama agar perubahan tidak salah baca.</p>
`;

const materi3 = `
<h2>Harga dan Open Interest</h2>
<p>Open interest adalah jumlah kontrak yang masih terbuka.</p>
<table>
<thead><tr><th>Harga</th><th>Open interest</th><th>Tafsiran umum</th></tr></thead>
<tbody>
<tr><td>Naik</td><td>Naik</td><td>Posisi long baru masuk; dorongan lebih sehat</td></tr>
<tr><td>Naik</td><td>Turun</td><td>Short covering; dorongan bisa cepat habis</td></tr>
<tr><td>Turun</td><td>Naik</td><td>Posisi short baru masuk</td></tr>
<tr><td>Turun</td><td>Turun</td><td>Long liquidation; tekanan bisa mereda setelah selesai</td></tr>
</tbody>
</table>
<p>Ini tafsiran, bukan hukum. Pergantian kontrak (rollover) juga bisa mengubah open interest tanpa perubahan pandangan.</p>
<h3>Latihan dan Jawaban</h3>
<div class="material-note"><p><strong>Soal 1.</strong> Harga emas naik 2%, open interest turun. Apa tafsiran utamanya?</p><details><summary>Lihat jawaban</summary><p>Kemungkinan besar penutupan posisi short. Jangan langsung menganggap ada gelombang pembeli baru.</p></details></div>
`;

const materi4 = `
<h2>Arus ETF Emas dan Pembelian Bank Sentral</h2>
<h3>ETF emas</h3>
<p>ETF emas berbasis fisik menambah kepemilikan emas saat dana masuk dan menguranginya saat investor keluar. World Gold Council (gold.org, bagian Goldhub) menerbitkan data arus dana dan tonase.</p>
<ul>
<li>Bedakan <strong>tonase</strong> (jumlah emas) dari <strong>nilai dolar</strong>: nilai bisa naik hanya karena harga naik.</li>
<li>Arus masuk beberapa bulan menunjukkan minat investasi yang menguat.</li>
<li>Harga naik tetapi tonase turun: dorongan mungkin datang dari sumber lain. Waspadai dan cari konfirmasi.</li>
</ul>
<h3>Bank sentral</h3>
<p>Pembelian emas oleh bank sentral adalah permintaan berjangka panjang. Data dilaporkan dengan jeda dan sebagian pembelian tidak segera diumumkan.</p>
<div class="warning-note"><strong>HORIZON WAKTU</strong><p>ETF dan bank sentral membantu membaca arah besar berbulan-bulan. Keduanya tidak menjawab apakah kamu harus BUY pada candle M15 hari ini.</p></div>
`;

const materi5 = `
<h2>Menyusun Bias Mingguan</h2>
<p>Gabungkan data posisi dengan materi fundamental di Level 11. Beri skor −1, 0, atau +1.</p>
<table>
<thead><tr><th>Faktor</th><th>+1 (mendukung emas)</th><th>−1 (menekan emas)</th></tr></thead>
<tbody>
<tr><td>Struktur D1/H4</td><td>Bullish</td><td>Bearish</td></tr>
<tr><td>Real yield AS</td><td>Turun</td><td>Naik</td></tr>
<tr><td>DXY</td><td>Melemah</td><td>Menguat</td></tr>
<tr><td>Managed Money</td><td>Net naik dari long baru</td><td>Net turun karena long keluar</td></tr>
<tr><td>ETF</td><td>Tonase bertambah</td><td>Tonase berkurang</td></tr>
</tbody>
</table>
<div class="material-highlight"><strong>MEMBACA SKOR</strong><p>+3 sampai +5: utamakan BUY. −2 sampai +2: netral, pilih setup terbaik saja. −3 sampai −5: utamakan SELL. Jika COT Index ekstrem, kurangi keyakinan pada arah yang sudah padat.</p></div>
<p>Ambang skor ini kerangka latihan. Catat bias tiap Senin, bandingkan dengan hasil minggu itu, lalu evaluasi setelah minimal 30 minggu.</p>
<div class="example-box"><strong>CONTOH</strong><p>Struktur +1, real yield +1, DXY 0, Managed Money −1, ETF +1. Total +2: netral cenderung bullish. BUY hanya pada setup yang memenuhi checklist, tanpa memperbesar lot.</p></div>
`;

const materi6 = `
<h2>Studi Kasus Empat Laporan</h2>
<p>Data <strong>rekaan</strong> untuk latihan membaca perubahan.</p>
<table>
<thead><tr><th>Laporan</th><th>Long</th><th>Short</th><th>Net</th><th>Harga</th><th>Bacaan</th></tr></thead>
<tbody>
<tr><td>1</td><td>150.000</td><td>50.000</td><td>100.000</td><td>Naik</td><td>Titik awal</td></tr>
<tr><td>2</td><td>165.000</td><td>48.000</td><td>117.000</td><td>Naik</td><td>Long baru: dorongan didukung pembeli</td></tr>
<tr><td>3</td><td>164.000</td><td>35.000</td><td>129.000</td><td>Naik</td><td>Net naik karena short ditutup, bukan long baru</td></tr>
<tr><td>4</td><td>140.000</td><td>36.000</td><td>104.000</td><td>Turun</td><td>Long keluar: likuidasi</td></tr>
</tbody>
</table>
<h3>Pertanyaan untuk tiap laporan</h3>
<ol>
<li>Sisi mana yang berubah paling besar?</li>
<li>Apakah arah harga sejalan?</li>
<li>Apakah posisi sudah padat (lihat COT Index)?</li>
<li>Apa yang terjadi setelah tanggal posisi, sebelum laporan terbit?</li>
</ol>
<div class="warning-note"><strong>JEDA DATA</strong><p>Saat laporan terbit, harga mungkin sudah bergerak jauh. Selalu tandai tanggal <strong>posisi</strong>, bukan hanya tanggal terbit.</p></div>
`;

const materi7 = `
<h2>Praktik: Mengambil Data dan Menghindari Jebakan</h2>
<h3>Langkah mengambil data COT</h3>
<ol>
<li>Buka cftc.gov, menu Market Reports, lalu Commitments of Traders.</li>
<li>Pilih laporan Disaggregated, bursa Commodity Exchange (COMEX), bagian GOLD.</li>
<li>Pilih satu seri (futures saja, atau futures dan opsi) dan konsisten.</li>
<li>Catat tanggal posisi, long, short, dan open interest ke spreadsheet.</li>
<li>Hitung net, perubahan net, dan COT Index.</li>
</ol>
<h3>Sumber lain</h3>
<p>Data ETF dan bank sentral ada di gold.org bagian Goldhub. Real yield AS tersedia di FRED (seri DFII10).</p>
<h3>Jebakan</h3>
<table>
<thead><tr><th>Jebakan</th><th>Perbaikan</th></tr></thead>
<tbody>
<tr><td>Short saat COT Index tinggi</td><td>Tunggu struktur berubah; posisi padat bisa bertahan lama</td></tr>
<tr><td>Mencampur dua seri laporan</td><td>Pakai satu seri</td></tr>
<tr><td>Mencari data yang mendukung posisi sendiri</td><td>Isi skor sebelum membuka chart M15</td></tr>
<tr><td>Menganggap korelasi selalu berlaku</td><td>Emas dan DXY bisa naik bersamaan</td></tr>
</tbody>
</table>
<h3>Latihan dan Jawaban</h3>
<div class="material-note"><p><strong>Soal 1.</strong> Long turun 5.000 dan short turun 20.000. Net berubah ke mana dan apa penyebabnya?</p><details><summary>Lihat jawaban</summary><p>Net naik 15.000, terutama karena penutupan short, bukan pembelian baru.</p></details></div>
`;

const level21 = {
  title: "DATA POSISI PELAKU BESAR, COT, ETF, DAN BANK SENTRAL",
  description:
    "Membaca laporan COT (termasuk jadwal baru), COT Index, open interest, arus ETF emas, pembelian bank sentral, dan bias mingguan.",
  lessons: [
    { title: "Memahami Laporan COT", content: materi1 },
    { title: "Mengolah Net Posisi dan COT Index", content: materi2 },
    { title: "Harga dan Open Interest", content: materi3 },
    { title: "ETF Emas dan Bank Sentral", content: materi4 },
    { title: "Menyusun Bias Mingguan", content: materi5 },
    { title: "Studi Kasus Membaca Perubahan Posisi", content: materi6 },
    { title: "Praktik Mengambil Data dan Jebakan", content: materi7 }
  ]
};

export default level21;
