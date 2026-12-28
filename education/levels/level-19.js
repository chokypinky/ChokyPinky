// ======================================================
// LEVEL 19 — STATISTIK LANJUTAN DAN MONTE CARLO
// ======================================================

const materi1 = `
<h2>Expectancy dan Variasi Hasil</h2>
<p>Level 5 sudah mengenalkan expectancy. Di sini kita bahas hal yang sering terlewat: <strong>seberapa jauh hasil nyata bisa menyimpang</strong> dari rata-rata.</p>
<div class="material-highlight"><strong>RUMUS</strong><p>Expectancy (R) = WR × rata-rata menang (R) − (1 − WR) × rata-rata rugi (R)</p><p>Ukur setiap transaksi dalam R, bukan Rupiah, supaya lot berbeda tetap bisa dibandingkan.</p></div>
<h3>Simpangan baku</h3>
<p>Dua sistem bisa sama-sama +0,2R tetapi terasa sangat berbeda.</p>
<table>
<thead><tr><th>Sistem</th><th>Win rate</th><th>RR</th><th>Expectancy</th><th>Simpangan baku</th><th>Sifat</th></tr></thead>
<tbody>
<tr><td>A</td><td>60%</td><td>1:1</td><td>+0,2R</td><td>± 0,98R</td><td>Lebih tenang</td></tr>
<tr><td>B</td><td>40%</td><td>1:2</td><td>+0,2R</td><td>± 1,47R</td><td>Rugi beruntun lebih sering</td></tr>
<tr><td>C</td><td>20%</td><td>1:5</td><td>+0,2R</td><td>± 2,40R</td><td>Sangat bergantung pada sedikit kemenangan</td></tr>
</tbody>
</table>
<h3>Kapan hasil bisa disebut bukan kebetulan?</h3>
<p>Aturan praktis: hitung t = rata-rata R ÷ (simpangan baku ÷ √n). Nilai di bawah sekitar 2 berarti data belum cukup kuat.</p>
<div class="example-box"><strong>CONTOH</strong><p>Sistem B, 100 transaksi: t = 0,2 ÷ (1,47 ÷ 10) = 1,36. Belum meyakinkan.</p><p>Untuk mencapai t = 2 dibutuhkan sekitar (2 × 1,47 ÷ 0,2)² ≈ <strong>216 transaksi</strong>.</p></div>
<div class="warning-note"><strong>CATATAN</strong><p>Uji ini menganggap transaksi saling bebas dan aturannya tidak berubah. Jika kamu mengubah strategi di tengah jalan, hitungan sampel mulai dari awal.</p></div>
`;

const materi2 = `
<h2>Berapa Transaksi agar Win Rate Bisa Dipercaya?</h2>
<p>Win rate dari jurnal hanyalah perkiraan. Gunakan <strong>rentang keyakinan 95%</strong> (metode Wilson) untuk melihat ketidakpastiannya.</p>
<table>
<thead><tr><th>Jumlah transaksi</th><th>Win rate tercatat</th><th>Rentang yang masuk akal</th></tr></thead>
<tbody>
<tr><td>20</td><td>55%</td><td>34% – 74%</td></tr>
<tr><td>50</td><td>± 55%</td><td>42% – 69%</td></tr>
<tr><td>100</td><td>55%</td><td>45% – 64%</td></tr>
<tr><td>300</td><td>55%</td><td>49% – 61%</td></tr>
<tr><td>1000</td><td>55%</td><td>52% – 58%</td></tr>
</tbody>
</table>
<h3>Cara membaca</h3>
<p>Setelah 20 transaksi dengan win rate 55%, sistemmu bisa saja sebenarnya hanya 34%. Keputusan menaikkan lot dari data sekecil ini sama dengan menebak.</p>
<h3>Jebakan yang membuat statistik tampak bagus</h3>
<ul>
<li><strong>Memilih data:</strong> menghapus transaksi "tidak sesuai rencana" dari perhitungan.</li>
<li><strong>Mencoba banyak variasi:</strong> dari 20 variasi acak, satu bisa tampak bagus karena kebetulan.</li>
<li><strong>Mengiris terlalu kecil:</strong> "setup A, sesi London, hari Rabu" dengan 6 transaksi tidak berarti apa-apa.</li>
<li><strong>Perubahan rezim:</strong> data saat trending belum tentu berlaku saat ranging.</li>
</ul>
<h3>Latihan dan Jawaban</h3>
<div class="material-note"><p><strong>Soal 1.</strong> Kamu punya 12 transaksi dengan 10 menang. Bolehkah menyimpulkan win rate 83%?</p><details><summary>Lihat jawaban</summary><p>Belum. Sampel terlalu kecil; rentang 95% sangat lebar, kira-kira 55% sampai 95%.</p></details></div>
`;

const materi3 = `
<h2>Peluang Rugi Beruntun</h2>
<p>Rugi beruntun adalah bagian normal dari probabilitas. Tabel ini menunjukkan peluang mengalami <strong>minimal satu kali</strong> rentetan rugi, dengan anggapan setiap transaksi saling bebas.</p>
<h3>Dalam 100 transaksi</h3>
<table>
<thead><tr><th>Win rate</th><th>≥4 rugi</th><th>≥6 rugi</th><th>≥8 rugi</th><th>≥10 rugi</th></tr></thead>
<tbody>
<tr><td>40%</td><td>99,9%</td><td>87,3%</td><td>49,0%</td><td>20,5%</td></tr>
<tr><td>50%</td><td>97,3%</td><td>54,6%</td><td>17,0%</td><td>4,4%</td></tr>
<tr><td>60%</td><td>80,1%</td><td>21,2%</td><td>3,6%</td><td>0,6%</td></tr>
</tbody>
</table>
<h3>Dalam 260 transaksi</h3>
<table>
<thead><tr><th>Win rate</th><th>≥4 rugi</th><th>≥6 rugi</th><th>≥8 rugi</th><th>≥10 rugi</th></tr></thead>
<tbody>
<tr><td>40%</td><td>100%</td><td>99,6%</td><td>83,7%</td><td>46,6%</td></tr>
<tr><td>50%</td><td>100%</td><td>87,9%</td><td>39,6%</td><td>11,6%</td></tr>
<tr><td>60%</td><td>98,6%</td><td>47,2%</td><td>9,5%</td><td>1,6%</td></tr>
</tbody>
</table>
<div class="material-highlight"><strong>INTINYA</strong><p>Dengan win rate 40%, delapan kali rugi beruntun dalam setahun sangat mungkin terjadi. Ukuran risiko harus dirancang agar kamu tetap bertahan saat itu datang.</p></div>
<h3>Dampak 8 rugi beruntun</h3>
<table>
<thead><tr><th>Risiko per transaksi</th><th>Saldo berkurang</th><th>Kenaikan untuk pulih</th></tr></thead>
<tbody>
<tr><td>1%</td><td>7,7%</td><td>8,4%</td></tr>
<tr><td>2%</td><td>14,9%</td><td>17,5%</td></tr>
<tr><td>5%</td><td>33,7%</td><td>50,8%</td></tr>
<tr><td>10%</td><td>57,0%</td><td>132%</td></tr>
</tbody>
</table>
<h3>Latihan dan Jawaban</h3>
<div class="material-note"><p><strong>Soal 1.</strong> Akun turun 30%. Berapa kenaikan yang dibutuhkan untuk kembali?</p><details><summary>Lihat jawaban</summary><p>1 ÷ (1 − 0,30) − 1 = 42,9%.</p></details></div>
`;

const materi4 = `
<h2>Simulasi Monte Carlo</h2>
<p>Monte Carlo mengulang urutan transaksi secara acak puluhan ribu kali untuk melihat <strong>sebaran</strong> kemungkinan, bukan satu garis mulus.</p>
<h3>Asumsi</h3>
<p>Modal Rp2 juta, 260 transaksi, RR 1:2, risiko persentase tetap, 40.000 simulasi. Tanpa biaya dan lot dianggap bisa dipecah bebas, sehingga hasil nyata cenderung lebih buruk.</p>
<h3>Win rate 40% (expectancy +0,2R)</h3>
<table>
<thead><tr><th>Risiko</th><th>5% terburuk</th><th>Nilai tengah</th><th>5% terbaik</th><th>Peluang drawdown ≥20%</th><th>Peluang drawdown ≥30%</th></tr></thead>
<tbody>
<tr><td>1%</td><td>Rp2,22 jt</td><td>Rp3,27 jt</td><td>Rp4,82 jt</td><td>9%</td><td>0,4%</td></tr>
<tr><td>2%</td><td>Rp2,33 jt</td><td>Rp5,06 jt</td><td>Rp10,95 jt</td><td>79%</td><td>25%</td></tr>
<tr><td>5%</td><td>Rp2,01 jt</td><td>Rp13,5 jt</td><td>Rp90,9 jt</td><td>100%</td><td>99,7%</td></tr>
<tr><td>10%</td><td>Rp0,59 jt</td><td>Rp25,0 jt</td><td>Rp1,05 miliar</td><td>100%</td><td>100%</td></tr>
</tbody>
</table>
<h3>Win rate sedikit berbeda, risiko tetap 1%</h3>
<table>
<thead><tr><th>Win rate</th><th>Nilai tengah</th><th>Peluang akhir tahun rugi</th></tr></thead>
<tbody>
<tr><td>33%</td><td>Rp1,91 jt</td><td>59%</td></tr>
<tr><td>40%</td><td>Rp3,27 jt</td><td>1,8%</td></tr>
<tr><td>45%</td><td>Rp4,82 jt</td><td>mendekati 0%</td></tr>
</tbody>
</table>
<h3>Pelajaran</h3>
<ul>
<li>Angka rata-rata yang besar pada risiko tinggi datang bersama drawdown yang hampir pasti dan sulit ditahan.</li>
<li>Pada risiko 10%, sekitar 24% simulasi melampaui Rp112 juta, tetapi semuanya pernah mengalami drawdown minimal 30%.</li>
<li>Selisih win rate beberapa persen mengubah hasil secara besar. Jangan membuat rencana dari angka terbaikmu.</li>
</ul>
`;

const materi5 = `
<h2>Praktik: Jalankan Simulasimu Sendiri</h2>
<p>Salin kode berikut ke Console browser.</p>
<pre style="overflow-x:auto;padding:14px;border-radius:10px;background:#10131a;border:1px solid #252a35;font-size:12px;line-height:1.6;"><code style="background:none;border:0;padding:0;">// Jalankan di Console browser (F12). Ubah angka sesuai jurnalmu.
const winRate = 0.40, rr = 2, risk = 0.01, trades = 260, runs = 10000;
const hasil = [], dd = [];
for (let r = 0; r &lt; runs; r++) {
  let saldo = 2000000, puncak = saldo, terburuk = 0;
  for (let i = 0; i &lt; trades; i++) {
    saldo *= 1 + risk * (Math.random() &lt; winRate ? rr : -1);
    puncak = Math.max(puncak, saldo);
    terburuk = Math.max(terburuk, 1 - saldo / puncak);
  }
  hasil.push(saldo); dd.push(terburuk);
}
hasil.sort((a, b) =&gt; a - b);
console.log("5%:", Math.round(hasil[runs * 0.05]),
  "tengah:", Math.round(hasil[runs * 0.5]),
  "95%:", Math.round(hasil[runs * 0.95]),
  "peluang DD 20%:", dd.filter(x =&gt; x &gt;= 0.2).length / runs);</code></pre>
<h3>Versi lebih realistis</h3>
<p>Setelah punya minimal 100 transaksi, ganti hasil acak dengan <strong>daftar hasil R aslimu</strong> (misalnya -1, 2, -1.1, 1.5) dan ambil secara acak dari daftar itu. Biaya, BE, dan exit dini ikut terwakili.</p>
<h3>Lembar evaluasi bulanan</h3>
<table>
<thead><tr><th>Pertanyaan</th><th>Batas tindakan</th></tr></thead>
<tbody>
<tr><td>Expectancy 50 transaksi terakhir?</td><td>Negatif: kecilkan risiko, tinjau setup</td></tr>
<tr><td>Drawdown sekarang?</td><td>Di atas 7%: turunkan lot</td></tr>
<tr><td>Rentetan rugi masih wajar?</td><td>Jauh di luar tabel: periksa eksekusi dan rezim</td></tr>
<tr><td>Kepatuhan aturan?</td><td>Di bawah 90%: perbaiki proses dulu</td></tr>
</tbody>
</table>
`;

const materi6 = `
<h2>Studi Kasus: Membedah 20 Transaksi dalam R</h2>
<p>Urutan hasil (data rekaan): +2, −1, −1, +2, −1, −1, −1, +2, 0, −1, +2, −1, +2, −1, −1, +2, −1, +2, −1, −1.</p>
<table>
<thead><tr><th>Ukuran</th><th>Hasil</th><th>Cara hitung</th></tr></thead>
<tbody>
<tr><td>Menang / rugi / BE</td><td>7 / 12 / 1</td><td>Hitung jumlahnya</td></tr>
<tr><td>Win rate</td><td>35%</td><td>7 ÷ 20</td></tr>
<tr><td>Total</td><td>+2R</td><td>14R − 12R</td></tr>
<tr><td>Expectancy</td><td>+0,10R</td><td>2 ÷ 20</td></tr>
<tr><td>Profit factor</td><td>1,17</td><td>14 ÷ 12</td></tr>
<tr><td>Max drawdown</td><td>3R</td><td>Penurunan terbesar dari puncak R kumulatif</td></tr>
<tr><td>Rugi beruntun terpanjang</td><td>3</td><td>Deret −1 terpanjang</td></tr>
<tr><td>Simpangan baku</td><td>1,45R</td><td>Dari 20 hasil</td></tr>
<tr><td>Nilai t</td><td>0,31</td><td>0,10 ÷ (1,45 ÷ √20)</td></tr>
</tbody>
</table>
<div class="material-highlight"><strong>KESIMPULAN</strong><p>Hasilnya positif, tetapi nilai t 0,31 jauh di bawah 2. Satu kemenangan yang berubah menjadi rugi membuat totalnya −1R. Data ini belum membuktikan apa pun. Teruskan dengan aturan yang sama.</p></div>
<h3>Latihan</h3>
<p>Buat tabel yang sama dari jurnalmu setiap 20 transaksi. Simpan hasil tiap periode dan lihat arah perubahannya, bukan hanya angka terakhir.</p>
`;

const materi7 = `
<h2>Kelly Criterion dan Batas Risiko</h2>
<div class="material-highlight"><strong>RUMUS</strong><p>Fraksi Kelly = WR − (1 − WR) ÷ RR</p></div>
<p>Untuk WR 40% dan RR 1:2: 0,40 − 0,60 ÷ 2 = <strong>0,10</strong> atau 10% per transaksi.</p>
<p>Kelly memaksimalkan pertumbuhan jangka panjang <strong>hanya bila WR dan RR diketahui pasti</strong>. Dalam trading keduanya perkiraan, dan simulasi di materi Monte Carlo menunjukkan drawdown pada 10% sangat berat.</p>
<table>
<thead><tr><th>Pilihan</th><th>Risiko pada contoh ini</th><th>Sifat</th></tr></thead>
<tbody>
<tr><td>Kelly penuh</td><td>10%</td><td>Sangat bergejolak</td></tr>
<tr><td>Setengah Kelly</td><td>5%</td><td>Drawdown masih besar</td></tr>
<tr><td>Sepersepuluh Kelly</td><td>1%</td><td>Jauh lebih mudah dijalani</td></tr>
</tbody>
</table>
<h3>Bagaimana kalau win rate ternyata 33%?</h3>
<p>Kelly = 0,33 − 0,67 ÷ 2 = −0,005. Angka negatif berarti <strong>tidak ada ukuran posisi</strong> yang membuat sistem itu menguntungkan. Manajemen lot tidak bisa menyelamatkan sistem tanpa keunggulan.</p>
<h3>Latihan dan Jawaban</h3>
<div class="material-note"><p><strong>Soal 1.</strong> WR 50%, RR 1:1,5. Berapa fraksi Kelly?</p><details><summary>Lihat jawaban</summary><p>0,50 − 0,50 ÷ 1,5 = 0,167 atau 16,7%. Ini batas teoretis, bukan anjuran risiko.</p></details></div>
`;

const level19 = {
  title: "STATISTIK LANJUTAN DAN MONTE CARLO",
  description:
    "Simpangan baku, uji keyakinan, ukuran sampel, peluang rugi beruntun, dan simulasi Monte Carlo untuk menilai sistem secara jujur.",
  lessons: [
    { title: "Expectancy dan Variasi Hasil", content: materi1 },
    { title: "Ukuran Sampel dan Rentang Keyakinan", content: materi2 },
    { title: "Peluang Rugi Beruntun", content: materi3 },
    { title: "Simulasi Monte Carlo", content: materi4 },
    { title: "Praktik Simulasi Mandiri", content: materi5 },
    { title: "Studi Kasus Membedah 20 Transaksi", content: materi6 },
    { title: "Kelly Criterion dan Batas Risiko", content: materi7 }
  ]
};

export default level19;
