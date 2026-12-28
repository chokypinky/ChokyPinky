// ======================================================
// LEVEL 18 — MODAL KECIL: BIAYA, AKUN CENT, DAN TAHAPAN NAIK LOT
// ======================================================

const materi1 = `
<h2>Realitas Matematika Modal Kecil</h2>
<p>Modal kecil bukan berarti risikonya kecil. Masalah utamanya adalah <strong>ukuran transaksi terkecil</strong>: lot tidak bisa dipecah sesukamu, sehingga risiko minimum setiap entry sudah ditentukan oleh jarak Stop Loss.</p>
<h3>Rumus dasar XAUUSD (akun standar)</h3>
<div class="material-highlight"><strong>RUMUS</strong><p>Risiko (Rp) = (SL dalam pips ÷ 10) × (lot ÷ 0,01) × kurs USD/IDR</p><p>Di website ini: lot 0,01 dengan 10 pips (pergerakan harga $1,00; pada broker 2 desimal = 100 poin, pada broker 3 desimal = 1.000 poin) = 1 USD.</p></div>
<p>Contoh berikut memakai kurs ilustrasi Rp18.440.</p>
<table>
<thead><tr><th>Jarak SL</th><th>Risiko lot 0,01</th><th>% dari Rp2 juta</th><th>Modal agar risikonya 1%</th></tr></thead>
<tbody>
<tr><td>10 pips</td><td>Rp18.440</td><td>0,9%</td><td>Rp1.844.000</td></tr>
<tr><td>20 pips</td><td>Rp36.880</td><td>1,8%</td><td>Rp3.688.000</td></tr>
<tr><td>30 pips</td><td>Rp55.320</td><td>2,8%</td><td>Rp5.532.000</td></tr>
<tr><td>50 pips</td><td>Rp92.200</td><td>4,6%</td><td>Rp9.220.000</td></tr>
<tr><td>100 pips</td><td>Rp184.400</td><td>9,2%</td><td>Rp18.440.000</td></tr>
</tbody>
</table>
<h3>Apa artinya untuk keputusanmu?</h3>
<ul>
<li>SL ditentukan oleh <strong>struktur market</strong> (di mana analisismu terbukti salah), bukan oleh isi dompet.</li>
<li>Kalau SL yang benar terlalu mahal, jawabannya adalah <strong>lewati setup itu</strong>, bukan mempersempit SL.</li>
<li>SL yang dipaksa sempit lebih sering tersentuh gerakan acak, sehingga win rate turun.</li>
</ul>
<div class="warning-note"><strong>KESALAHAN UMUM</strong><p>Berpikir "lot 0,01 pasti aman". Pada modal Rp2 juta, lot 0,01 dengan SL 100 pips mempertaruhkan hampir sepersepuluh akun dalam satu klik.</p></div>
<h3>Latihan dan Jawaban</h3>
<div class="material-note"><p><strong>Soal 1.</strong> Modal Rp3.000.000, batas risiko 1%, kurs Rp18.440. Berapa SL maksimal pada lot 0,01?</p><details><summary>Lihat jawaban</summary><p>Batas risiko Rp30.000. Per 10 pips = Rp18.440, jadi SL maksimal = 30.000 ÷ 18.440 × 10 = 16,2 pips.</p></details></div>
<div class="material-note"><p><strong>Soal 2.</strong> Setup butuh SL 40 pips. Berapa modal minimal agar lot 0,01 tetap berisiko 1%?</p><details><summary>Lihat jawaban</summary><p>40 pips = 4 × Rp18.440 = Rp73.760. Modal minimal = Rp73.760 × 100 = Rp7.376.000.</p></details></div>
`;

const materi2 = `
<h2>Biaya Spread dan Slippage terhadap SL Pendek</h2>
<p>Semakin pendek SL, semakin besar porsi biaya terhadap risikomu. Ukur biaya dalam satuan <strong>R</strong> (1R = jarak SL).</p>
<div class="material-highlight"><strong>RUMUS</strong><p>Biaya dalam R = (spread + slippage) ÷ SL</p><p>Win rate impas = (1 + biaya R) ÷ (RR + 1)</p></div>
<p>Pada model ini, saat rugi kamu kehilangan 1R ditambah biaya, dan saat menang kamu menerima RR dikurangi biaya.</p>
<p>Ilustrasi dengan total biaya 2,5 pips. <strong>Cek spread asli brokermu</strong>, karena berbeda antar akun dan jam.</p>
<table>
<thead><tr><th>SL</th><th>Biaya</th><th>Impas RR 1:1,5</th><th>Impas RR 1:2</th><th>Impas RR 1:3</th></tr></thead>
<tbody>
<tr><td>Tanpa biaya</td><td>0R</td><td>40%</td><td>33,3%</td><td>25%</td></tr>
<tr><td>10 pips</td><td>0,25R</td><td>50%</td><td>41,7%</td><td>31,2%</td></tr>
<tr><td>20 pips</td><td>0,125R</td><td>45%</td><td>37,5%</td><td>28,1%</td></tr>
<tr><td>50 pips</td><td>0,05R</td><td>42%</td><td>35%</td><td>26,2%</td></tr>
</tbody>
</table>
<div class="example-box"><strong>STUDI KASUS</strong><p>Dua trader sama-sama punya win rate 40% dan RR 1:2. Trader A memakai SL 10 pips, trader B memakai SL 50 pips.</p><p>A: 0,40 × 1,75R − 0,60 × 1,25R = <strong>−0,05R</strong> per trade.</p><p>B: 0,40 × 1,95R − 0,60 × 1,05R = <strong>+0,15R</strong> per trade.</p><p>Win rate dan RR di kertas sama, tetapi hasilnya berlawanan.</p></div>
<h3>Cara mengurangi beban biaya</h3>
<ul>
<li>Catat spread saat entry di jurnal selama 30 transaksi, lalu hitung rata-ratanya.</li>
<li>Hindari beberapa menit di sekitar rilis data besar dan pergantian hari, saat spread cenderung melebar.</li>
<li>Jangan memakai setup dengan biaya di atas 0,15R tanpa bukti dari data bahwa ia tetap untung.</li>
</ul>
<h3>Latihan dan Jawaban</h3>
<div class="material-note"><p><strong>Soal 1.</strong> Spread 3 pips, SL 15 pips, RR 1:2. Berapa win rate impas?</p><details><summary>Lihat jawaban</summary><p>Biaya = 3 ÷ 15 = 0,2R. Impas = (1 + 0,2) ÷ 3 = 40%.</p></details></div>
`;

const materi3 = `
<h2>Akun Cent: Memperkecil Satuan Risiko</h2>
<p>Pada akun cent, saldo ditampilkan dalam sen dan nilai kontraknya lebih kecil. Umumnya 1 lot cent bernilai sekitar 1/100 lot standar, <strong>tetapi ini berbeda antar broker</strong>. Pastikan lewat spesifikasi kontrak sebelum menghitung.</p>
<h3>Simulasi (asumsi 1/100 lot standar)</h3>
<table>
<thead><tr><th>SL</th><th>Risiko per 0,01 lot cent</th><th>Lot cent maksimal untuk risiko Rp20.000</th></tr></thead>
<tbody>
<tr><td>20 pips</td><td>± Rp369</td><td>0,54</td></tr>
<tr><td>50 pips</td><td>± Rp922</td><td>0,21</td></tr>
<tr><td>100 pips</td><td>± Rp1.844</td><td>0,10</td></tr>
</tbody>
</table>
<p>Dengan satuan sekecil ini, SL bisa mengikuti struktur market dan ukuran lot yang menyesuaikan.</p>
<h3>Mencatat akun cent di website ini</h3>
<p>Kalkulator dan jurnal menghitung dengan lot standar. Jika memakai akun cent, masukkan <strong>lot cent dibagi 100</strong>. Contoh: 0,21 lot cent ditulis 0.0021 di journal-data.js. Kolom LOT di tabel jurnal membulatkan dua desimal, jadi tulis lot cent aslinya di catatan.</p>
<h3>Daftar periksa sebelum memilih broker</h3>
<ul>
<li>Terdaftar di regulator yang bisa diverifikasi (di Indonesia, cek daftar resmi Bappebti/OJK).</li>
<li>Ukuran kontrak, lot minimum, spread, komisi, dan swap tertulis jelas.</li>
<li>Syarat penarikan dana jelas. Uji dengan penarikan kecil.</li>
<li>Waspadai bonus yang mengunci dana dengan syarat volume.</li>
</ul>
<div class="tip-box"><strong>TIPS</strong><p>Akun cent melatih eksekusi dengan uang asli, tetapi emosi pada nominal kecil bisa berbeda dari nominal besar. Naikkan ukuran bertahap.</p></div>
`;

const materi4 = `
<h2>Tahapan Naik Lot Berdasarkan Data</h2>
<p>Lot naik karena <strong>modal dan data</strong> sudah mendukung, bukan karena habis menang.</p>
<h3>Syarat naik tahap</h3>
<table>
<thead><tr><th>Syarat</th><th>Ukuran</th></tr></thead>
<tbody>
<tr><td>Sampel</td><td>Minimal 50 transaksi pada setup yang sama</td></tr>
<tr><td>Expectancy</td><td>Positif setelah semua biaya</td></tr>
<tr><td>Drawdown</td><td>Di bawah 10%</td></tr>
<tr><td>Disiplin</td><td>Minimal 90% transaksi sesuai aturan</td></tr>
<tr><td>Modal</td><td>Risiko lot baru dengan SL rata-rata masih di batas %</td></tr>
</tbody>
</table>
<h3>Aturan turun tahap</h3>
<p>Tentukan sebelum trading: jika drawdown menyentuh 7%, lot diturunkan satu tahap sampai saldo mencapai puncak baru. Jika 10%, berhenti dan evaluasi.</p>
<h3>Tangga lot dengan risiko 1% (kurs Rp18.440)</h3>
<table>
<thead><tr><th>Lot standar</th><th>SL 10 pips</th><th>SL 20 pips</th><th>SL 50 pips</th></tr></thead>
<tbody>
<tr><td>0,01</td><td>Rp1,84 juta</td><td>Rp3,69 juta</td><td>Rp9,22 juta</td></tr>
<tr><td>0,02</td><td>Rp3,69 juta</td><td>Rp7,38 juta</td><td>Rp18,44 juta</td></tr>
<tr><td>0,05</td><td>Rp9,22 juta</td><td>Rp18,44 juta</td><td>Rp46,1 juta</td></tr>
<tr><td>0,10</td><td>Rp18,44 juta</td><td>Rp36,88 juta</td><td>Rp92,2 juta</td></tr>
</tbody>
</table>
<p>Angka di tabel adalah modal minimum. Kurs berubah, jadi gunakan kalkulator di dashboard sebagai acuan terbaru.</p>
<h3>Deposit bertahap bukan hasil trading</h3>
<p>Menambah modal bulanan bisa mempercepat akses ke ukuran lot yang sehat. Catat sebagai deposit, supaya performa trading tidak tercampur dengan uang tambahan.</p>
`;

const materi5 = `
<h2>Menilai Target Besar dengan Jujur</h2>
<p>Target Rp2 juta menjadi Rp112 juta dalam 260 hari berarti saldo 56 kali lipat, atau sekitar 1,56% majemuk setiap hari.</p>
<h3>Berapa transaksi yang dibutuhkan?</h3>
<p>Andaikan sistemmu bagus: win rate 40%, RR 1:2, tanpa biaya, risiko 1%. Expectancy +0,2R, atau pertumbuhan majemuk sekitar 0,19% per transaksi. Untuk mencapai 56 kali lipat diperlukan rata-rata <strong>sekitar 8 transaksi berkualitas setiap hari</strong>.</p>
<p>Menaikkan risiko agar transaksinya cukup sedikit akan memperbesar drawdown secara drastis (lihat Level 19, simulasi Monte Carlo).</p>
<h3>Gunakan tiga lapis target</h3>
<table>
<thead><tr><th>Lapis</th><th>Isi</th><th>Dikendalikan olehmu?</th></tr></thead>
<tbody>
<tr><td>Proses</td><td>Ikut checklist, risiko tepat, jurnal lengkap</td><td>Ya, sepenuhnya</td></tr>
<tr><td>Kinerja</td><td>Expectancy dan drawdown per 50 transaksi</td><td>Sebagian</td></tr>
<tr><td>Hasil</td><td>Saldo akhir tahun</td><td>Tidak langsung</td></tr>
</tbody>
</table>
<p>Ilustrasi hasil majemuk 260 transaksi dengan pertumbuhan rata-rata tetap: 0,1% menjadi 1,30 kali, 0,2% menjadi 1,68 kali, dan 0,5% menjadi 3,66 kali. Pertumbuhan seperti ini pun tidak dijamin.</p>
<div class="warning-note"><strong>PENTING</strong><p>Jika tertinggal dari target, jangan menambah lot. Persentase wajib yang membesar adalah sinyal untuk meninjau target, bukan perintah mengambil risiko lebih besar.</p></div>
<h3>Latihan dan Jawaban</h3>
<div class="material-note"><p><strong>Soal 1.</strong> Kamu tertinggal Rp500.000 dari rencana. Apa tindakan yang benar?</p><details><summary>Lihat jawaban</summary><p>Tetap pada risiko yang sudah ditetapkan, periksa kepatuhan dan kualitas setup, lalu sesuaikan target bila perlu.</p></details></div>
`;

const materi6 = `
<h2>Studi Kasus: Satu Minggu dengan Rp2 Juta</h2>
<p>Simulasi ini memakai lot 0,01, kurs ilustrasi Rp18.440, dan hasil pips yang <strong>sudah bersih dari biaya</strong>. Angkanya rekaan untuk latihan.</p>
<table>
<thead><tr><th>#</th><th>Hasil</th><th>Rupiah</th><th>Saldo</th></tr></thead>
<tbody>
<tr><td>1</td><td>+20 pips</td><td>+36.880</td><td>2.036.880</td></tr>
<tr><td>2</td><td>−10 pips</td><td>−18.440</td><td>2.018.440</td></tr>
<tr><td>3</td><td>−10 pips</td><td>−18.440</td><td>2.000.000</td></tr>
<tr><td>4</td><td>+25 pips</td><td>+46.100</td><td>2.046.100</td></tr>
<tr><td>5</td><td>−10 pips</td><td>−18.440</td><td>2.027.660</td></tr>
<tr><td>6</td><td>+15 pips</td><td>+27.660</td><td>2.055.320</td></tr>
<tr><td>7</td><td>−10 pips</td><td>−18.440</td><td>2.036.880</td></tr>
<tr><td>8</td><td>−10 pips</td><td>−18.440</td><td>2.018.440</td></tr>
</tbody>
</table>
<h3>Bedah hasilnya</h3>
<ul>
<li>Win rate 3 dari 8 = 37,5%. Total +10 pips atau +Rp18.440 (+0,9%).</li>
<li>Rata-rata menang 20 pips, rata-rata rugi 10 pips: RR 1:2.</li>
<li>Akun tetap untung walau kalah lebih sering, tetapi selisihnya tipis. Satu rugi 20 pips tambahan sudah menghapus seluruh hasil minggu itu.</li>
<li>Delapan transaksi belum cukup untuk menilai sistem.</li>
</ul>
<h3>Review akhir minggu</h3>
<ol>
<li>Apakah setiap SL berada di titik invalidasi, atau dipaksa 10 pips agar risikonya muat?</li>
<li>Berapa transaksi yang tidak sesuai checklist?</li>
<li>Berapa rata-rata spread yang dibayar?</li>
<li>Satu kebiasaan apa yang diperbaiki minggu depan?</li>
</ol>
`;

const materi7 = `
<h2>Rencana Latihan 30 Hari untuk Modal Kecil</h2>
<table>
<thead><tr><th>Tahap</th><th>Hari</th><th>Tugas</th><th>Lulus bila</th></tr></thead>
<tbody>
<tr><td>Ukur</td><td>1–5</td><td>Catat spread, lot minimum, dan SL yang dibutuhkan setup</td><td>Tahu risiko nyata tiap setup dalam %</td></tr>
<tr><td>Saring</td><td>6–10</td><td>Coret setup yang risikonya di atas batas</td><td>Daftar setup yang layak tersedia</td></tr>
<tr><td>Uji</td><td>11–25</td><td>Demo atau akun cent, aturan tidak diubah</td><td>Kepatuhan minimal 90%</td></tr>
<tr><td>Nilai</td><td>26–30</td><td>Hitung expectancy setelah biaya dan drawdown</td><td>Keputusan tertulis: lanjut, perbaiki, atau berhenti</td></tr>
</tbody>
</table>
<p>30 hari menguji <strong>kebiasaan</strong>, belum membuktikan keunggulan sistem. Untuk itu lihat ukuran sampel di Level 19.</p>
<h3>Kartu keputusan sebelum entry</h3>
<ol>
<li>Di mana ide ini salah? (SL)</li>
<li>Berapa rupiah risikonya? (kalkulator)</li>
<li>Apakah masih di bawah batas per transaksi dan batas harian?</li>
<li>Apakah potensi setelah biaya minimal 1,5R?</li>
<li>Jika salah satu jawabannya tidak: tidak entry.</li>
</ol>
`;

const level18 = {
  title: "MODAL KECIL, BIAYA, AKUN CENT, DAN TAHAPAN NAIK LOT",
  description:
    "Matematika risiko pada modal kecil, pengaruh spread terhadap SL pendek, akun cent, tangga lot berbasis data, dan cara menilai target besar secara jujur.",
  lessons: [
    { title: "Realitas Matematika Modal Kecil", content: materi1 },
    { title: "Biaya Spread dan Slippage terhadap SL Pendek", content: materi2 },
    { title: "Akun Cent dan Ukuran Kontrak", content: materi3 },
    { title: "Tahapan Naik Lot Berdasarkan Data", content: materi4 },
    { title: "Menilai Target Besar dengan Jujur", content: materi5 },
    { title: "Studi Kasus Satu Minggu Modal Kecil", content: materi6 },
    { title: "Rencana Latihan 30 Hari", content: materi7 }
  ]
};

export default level18;
