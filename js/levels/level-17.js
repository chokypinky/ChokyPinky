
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
// LEVEL 17 — BAGIAN 1
// JUDOL VS TRADING: MEMAHAMI PERBEDAANNYA
// ======================================================

const part17 = `
<h2>LEVEL 17 — JUDOL VS TRADING</h2>
<p><strong>Mirip di layar, tetapi berbeda dalam mekanisme, probabilitas, dan cara mengambil keputusan.</strong></p>

<p>Welcome back, trader! Kali ini kita akan membahas topik yang sangat penting, terutama bagi siapa pun yang sedang belajar trading.</p>

<p>Pernahkah kamu melihat seseorang trading, lalu mendengar komentar seperti: "Trading itu sama saja dengan judi online!"?</p>

<p>Pertanyaan tersebut tidak bisa dijawab hanya dengan mengatakan bahwa trading pasti berbeda dari judi. Kita perlu memahami mekanisme, probabilitas, risiko, dan perilaku orang yang melakukannya.</p>

<p>Sebab, trading memang dapat dilakukan secara terukur. Namun, trading juga bisa berubah menjadi aktivitas yang menyerupai perjudian ketika seseorang hanya menebak arah harga, mengejar sensasi, dan mempertaruhkan uang tanpa perhitungan.</p>

<div style="padding:14px;background:#171923;border-left:3px solid \${COLORS.gold};margin:16px 0;">
<strong>PEMBUKAAN CHOKY PINKY</strong>
<p>Jangan menilai sebuah aktivitas hanya dari nama atau tampilannya. Lihat bagaimana keputusan dibuat, bagaimana peluang dihitung, dan bagaimana risiko dikendalikan.</p>
</div>

<h3>17.1 Mengapa Judol dan Trading Terlihat Mirip?</h3>

<p>Keduanya dapat menampilkan angka yang bergerak, saldo yang berubah, warna merah dan hijau, serta hasil yang tidak selalu bisa dipastikan sebelumnya.</p>

<p>Keduanya juga dapat memunculkan emosi:</p>
<ul>
<li>Senang ketika mendapatkan keuntungan.</li>
<li>Kecewa ketika mengalami kerugian.</li>
<li>Tegang ketika menunggu hasil.</li>
<li>Ingin mengulang ketika mendapatkan kemenangan.</li>
<li>Ingin membalas ketika mengalami kekalahan.</li>
</ul>

<p>Kesamaan pengalaman emosional inilah yang dapat membuat seseorang sulit membedakan keputusan berdasarkan perencanaan dengan keputusan berdasarkan dorongan sesaat.</p>

<p>Namun, tampilan dan emosi yang mirip tidak berarti mekanisme keduanya sama.</p>

<h3>17.2 Bagaimana Judi Online Bekerja?</h3>

<p>Dalam permainan slot, hasil putaran ditentukan oleh sistem permainan, termasuk Random Number Generator (RNG), aturan permainan, dan tabel pembayaran.</p>

<p>Pemain tidak memiliki kendali untuk menentukan hasil putaran. Ia hanya memilih apakah akan bermain, berapa besar taruhan, dan kapan berhenti.</p>

<p>Salah satu konsep penting adalah <strong>RTP atau Return to Player</strong>.</p>

<p>Misalnya sebuah permainan memiliki RTP teoretis 95%. Secara sederhana, dalam jumlah permainan yang sangat besar dan berdasarkan asumsi matematis permainan tersebut, total pengembalian teoretis kepada pemain adalah sekitar Rp95 dari setiap Rp100 total taruhan.</p>

<p>Artinya, secara rata-rata teoretis terdapat selisih Rp5 yang menjadi keunggulan penyelenggara.</p>

<p>Namun, RTP bukan janji bahwa setiap pemain akan menerima kembali tepat 95% uangnya. Hasil individu dapat sangat berbeda.</p>

<p>Jika seseorang memasang taruhan Rp100.000, bukan berarti ia pasti kehilangan Rp5.000. Ia bisa kehilangan lebih banyak atau mendapatkan kemenangan. RTP merupakan konsep pengembalian teoretis dalam jumlah permainan yang besar, bukan kepastian hasil satu sesi.</p>

<h3>17.3 Apa Itu House Edge?</h3>

<p><strong>House edge</strong> adalah keunggulan matematis yang dimiliki penyelenggara permainan terhadap pemain dalam jangka panjang.</p>

<p>Jika suatu permainan memiliki RTP teoretis 95%, maka house edge-nya secara sederhana adalah 5%.</p>

<p>Contoh ilustrasi:</p>

<div style="padding:14px;background:#171923;border:1px solid \${COLORS.grid};border-radius:10px;margin:12px 0;">
<p>Total taruhan dalam ilustrasi: <strong>Rp10.000.000</strong></p>
<p>RTP teoretis: <strong>95%</strong></p>
<p>Pengembalian teoretis: <span style="color:\${COLORS.bullish};">Rp9.500.000</span></p>
<p>Keunggulan penyelenggara secara teoretis: <span style="color:\${COLORS.bearish};">Rp500.000</span></p>
</div>

<p>Perhatikan bahwa Rp10 juta tersebut adalah akumulasi taruhan, bukan harus berupa modal awal pemain sebesar Rp10 juta.</p>

<p>Inilah alasan mengapa terus bermain bukan cara matematis untuk menghilangkan house edge.</p>

<h3>17.4 Bagaimana Trading Bekerja?</h3>

<p>Trading adalah aktivitas membeli dan menjual instrumen keuangan untuk memperoleh keuntungan dari perubahan harga atau kondisi pasar.</p>

<p>Harga pasar dipengaruhi oleh berbagai faktor, antara lain:</p>
<ul>
<li>Permintaan dan penawaran.</li>
<li>Likuiditas pasar.</li>
<li>Informasi ekonomi.</li>
<li>Kebijakan bank sentral.</li>
<li>Sentimen dan ekspektasi pelaku pasar.</li>
<li>Kondisi geopolitik dan peristiwa global.</li>
</ul>

<p>Trader dapat menyusun aturan berdasarkan analisis teknikal, fundamental, kuantitatif, atau kombinasi beberapa pendekatan.</p>

<p>Namun, ada satu hal yang harus dipahami:</p>

<p><strong>Memiliki strategi tidak otomatis berarti memiliki keunggulan statistik.</strong></p>

<p>Strategi harus diuji menggunakan data. Hasilnya juga perlu memperhitungkan spread, komisi, swap, slippage, dan kemungkinan kesalahan eksekusi.</p>

<h3>17.5 Perbedaan Judol dan Trading</h3>

<table style="width:100%;border-collapse:collapse;font-size:12px;">
<thead>
<tr style="background:#202431;">
<th style="padding:8px;border:1px solid #303747;">Aspek</th>
<th style="padding:8px;border:1px solid #303747;">Judol</th>
<th style="padding:8px;border:1px solid #303747;">Trading disiplin</th>
</tr>
</thead>
<tbody>
<tr><td style="padding:8px;border:1px solid #303747;">Mekanisme</td><td style="padding:8px;border:1px solid #303747;">Mengikuti aturan permainan.</td><td style="padding:8px;border:1px solid #303747;">Mengikuti mekanisme pasar.</td></tr>
<tr><td style="padding:8px;border:1px solid #303747;">Hasil</td><td style="padding:8px;border:1px solid #303747;">Ditentukan sistem permainan.</td><td style="padding:8px;border:1px solid #303747;">Dipengaruhi pergerakan harga dan eksekusi.</td></tr>
<tr><td style="padding:8px;border:1px solid #303747;">Keunggulan</td><td style="padding:8px;border:1px solid #303747;">Umumnya ada house edge.</td><td style="padding:8px;border:1px solid #303747;">Harus dibuktikan melalui pengujian.</td></tr>
<tr><td style="padding:8px;border:1px solid #303747;">Pengendalian</td><td style="padding:8px;border:1px solid #303747;">Tidak mengendalikan hasil putaran.</td><td style="padding:8px;border:1px solid #303747;">Dapat merencanakan risiko, bukan mengendalikan harga.</td></tr>
<tr><td style="padding:8px;border:1px solid #303747;">Evaluasi</td><td style="padding:8px;border:1px solid #303747;">Tidak dapat mengubah peluang permainan melalui pengalaman pribadi.</td><td style="padding:8px;border:1px solid #303747;">Strategi dapat diuji dan dievaluasi.</td></tr>
</tbody>
</table>

<p>Catatan: tidak semua instrumen trading memiliki struktur ekonomi yang sama. Beberapa bentuk perdagangan dapat bersifat zero-sum sebelum biaya, sementara setelah biaya transaksi hasil agregat pelaku dapat menjadi negatif. Jadi, jangan menyederhanakan trading sebagai aktivitas yang pasti menguntungkan.</p>

<h3>17.6 Kapan Trading Berubah Menjadi Judi?</h3>

<p>Trading mulai menyerupai perjudian ketika keputusan tidak lagi didasarkan pada aturan yang dapat dipertanggungjawabkan.</p>

<p>Contohnya:</p>
<ul>
<li>Entry hanya karena harga bergerak cepat.</li>
<li>Masuk posisi karena bosan.</li>
<li>Menggunakan lot besar tanpa menghitung risiko.</li>
<li>Menggeser stop loss karena takut rugi.</li>
<li>Memperbesar lot setelah mengalami loss.</li>
<li>Terus trading karena ingin mengembalikan uang yang hilang.</li>
<li>Mengabaikan batas kerugian harian.</li>
</ul>

<p>Perhatikan: seseorang bisa memiliki akun broker, indikator, dan strategi, tetapi tetap mengambil keputusan seperti penjudi.</p>

<p>Yang membedakan bukan sekadar aplikasi yang digunakan. Yang membedakan adalah proses pengambilan keputusan.</p>

<h3>17.7 Dopamin dan Sensasi Kemenangan</h3>

<p>Dopamin adalah zat kimia otak yang terlibat dalam motivasi, pembelajaran, dan sistem penghargaan.</p>

<p>Dopamin bukan sekadar zat yang membuat seseorang merasa senang. Sistem dopamin juga terlibat dalam proses otak mempelajari hubungan antara tindakan, harapan, dan hasil.</p>

<p>Ketika seseorang mendapatkan hasil yang lebih baik daripada perkiraannya, pengalaman tersebut dapat memperkuat perilaku tertentu.</p>

<p>Dalam aktivitas berisiko, hal ini bisa memunculkan kebiasaan mengejar sensasi kemenangan.</p>

<p>Contoh dalam trading:</p>
<ul>
<li>Profit besar membuat trader ingin segera membuka posisi lagi.</li>
<li>Melihat candle bergerak cepat membuat trader merasa harus ikut masuk.</li>
<li>Loss membuat trader ingin segera melakukan transaksi pengganti.</li>
<li>Hari tanpa transaksi terasa membosankan.</li>
</ul>

<p>Trader perlu belajar membedakan antara menikmati proses belajar dengan ketergantungan pada sensasi transaksi.</p>

<h3>17.8 Variable Reward: Hadiah yang Tidak Bisa Diprediksi</h3>

<p>Dalam psikologi perilaku, <em>variable-ratio reinforcement</em> menggambarkan pola penguatan ketika hadiah muncul setelah jumlah respons yang tidak tetap.</p>

<p>Pola hadiah yang tidak dapat diprediksi dapat membuat perilaku terus diulang.</p>

<p>Dalam judi, seseorang bisa terus bermain karena kemenangan dapat muncul secara tidak terduga.</p>

<p>Dalam trading, perilaku serupa dapat muncul ketika trader terus membuka posisi karena pernah mendapatkan profit besar secara tiba-tiba.</p>

<p>Namun, hasil transaksi sebelumnya tidak membuat transaksi berikutnya wajib menang.</p>

<h3>17.9 Lima Perangkap Pikiran Trader</h3>

<p><strong>1. Gambler's Fallacy</strong></p>
<p>Beranggapan bahwa setelah beberapa kali loss, transaksi berikutnya pasti menang. Padahal, hasil sebelumnya tidak otomatis mengubah peluang transaksi berikutnya.</p>

<p><strong>2. Confirmation Bias</strong></p>
<p>Hanya mencari informasi yang mendukung arah posisi sendiri dan mengabaikan informasi yang bertentangan.</p>

<p><strong>3. Overconfidence Bias</strong></p>
<p>Merasa terlalu hebat setelah mendapatkan beberapa kemenangan, lalu memperbesar risiko tanpa dasar.</p>

<p><strong>4. Loss Aversion</strong></p>
<p>Merasa sangat berat menerima kerugian sehingga enggan menutup posisi yang sudah invalid.</p>

<p><strong>5. Recency Bias</strong></p>
<p>Memberikan bobot terlalu besar pada hasil terbaru. Baru profit tiga kali, lalu merasa market pasti mudah ditaklukkan.</p>

<h3>17.10 Near-Miss Effect: Hampir Menang Bukan Berarti Akan Menang</h3>

<p>Near-miss adalah pengalaman ketika hasil terasa hampir sesuai harapan.</p>

<p>Dalam slot, seseorang mungkin melihat simbol yang hampir sejajar. Dalam trading, harga mungkin hampir mencapai take profit tetapi berbalik arah.</p>

<p>Hampir berhasil tidak berarti peluang selanjutnya otomatis lebih besar.</p>

<p>Jangan mengubah rasa kecewa karena hampir profit menjadi alasan untuk menambah posisi secara emosional.</p>

<h3>17.11 Revenge Trading: Membalas Kerugian</h3>

<p>Revenge trading adalah perilaku membuka atau mengelola transaksi karena dorongan untuk membalas kerugian.</p>

<p>Contoh:</p>
<ol>
<li>Trader mengalami loss.</li>
<li>Trader merasa marah dan tidak menerima hasil tersebut.</li>
<li>Trader membuka posisi baru tanpa setup yang valid.</li>
<li>Trader memperbesar lot agar uang cepat kembali.</li>
<li>Kerugian bertambah dan emosi semakin tidak terkendali.</li>
</ol>

<div style="padding:14px;background:#171923;border-left:3px solid \${COLORS.bearish};margin:16px 0;">
<strong>PERINGATAN CHOKY PINKY</strong>
<p>Market tidak punya kewajiban mengembalikan uang yang sudah kamu hilangkan. Jangan menjadikan transaksi berikutnya sebagai alat balas dendam.</p>
</div>

<h3>17.12 Kesimpulan Bagian 1</h3>

<p>Judol dan trading dapat sama-sama memunculkan emosi serta sensasi. Namun, mekanisme dan dasar matematis keduanya berbeda.</p>

<p>Trading yang disiplin membutuhkan aturan, pengujian, pengelolaan risiko, dan evaluasi.</p>

<p>Tanpa hal-hal tersebut, trading dapat berubah menjadi aktivitas spekulatif yang sangat berbahaya.</p>

<blockquote>
"Jangan hanya bertanya apakah kamu bisa mendapatkan profit. Tanyakan juga apakah keputusanmu memiliki alasan yang jelas dan risiko yang bisa kamu terima."
<br><strong>— Choky Pinky</strong>
</blockquote>
`;

// ======================================================
// LEVEL 17 — BAGIAN 2
// DEEP DIVE: MATEMATIKA, RISIKO, DAN DISIPLIN
// ======================================================

const part17DeepDive = `
<h2>LEVEL 17 — DEEP DIVE</h2>
<p><strong>Memahami probabilitas, matematika trading, manajemen risiko, dan cara membangun perilaku trader yang bertanggung jawab.</strong></p>

<p>Pada bagian pertama kita sudah membahas perbedaan judol dan trading serta berbagai perangkap psikologis.</p>

<p>Sekarang kita masuk ke bagian yang lebih teknis. Kita akan membahas bagaimana seorang trader mengevaluasi strategi, menghitung risiko, dan melindungi modal.</p>

<h3>17.13 Memahami Probabilitas</h3>

<p>Probabilitas adalah ukuran kemungkinan terjadinya suatu peristiwa.</p>

<p>Dalam trading, tidak ada analisis yang mampu memastikan hasil setiap transaksi.</p>

<p>Misalnya, suatu strategi memiliki win rate 40%. Artinya, dalam sampel transaksi yang digunakan untuk menghitung statistik tersebut, sekitar 40% transaksi menghasilkan keuntungan.</p>

<p>Hal tersebut tidak berarti setiap sepuluh transaksi pasti menghasilkan empat kemenangan. Hasil aktual dapat berbeda dan kemenangan tidak harus tersebar secara merata.</p>

<p>Probabilitas adalah cara memahami ketidakpastian, bukan alat untuk meramal hasil transaksi secara pasti.</p>

<h3>17.14 Win Rate Bukan Segalanya</h3>

<p>Win rate adalah persentase transaksi yang menghasilkan keuntungan.</p>

<p>Contoh:</p>
<ul>
<li>Total transaksi: 100.</li>
<li>Transaksi profit: 40.</li>
<li>Transaksi loss: 60.</li>
<li>Win rate: 40%.</li>
</ul>

<p>Apakah strategi tersebut buruk? Belum tentu.</p>

<p>Kita perlu mengetahui berapa rata-rata profit dan rata-rata loss.</p>

<h3>17.15 Memahami Risk-Reward Ratio</h3>

<p>Risk-reward ratio membandingkan potensi keuntungan dengan risiko yang direncanakan.</p>

<p>Contoh:</p>
<ul>
<li>Risiko transaksi: Rp100.000.</li>
<li>Target keuntungan: Rp200.000.</li>
<li>Risk-reward: 1:2.</li>
</ul>

<p>Artinya, target keuntungan yang direncanakan dua kali nilai risiko.</p>

<p>Namun, risk-reward yang besar tidak otomatis membuat strategi menguntungkan. Kita tetap harus memperhitungkan kemungkinan target tercapai dan kerugian yang benar-benar terjadi.</p>

<h3>17.16 Expectancy: Mengukur Harapan Hasil Strategi</h3>

<p>Expectancy adalah rata-rata hasil yang diharapkan per transaksi berdasarkan statistik strategi.</p>

<div style="padding:14px;background:#171923;border:1px solid \${COLORS.grid};border-radius:10px;margin:12px 0;">
<strong>Expectancy = (Win Rate × Average Win) − (Loss Rate × Average Loss)</strong>
</div>

<p>Contoh:</p>
<ul>
<li>Win rate: 40%.</li>
<li>Loss rate: 60%.</li>
<li>Rata-rata profit: 3R.</li>
<li>Rata-rata loss: 1R.</li>
</ul>

<p>Perhitungan:</p>

<div style="padding:14px;background:#171923;border:1px solid \${COLORS.grid};border-radius:10px;margin:12px 0;">
<strong>(0,40 × 3R) − (0,60 × 1R)</strong>
<p>= 1,20R − 0,60R</p>
<p style="color:\${COLORS.bullish};"><strong>= +0,60R per transaksi</strong></p>
</div>

<p>Dalam contoh tersebut, expectancy sebelum biaya adalah positif 0,60R per transaksi.</p>

<p>Namun, hasil ini hanya berlaku berdasarkan asumsi angka yang digunakan. Biaya transaksi, slippage, perubahan kondisi pasar, dan kualitas data dapat mengubah hasil aktual.</p>

<h3>17.17 Berapa Win Rate Minimum Agar Impas?</h3>

<p>Dengan rata-rata profit dan loss yang tetap, kita dapat menghitung win rate impas sebelum biaya.</p>

<div style="padding:14px;background:#171923;border:1px solid \${COLORS.grid};border-radius:10px;">
<strong>Win Rate Impas = Average Loss ÷ (Average Win + Average Loss)</strong>
</div>

<p>Misalnya:</p>
<ul>
<li>Rata-rata profit = 2R.</li>
<li>Rata-rata loss = 1R.</li>
</ul>

<p>Perhitungannya:</p>
<p>1 ÷ (2 + 1) = 33,33%.</p>

<p>Artinya, secara matematis win rate impasnya sekitar 33,33% sebelum biaya transaksi.</p>

<p>Jika biaya transaksi diperhitungkan, win rate minimum yang dibutuhkan bisa menjadi lebih tinggi.</p>

<h3>17.18 Simulasi Sepuluh Transaksi</h3>

<p>Misalkan seorang trader melakukan sepuluh transaksi dengan hasil berikut:</p>

<table style="width:100%;border-collapse:collapse;font-size:12px;">
<thead>
<tr style="background:#202431;">
<th style="padding:8px;border:1px solid #303747;">Keterangan</th>
<th style="padding:8px;border:1px solid #303747;">Jumlah</th>
</tr>
</thead>
<tbody>
<tr><td style="padding:8px;border:1px solid #303747;">Transaksi menang</td><td style="padding:8px;border:1px solid #303747;">4</td></tr>
<tr><td style="padding:8px;border:1px solid #303747;">Transaksi kalah</td><td style="padding:8px;border:1px solid #303747;">6</td></tr>
<tr><td style="padding:8px;border:1px solid #303747;">Profit per kemenangan</td><td style="padding:8px;border:1px solid #303747;">+3R</td></tr>
<tr><td style="padding:8px;border:1px solid #303747;">Loss per kekalahan</td><td style="padding:8px;border:1px solid #303747;">-1R</td></tr>
</tbody>
</table>

<p>Total profit: 4 × 3R = +12R.</p>
<p>Total loss: 6 × 1R = -6R.</p>
<p><strong>Hasil bersih = +6R sebelum biaya.</strong></p>

<p>Inilah alasan mengapa trader tidak boleh menilai strategi hanya berdasarkan jumlah kemenangan.</p>

<h3>17.19 Position Sizing: Menentukan Ukuran Posisi</h3>

<p>Position sizing adalah proses menentukan ukuran posisi berdasarkan batas risiko yang telah ditentukan.</p>

<p>Rumus konsep dasarnya:</p>

<div style="padding:14px;background:#171923;border:1px solid \${COLORS.grid};border-radius:10px;">
<strong>Ukuran Posisi = Nilai Risiko ÷ Risiko per Unit Posisi</strong>
</div>

<p>Contoh sederhana:</p>
<ul>
<li>Modal: Rp10.000.000.</li>
<li>Batas risiko ilustratif: 1% dari modal.</li>
<li>Nilai risiko: Rp100.000.</li>
<li>Risiko per unit posisi: Rp10.000.</li>
</ul>

<p>Ukuran posisi secara matematis: Rp100.000 ÷ Rp10.000 = 10 unit.</p>

<p>Dalam praktik forex atau XAUUSD, perhitungan harus memperhatikan jarak stop loss, nilai pip atau tick, ukuran kontrak, mata uang akun, dan spesifikasi broker.</p>

<p>Jangan menyamakan ukuran lot antar-instrumen. Nilai per pip pada setiap instrumen dan jenis kontrak dapat berbeda.</p>

<h3>17.20 Mengapa Stop Loss Penting?</h3>

<p>Stop loss adalah instruksi untuk menutup posisi ketika harga mencapai tingkat tertentu sesuai rencana.</p>

<p>Fungsinya adalah membatasi risiko yang direncanakan, bukan menjamin kerugian selalu tepat pada angka tersebut.</p>

<p>Stop loss dapat mengalami slippage ketika pasar bergerak cepat, terjadi gap, atau likuiditas menurun.</p>

<p>Karena itu, trader harus memahami risiko eksekusi dan tidak menggunakan ukuran posisi yang terlalu besar.</p>

<h3>17.21 Drawdown: Bahaya Kerugian Beruntun</h3>

<p>Drawdown adalah penurunan saldo atau ekuitas dari titik tertinggi sebelumnya ke titik terendah berikutnya.</p>

<p>Semakin besar drawdown, semakin besar persentase keuntungan yang dibutuhkan untuk kembali ke modal awal.</p>

<table style="width:100%;border-collapse:collapse;font-size:12px;">
<thead>
<tr style="background:#202431;">
<th style="padding:8px;border:1px solid #303747;">Drawdown</th>
<th style="padding:8px;border:1px solid #303747;">Kenaikan untuk pulih</th>
</tr>
</thead>
<tbody>
<tr><td style="padding:8px;border:1px solid #303747;">10%</td><td style="padding:8px;border:1px solid #303747;">11,11%</td></tr>
<tr><td style="padding:8px;border:1px solid #303747;">20%</td><td style="padding:8px;border:1px solid #303747;">25%</td></tr>
<tr><td style="padding:8px;border:1px solid #303747;">30%</td><td style="padding:8px;border:1px solid #303747;">42,86%</td></tr>
<tr><td style="padding:8px;border:1px solid #303747;">50%</td><td style="padding:8px;border:1px solid #303747;">100%</td></tr>
<tr><td style="padding:8px;border:1px solid #303747;">70%</td><td style="padding:8px;border:1px solid #303747;">233,33%</td></tr>
</tbody>
</table>

<p>Misalnya akun turun 50%, maka akun membutuhkan kenaikan 100% dari saldo tersisa hanya untuk kembali ke modal awal.</p>

<p>Jangan meremehkan drawdown. Kerugian besar tidak hanya merusak saldo, tetapi juga dapat mengganggu psikologi dan disiplin.</p>

<h3>17.22 Simulasi Risiko 2% dan 20%</h3>

<p>Misalkan dua trader memulai dengan modal Rp10.000.000 dan mengalami lima kali loss beruntun.</p>

<p>Trader A mengambil risiko 2% dari saldo berjalan setiap transaksi. Trader B mengambil risiko 20%.</p>

<table style="width:100%;border-collapse:collapse;font-size:12px;">
<thead>
<tr style="background:#202431;">
<th style="padding:8px;border:1px solid #303747;">Tahap</th>
<th style="padding:8px;border:1px solid #303747;">Risiko 2%</th>
<th style="padding:8px;border:1px solid #303747;">Risiko 20%</th>
</tr>
</thead>
<tbody>
<tr><td style="padding:8px;border:1px solid #303747;">Awal</td><td style="padding:8px;border:1px solid #303747;">10.000.000</td><td style="padding:8px;border:1px solid #303747;">10.000.000</td></tr>
<tr><td style="padding:8px;border:1px solid #303747;">1 loss</td><td style="padding:8px;border:1px solid #303747;">9.800.000</td><td style="padding:8px;border:1px solid #303747;">8.000.000</td></tr>
<tr><td style="padding:8px;border:1px solid #303747;">2 loss</td><td style="padding:8px;border:1px solid #303747;">9.604.000</td><td style="padding:8px;border:1px solid #303747;">6.400.000</td></tr>
<tr><td style="padding:8px;border:1px solid #303747;">3 loss</td><td style="padding:8px;border:1px solid #303747;">9.411.920</td><td style="padding:8px;border:1px solid #303747;">5.120.000</td></tr>
<tr><td style="padding:8px;border:1px solid #303747;">4 loss</td><td style="padding:8px;border:1px solid #303747;">9.223.682</td><td style="padding:8px;border:1px solid #303747;">4.096.000</td></tr>
<tr><td style="padding:8px;border:1px solid #303747;">5 loss</td><td style="padding:8px;border:1px solid #303747;">9.039.208</td><td style="padding:8px;border:1px solid #303747;">3.276.800</td></tr>
</tbody>
</table>

<p>Trader A turun sekitar 9,61%. Trader B turun sekitar 67,23%.</p>

<p>Angka tersebut merupakan simulasi matematis dengan risiko dihitung dari saldo berjalan, bukan rekomendasi besaran risiko yang harus digunakan.</p>

<h3>17.23 Martingale: Menggandakan Lot Setelah Loss</h3>

<p>Martingale adalah pendekatan yang meningkatkan ukuran taruhan setelah mengalami kekalahan.</p>

<p>Dalam trading, contohnya:</p>
<ul>
<li>Transaksi pertama: 0,01 lot.</li>
<li>Transaksi kedua: 0,02 lot.</li>
<li>Transaksi ketiga: 0,04 lot.</li>
<li>Transaksi keempat: 0,08 lot.</li>
<li>Transaksi kelima: 0,16 lot.</li>
</ul>

<p>Ukuran posisi meningkat dengan cepat. Jika kerugian berlanjut, kebutuhan margin dan potensi kerugian juga dapat membesar.</p>

<p>Masalah utama martingale adalah tidak ada jaminan kemenangan datang sebelum modal atau margin tidak lagi mencukupi.</p>

<p>Martingale tidak menciptakan trading edge. Ia hanya mengubah pola risiko dan dapat membuat kerugian yang sangat besar.</p>

<div style="padding:14px;background:#171923;border-left:3px solid \${COLORS.bearish};margin:16px 0;">
<strong>CATATAN PENTING</strong>
<p>Menambah lot untuk membalas kerugian bukan manajemen risiko. Itu adalah peningkatan eksposur ketika kondisi emosional justru sedang tidak stabil.</p>
</div>

<h3>17.24 Trading Edge: Apa Itu Keunggulan Strategi?</h3>

<p>Trading edge adalah keunggulan statistik yang dapat dijelaskan dan diuji melalui aturan serta data.</p>

<p>Contohnya, sebuah strategi mungkin memiliki aturan:</p>
<ul>
<li>Entry hanya ketika kondisi market tertentu terpenuhi.</li>
<li>Stop loss ditentukan berdasarkan invalidasi setup.</li>
<li>Target ditentukan menggunakan aturan yang konsisten.</li>
<li>Posisi tidak dibuka ketika kondisi pasar tidak sesuai.</li>
</ul>

<p>Namun, aturan tersebut baru menjadi hipotesis strategi. Kita masih perlu mengujinya.</p>

<h3>17.25 Backtesting: Menguji Strategi pada Data Historis</h3>

<p>Backtesting adalah pengujian aturan strategi menggunakan data historis.</p>

<p>Tujuannya untuk melihat bagaimana strategi bekerja pada kondisi pasar masa lalu.</p>

<p>Hal yang perlu dicatat:</p>
<ul>
<li>Jumlah transaksi yang diuji.</li>
<li>Win rate.</li>
<li>Average win dan average loss.</li>
<li>Expectancy.</li>
<li>Profit factor.</li>
<li>Maximum drawdown.</li>
<li>Biaya transaksi.</li>
<li>Kondisi pasar ketika transaksi terjadi.</li>
</ul>

<p>Jangan hanya memilih data yang menghasilkan profit. Data harus diuji secara konsisten berdasarkan aturan yang sama.</p>

<h3>17.26 Out-of-Sample dan Forward Testing</h3>

<p>Strategi yang terlihat bagus pada data historis belum tentu bekerja pada data baru.</p>

<p><strong>Out-of-sample testing</strong> menggunakan data yang tidak dipakai untuk menyusun atau menyesuaikan strategi.</p>

<p><strong>Forward testing</strong> mengamati bagaimana strategi bekerja pada data yang berjalan, misalnya melalui akun demo atau ukuran risiko yang sangat terkendali.</p>

<p>Keduanya membantu mengurangi risiko terlalu percaya pada hasil backtest.</p>

<p>Waspadai overfitting: strategi yang terlalu disesuaikan dengan data masa lalu sehingga terlihat sempurna di histori tetapi gagal pada kondisi baru.</p>

<h3>17.27 Trading Journal: Catatan untuk Mengukur Kualitas Keputusan</h3>

<p>Jurnal trading bukan hanya catatan profit dan loss. Jurnal adalah alat untuk mengevaluasi perilaku dan kualitas keputusan.</p>

<p>Catat hal berikut:</p>
<ul>
<li>Tanggal dan instrumen.</li>
<li>Alasan entry.</li>
<li>Kondisi market.</li>
<li>Harga entry, stop loss, dan target.</li>
<li>Nilai risiko dan ukuran posisi.</li>
<li>Hasil dalam uang dan R.</li>
<li>Biaya transaksi.</li>
<li>Apakah aturan dipatuhi?</li>
<li>Apakah keputusan dipengaruhi emosi?</li>
<li>Screenshot sebelum dan sesudah transaksi.</li>
</ul>

<p>Ingat, satu transaksi profit belum membuktikan strategi bagus. Satu transaksi loss juga belum membuktikan strategi buruk.</p>

<h3>17.28 Protokol Perlindungan Modal</h3>

<p>Trader harus mempunyai aturan kapan boleh masuk dan kapan harus berhenti.</p>

<p>Contoh protokol:</p>
<ol>
<li>Menentukan batas risiko sebelum sesi dimulai.</li>
<li>Menghitung ukuran posisi sebelum entry.</li>
<li>Tidak menggeser stop loss menjauh karena emosi.</li>
<li>Tidak menambah lot untuk membalas kerugian.</li>
<li>Berhenti ketika batas kerugian harian tercapai.</li>
<li>Mengevaluasi transaksi setelah sesi selesai.</li>
</ol>

<div style="padding:14px;background:#171923;border:1px solid \${COLORS.bearish};border-radius:10px;margin:16px 0;">
<strong>ATURAN KHUSUS CHOKY PINKY</strong>
<p style="font-size:18px;color:\${COLORS.bearish};"><strong>3 KALI SL = STOP TRADING HARI ITU</strong></p>
<p>Jika sudah mengalami tiga kali stop loss dalam satu hari, hentikan trading untuk hari tersebut.</p>
<p>Jangan mencari transaksi keempat hanya karena ingin mengembalikan kerugian. Evaluasi kembali kondisi market, strategi, dan psikologi.</p>
</div>

<h3>17.29 Studi Kasus: Dua Trader dengan Modal Sama</h3>

<p>Bayangkan dua orang memulai trading dengan modal yang sama.</p>

<p><strong>Trader A — Mengejar Sensasi</strong></p>
<ul>
<li>Masuk karena candle bergerak cepat.</li>
<li>Tidak menghitung risiko.</li>
<li>Memperbesar lot setelah loss.</li>
<li>Menggeser stop loss.</li>
<li>Tidak memiliki batas berhenti.</li>
</ul>

<p><strong>Trader B — Mengikuti Sistem</strong></p>
<ul>
<li>Menunggu setup sesuai aturan.</li>
<li>Menghitung risiko sebelum entry.</li>
<li>Menggunakan ukuran posisi berdasarkan perhitungan.</li>
<li>Menerima kerugian ketika analisis invalid.</li>
<li>Mencatat dan mengevaluasi hasil.</li>
</ul>

<p>Apakah Trader B pasti profit? Tidak.</p>

<p>Trader B tetap dapat mengalami kerugian. Perbedaannya adalah proses pengambilan keputusan yang lebih terukur dan lebih mudah dievaluasi.</p>

<h3>17.30 Latihan: Kenali Perilaku Trading Kamu</h3>

<p>Jawab pertanyaan berikut secara jujur:</p>

<ol>
<li>Apakah kamu pernah entry hanya karena bosan?</li>
<li>Apakah kamu pernah memperbesar lot setelah loss?</li>
<li>Apakah kamu pernah menggeser stop loss karena takut rugi?</li>
<li>Apakah kamu pernah terus trading setelah batas kerugian tercapai?</li>
<li>Apakah kamu mempunyai aturan entry dan exit tertulis?</li>
<li>Apakah kamu menghitung risiko sebelum membuka posisi?</li>
<li>Apakah kamu mempunyai jurnal trading?</li>
<li>Apakah kamu mampu berhenti ketika sudah mencapai tiga kali SL?</li>
<li>Apakah kamu mampu menerima hari tanpa transaksi?</li>
<li>Apakah kamu menggunakan uang kebutuhan hidup untuk trading?</li>
</ol>

<p>Tujuan latihan ini bukan untuk menghakimi diri sendiri. Tujuannya adalah mengenali kebiasaan yang perlu diperbaiki.</p>

<h3>17.31 Kapan Harus Berhenti dan Mencari Bantuan?</h3>

<p>Jika aktivitas trading mulai sulit dikendalikan, mengganggu hubungan keluarga, pekerjaan, tidur, atau kondisi keuangan, jangan abaikan tanda tersebut.</p>

<p>Ambil jeda dari aktivitas trading. Jangan menggunakan utang atau uang kebutuhan hidup untuk mengejar kerugian.</p>

<p>Jika merasa tidak mampu menghentikan perilaku mengejar kerugian, pertimbangkan berbicara dengan orang tepercaya atau tenaga profesional yang sesuai.</p>

<h3>17.32 Kesimpulan Besar Level 17</h3>

<p>Judol dan trading bukan hal yang sama dari sisi mekanisme. Namun, trading dapat berubah menjadi aktivitas yang menyerupai perjudian ketika dilakukan tanpa aturan dan pengendalian risiko.</p>

<p>Trader yang bertanggung jawab perlu memahami:</p>

<ul>
<li>Probabilitas dan ketidakpastian.</li>
<li>Win rate dan risk-reward.</li>
<li>Expectancy dan biaya transaksi.</li>
<li>Position sizing dan stop loss.</li>
<li>Drawdown dan risiko kehilangan modal.</li>
<li>Trading edge dan pengujian strategi.</li>
<li>Psikologi dan pengendalian emosi.</li>
<li>Jurnal dan evaluasi.</li>
<li>Kapan harus berhenti.</li>
</ul>

<div style="padding:16px;background:#171923;border-left:3px solid \${COLORS.gold};margin:18px 0;">
<strong>PESAN PENUTUP CHOKY PINKY</strong>
<p>Jangan sampai kamu mengira sedang membangun masa depan melalui trading, padahal setiap hari hanya mengejar sensasi kemenangan dan berusaha membalas kekalahan.</p>
<p>Trader yang matang bukan orang yang selalu benar membaca market.</p>
<p>Trader yang matang adalah orang yang mampu menunggu, menghitung risiko, menerima kesalahan, mengevaluasi data, dan berhenti ketika waktunya berhenti.</p>
<p><strong>Market tidak wajib memberikan uang kepadamu. Tugasmu adalah mengelola keputusan dan risiko yang berada dalam kendalimu.</strong></p>
</div>

<h3>17.33 Ujian Pemahaman Level 17</h3>

<p>Gunakan pertanyaan berikut untuk menguji pemahaman setelah menyelesaikan seluruh materi.</p>

<ol>
<li>Apa yang dimaksud dengan house edge?</li>
<li>Mengapa RTP tidak menjamin hasil individu?</li>
<li>Mengapa trading tidak otomatis memiliki keunggulan statistik?</li>
<li>Apa perbedaan win rate dan expectancy?</li>
<li>Bagaimana cara menghitung win rate impas?</li>
<li>Mengapa memperbesar lot setelah loss dapat berbahaya?</li>
<li>Apa yang dimaksud dengan drawdown?</li>
<li>Mengapa backtest belum menjamin hasil masa depan?</li>
<li>Apa fungsi trading journal?</li>
<li>Apa yang harus dilakukan setelah tiga kali stop loss dalam sehari?</li>
</ol>

<h3>17.34 Prinsip yang Harus Dibawa ke Level Berikutnya</h3>

<p>Sebelum melanjutkan pembelajaran, pastikan kamu memahami lima prinsip berikut:</p>

<ol>
<li><strong>Jangan mengejar sensasi.</strong> Entry harus memiliki alasan.</li>
<li><strong>Jangan mengejar kerugian.</strong> Loss adalah bagian dari ketidakpastian.</li>
<li><strong>Jangan mengabaikan risiko.</strong> Hitung potensi kerugian sebelum entry.</li>
<li><strong>Jangan menganggap hasil singkat sebagai bukti.</strong> Evaluasi strategi dengan data yang memadai.</li>
<li><strong>Jangan takut berhenti.</strong> Tidak trading juga merupakan keputusan.</li>
</ol>

<blockquote>
"Belajar trading bukan perlombaan siapa yang paling cepat profit. Kita sedang membangun kemampuan agar setiap keputusan memiliki alasan dan setiap risiko memiliki batas."
<br><strong>— Choky Pinky</strong>
</blockquote>

<div style="padding:14px;border:1px solid \${COLORS.grid};border-radius:10px;margin:16px 0;">
<strong>CATATAN EDUKASI</strong>
<p>Materi ini ditujukan untuk edukasi psikologi, probabilitas, dan manajemen risiko. Bukan saran investasi atau ajakan berjudi. Trading mengandung risiko kehilangan sebagian atau seluruh modal. Tidak ada strategi yang menjamin keuntungan. Jangan menggunakan uang kebutuhan hidup atau dana pinjaman untuk aktivitas berisiko.</p>
</div>
`;

// ======================================================
// DATA LEVEL 17
// ======================================================

const level17 = {
  title: "Judol vs Trading Mirip di Layar, Beda 180 Derajat",
  description:
    "Materi lengkap tentang perbedaan judi online dan trading, psikologi, probabilitas, expectancy, risk-reward, position sizing, drawdown, martingale, trading edge, backtesting, jurnal, dan disiplin risiko.",
  lessons: [
    {
      title: "Bagian 1 — Judol vs Trading: Memahami Perbedaannya",
      content: part17
    },
    {
      title: "Bagian 2 — Deep Dive: Matematika, Risiko, dan Disiplin",
      content: part17DeepDive
    }
  ]
};

export default level17;
