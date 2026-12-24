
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
// LEVEL 17: JUDOL VS TRADING
// ======================================================

const part17 = `
<h2>17. JUDOL VS TRADING: MIRIP DI LAYAR, BEDA 180 DERAJAT</h2>
<p><strong>Membedakan aktivitas yang mengejar sensasi dengan proses mengambil keputusan berdasarkan aturan, data, dan risiko.</strong></p>

<p>Welcome back, trader! Di materi kali ini kita akan membahas sesuatu yang kelihatannya sederhana, tetapi penting banget: kenapa trading bisa terlihat seperti judi online, padahal keduanya punya mekanisme yang berbeda?</p>

<p>Coba perhatikan layar. Ada warna merah dan hijau, saldo yang naik-turun, angka yang bergerak cepat, dan rasa tegang ketika menunggu hasil. Dari sisi tampilan, keduanya memang bisa terasa mirip.</p>

<p>Tapi, Choky mau kamu ingat satu hal: <strong>tampilan yang mirip tidak berarti cara kerja dan dasar matematikanya sama.</strong> Trading pun bisa berubah menjadi aktivitas spekulatif yang menyerupai judi kalau dilakukan tanpa sistem, tanpa batas risiko, dan hanya mengandalkan tebakan.</p>

<h3>17.1 Kemiripan di Permukaan: Warna, Saldo, dan Dopamin</h3>

<p>Dalam judi online maupun trading, pengguna bisa melihat angka bergerak, hasil yang berubah cepat, warna merah-hijau, dan sensasi menunggu hasil. Ketika menang, seseorang bisa merasakan dorongan senang dan ingin mengulang pengalaman tersebut.</p>

<p>Di sinilah jebakannya. Otak bisa lebih fokus mengejar sensasi daripada memeriksa kualitas keputusan.</p>

<p>Contohnya:</p>
<ul>
<li>Baru profit satu kali, langsung ingin entry lagi karena merasa sedang hoki.</li>
<li>Baru loss, langsung ingin membuka posisi baru supaya uang yang hilang cepat kembali.</li>
<li>Harga bergerak cepat, lalu muncul pikiran, "Wah, kalau tidak masuk sekarang pasti ketinggalan!"</li>
<li>Saldo berubah, sehingga perhatian hanya tertuju pada uang, bukan pada apakah aturan sudah dijalankan.</li>
</ul>

<p>Kalau keputusanmu mulai dikendalikan oleh sensasi tersebut, berhenti sejenak. Jangan biarkan layar mengambil alih kendali pikiranmu.</p>

<h3>17.2 Variable Ratio dan Jebakan Kemenangan yang Tidak Terduga</h3>

<p>Pada permainan slot, hasil putaran ditentukan oleh sistem permainan dan Random Number Generator (RNG). Kemenangan dapat muncul secara tidak terduga. Pola penguatan yang tidak pasti seperti ini dikenal dalam psikologi perilaku sebagai <em>variable-ratio reinforcement</em>.</p>

<p>Karena hasil baik bisa muncul setelah beberapa kali kalah, seseorang dapat terdorong untuk terus mencoba. Ia mulai berpikir bahwa kemenangan berikutnya mungkin sudah dekat, padahal setiap putaran pada sistem yang independen tidak memiliki kewajiban untuk membayar kekalahan sebelumnya.</p>

<p>Di trading, jebakan psikologis yang mirip bisa muncul ketika harga hampir menyentuh take profit lalu berbalik, atau ketika beberapa posisi mengalami loss berurutan.</p>

<p>Pikiran seperti ini perlu diwaspadai:</p>
<ul>
<li>"Tadi tinggal sedikit lagi kena TP. Entry sekali lagi, pasti dapat."</li>
<li>"Sudah tiga kali loss, masa transaksi berikutnya loss lagi?"</li>
<li>"Market sudah mengambil uangku, sekarang harus mengembalikannya."</li>
</ul>

<p>Market tidak punya utang kemenangan kepadamu. Hasil transaksi sebelumnya tidak membuat transaksi berikutnya wajib profit.</p>

<h3>17.3 Ilusi Hampir Menang dan Perilaku Double Down</h3>

<p><strong>Near-miss effect</strong> adalah kondisi ketika seseorang merasa hampir mendapatkan hasil yang diinginkan. Pada slot, simbol mungkin terlihat hampir sejajar. Dalam trading, harga mungkin tinggal sedikit lagi menyentuh target, tetapi kemudian berbalik arah.</p>

<p>Hampir berhasil bukan berarti peluang berikutnya otomatis lebih besar.</p>

<p>Respons yang berbahaya adalah melakukan <em>double down</em>: menambah taruhan atau memperbesar ukuran posisi hanya karena ingin mengejar hasil yang tadi hampir didapatkan.</p>

<p>Dalam trading, memperbesar lot setelah loss tanpa perhitungan akan meningkatkan risiko. Itu bukan strategi pemulihan; itu bisa menjadi cara mempercepat kerusakan akun.</p>

<div style="padding:12px;border-left:3px solid ${COLORS.bearish};background:#171923;margin:16px 0;">
<strong>WARNING CHOKY PINKY</strong>
<p>Jangan menambah lot hanya karena merasa market hampir memberikan profit atau karena ingin membalas loss. Ukuran posisi harus ditentukan dari aturan risiko, bukan dari rasa kesal, penasaran, atau ingin cepat balik modal.</p>
</div>

<h3>17.4 Hukum Matematika: House Edge pada Slot</h3>

<p>Permainan slot umumnya menggunakan RNG untuk menentukan hasil putaran sesuai aturan dan konfigurasi permainan. Salah satu konsep pentingnya adalah <strong>house edge</strong>, yaitu keunggulan matematis yang dimiliki penyelenggara permainan dalam jangka panjang.</p>

<p>Misalnya, sebuah permainan memiliki RTP (Return to Player) teoretis 95%. Secara sederhana, angka itu berarti pengembalian teoretis kepada pemain adalah Rp95 dari setiap Rp100 taruhan yang diputar dalam jumlah permainan yang sangat besar dan sesuai asumsi permainan. Selisih rata-rata teoretis Rp5 merupakan bagian yang menjadi keunggulan penyelenggara.</p>

<p>Contoh Rp100.000 bukan berarti setiap orang pasti langsung kehilangan tepat Rp5.000 dalam satu sesi. Hasil individu bisa sangat bervariasi. Namun, dalam jangka panjang, desain permainan memberikan keunggulan matematis kepada penyelenggara.</p>

<p>Jadi, bermain lebih lama bukan cara untuk mengalahkan house edge. Semakin banyak putaran, hasil rata-rata cenderung semakin mendekati karakter matematis permainan tersebut.</p>

<h3>17.5 Trading Tidak Memiliki House Edge Tetap Seperti Slot, tetapi Bukan Berarti Pasti Untung</h3>

<p>Trading di pasar keuangan memiliki mekanisme berbeda. Harga terbentuk dari interaksi pembeli dan penjual, likuiditas, informasi ekonomi, kebijakan, sentimen, serta berbagai keputusan pelaku pasar.</p>

<p>Tidak ada jaminan bahwa setiap trader memiliki keunggulan. Trader harus membuktikan apakah aturan strateginya memiliki hasil yang positif setelah memperhitungkan spread, komisi, swap, slippage, dan kesalahan eksekusi.</p>

<p><strong>Trading bukan otomatis investasi yang menguntungkan.</strong> Tanpa metode yang teruji, hasil trading bisa saja menyerupai perjudian: masuk karena tebakan, memperbesar posisi karena emosi, dan berharap keberuntungan menyelamatkan akun.</p>

<table style="width:100%;border-collapse:collapse;margin:12px 0;font-size:12px;">
<thead>
<tr style="background:#202431;">
<th style="padding:9px;border:1px solid #303747;">Aspek</th>
<th style="padding:9px;border:1px solid #303747;">Slot / Judi Online</th>
<th style="padding:9px;border:1px solid #303747;">Trading yang disiplin</th>
</tr>
</thead>
<tbody>
<tr><td style="padding:9px;border:1px solid #303747;"><strong>Sumber hasil</strong></td><td style="padding:9px;border:1px solid #303747;">Hasil permainan ditentukan sistem permainan, termasuk RNG dan aturan payout.</td><td style="padding:9px;border:1px solid #303747;">Hasil dipengaruhi pergerakan pasar, keputusan pelaku pasar, dan kualitas eksekusi.</td></tr>
<tr><td style="padding:9px;border:1px solid #303747;"><strong>Keunggulan</strong></td><td style="padding:9px;border:1px solid #303747;">Umumnya terdapat house edge pada permainan.</td><td style="padding:9px;border:1px solid #303747;">Keunggulan strategi harus diuji; tidak otomatis dimiliki trader.</td></tr>
<tr><td style="padding:9px;border:1px solid #303747;"><strong>Risiko</strong></td><td style="padding:9px;border:1px solid #303747;">Hasil taruhan tidak dapat dikendalikan pemain.</td><td style="padding:9px;border:1px solid #303747;">Trader dapat merencanakan batas risiko, tetapi stop loss tidak menjamin harga tereksekusi tepat pada harga yang diminta.</td></tr>
<tr><td style="padding:9px;border:1px solid #303747;"><strong>Evaluasi</strong></td><td style="padding:9px;border:1px solid #303747;">Putaran independen tidak menjadi lebih menguntungkan karena kekalahan sebelumnya.</td><td style="padding:9px;border:1px solid #303747;">Aturan strategi dapat dievaluasi dari kumpulan data transaksi yang memadai.</td></tr>
<tr><td style="padding:9px;border:1px solid #303747;"><strong>Waktu dan frekuensi</strong></td><td style="padding:9px;border:1px solid #303747;">Lebih banyak putaran tidak menghapus house edge.</td><td style="padding:9px;border:1px solid #303747;">Sampel yang lebih banyak dapat membantu evaluasi, jika datanya relevan dan pengujiannya benar.</td></tr>
</tbody>
</table>

<h3>17.6 Win Rate Bukan Segalanya: Simulasi 40% Win Rate</h3>

<p>Sekarang kita masuk ke contoh angka. Misalkan ada 10 transaksi dengan aturan risiko dan target yang konsisten:</p>
<ul>
<li>6 transaksi loss, masing-masing dibatasi sebesar Rp1.000.000.</li>
<li>4 transaksi profit, masing-masing menghasilkan Rp3.000.000.</li>
</ul>

<p>Perhitungannya:</p>

<div style="padding:14px;background:#171923;border:1px solid ${COLORS.grid};border-radius:10px;margin:12px 0;">
<p><strong>Total kerugian:</strong> 6 × Rp1.000.000 = <span style="color:${COLORS.bearish};">-Rp6.000.000</span></p>
<p><strong>Total keuntungan:</strong> 4 × Rp3.000.000 = <span style="color:${COLORS.bullish};">+Rp12.000.000</span></p>
<div style="border-top:1px solid ${COLORS.grid};padding-top:10px;margin-top:10px;">
<strong>Hasil bersih simulasi: <span style="color:${COLORS.bullish};">+Rp6.000.000</span></strong>
</div>
</div>

<p>Win rate-nya hanya 40%, tetapi hasil kotor simulasi tetap positif karena rata-rata keuntungan per transaksi menang lebih besar daripada kerugian per transaksi kalah.</p>

<p>Dalam satuan R, jika 1R = Rp1.000.000, maka setiap loss adalah -1R dan setiap win adalah +3R. Expectancy teoritisnya:</p>

<div style="padding:14px;background:#171923;border-radius:10px;margin:12px 0;">
<strong>(40% × 3R) − (60% × 1R) = +0,6R per transaksi</strong>
</div>

<p>Angka tersebut belum memperhitungkan biaya transaksi dan mengasumsikan seluruh transaksi menang benar-benar mencapai target +3R serta seluruh transaksi kalah dibatasi -1R. Hasil nyata bisa berbeda.</p>

<p>Bagaimana jika lima loss terjadi lebih dulu? Dengan risiko tetap Rp1.000.000 per transaksi, penurunan awal menjadi -Rp5.000.000. Itu tetap kerugian yang nyata dan harus sanggup ditanggung. Contoh ini bukan janji bahwa empat transaksi berikutnya pasti menang.</p>

<p>Pesan pentingnya: <strong>win rate rendah tidak otomatis berarti strategi buruk, dan win rate tinggi tidak otomatis berarti strategi bagus.</strong> Perhatikan expectancy, ukuran rata-rata menang dan kalah, biaya, drawdown, serta kualitas sampel.</p>

<h3>17.7 Apa yang Harus Direncanakan Sebelum Entry?</h3>

<p>Trader yang disiplin tidak membuka posisi hanya karena candle terlihat menarik. Sebelum masuk, ia harus memiliki rencana yang dapat dijelaskan.</p>

<ol>
<li><strong>Alasan entry:</strong> kondisi apa yang membuat setup layak diambil?</li>
<li><strong>Titik invalidasi:</strong> pada kondisi atau harga berapa analisis dianggap tidak berlaku?</li>
<li><strong>Stop loss:</strong> di mana batas kerugian direncanakan?</li>
<li><strong>Position sizing:</strong> berapa ukuran posisi yang sesuai dengan nilai risiko dan jarak stop loss?</li>
<li><strong>Target dan exit:</strong> bagaimana rencana mengambil keuntungan atau keluar jika konteks berubah?</li>
<li><strong>No-trade condition:</strong> kapan kamu memilih tidak masuk pasar?</li>
</ol>

<p>Kalau kamu belum bisa menjawab pertanyaan-pertanyaan tersebut, jangan buru-buru menekan tombol BUY atau SELL.</p>

<h3>17.8 Apa yang Dilakukan Setelah Entry?</h3>

<p>Setelah posisi terbuka, pekerjaan trader belum selesai. Trader tetap perlu mengikuti aturan pengelolaan posisi yang sudah ditentukan.</p>

<ul>
<li>Jangan menggeser stop loss menjauh hanya karena tidak rela menerima kerugian.</li>
<li>Jangan menambah posisi tanpa aturan penambahan posisi yang sudah diuji.</li>
<li>Jika ada berita atau perubahan konteks, ikuti aturan pengelolaan posisi yang telah dibuat. Jangan bereaksi spontan tanpa rencana.</li>
<li>Jika strategi memiliki aturan trailing stop atau penguncian profit, jalankan sesuai definisi sistem.</li>
<li>Catat alasan entry, perubahan yang dilakukan, dan hasil akhirnya.</li>
</ul>

<p>Stop loss juga bukan jaminan kerugian selalu tepat sesuai angka rencana. Saat volatilitas tinggi atau terjadi gap, slippage dapat membuat hasil eksekusi berbeda.</p>

<h3>17.9 Trading Journal: Tempat Menguji Kualitas Keputusan</h3>

<p>Jurnal trading bukan sekadar tempat memamerkan profit. Fungsinya adalah membantu kamu memeriksa apakah keputusan yang diambil sesuai dengan sistem.</p>

<p>Catat setidaknya:</p>
<ul>
<li>Tanggal, instrumen, dan sesi perdagangan.</li>
<li>Kondisi market dan alasan setup.</li>
<li>Harga entry, stop loss, dan target.</li>
<li>Nilai risiko dan ukuran posisi.</li>
<li>Hasil transaksi dalam uang dan R-multiple.</li>
<li>Biaya transaksi jika tersedia.</li>
<li>Apakah aturan dipatuhi?</li>
<li>Apakah keputusan dipengaruhi FOMO, takut, marah, atau keinginan balas dendam?</li>
<li>Screenshot sebelum dan sesudah transaksi.</li>
</ul>

<p>Evaluasi kumpulan transaksi, bukan hanya satu hasil. Satu transaksi profit belum membuktikan keputusanmu benar. Satu transaksi loss juga belum otomatis membuktikan strategimu buruk.</p>

<h3>17.10 Tanda Trading Sudah Berubah Menjadi Judi di Atas Chart</h3>

<p>Coba jujur kepada diri sendiri. Waspadai kebiasaan berikut:</p>

<ul>
<li>Entry tanpa setup yang jelas hanya karena ingin merasakan sensasi.</li>
<li>All-in atau menggunakan ukuran posisi yang tidak masuk akal terhadap modal.</li>
<li>Menghapus atau menggeser stop loss agar tidak perlu menerima loss.</li>
<li>Memperbesar lot untuk mengejar uang yang hilang.</li>
<li>Terus trading setelah batas kerugian harian tercapai.</li>
<li>Menganggap market harus memberikan profit karena sebelumnya sudah rugi.</li>
<li>Menyembunyikan kerugian atau memakai uang kebutuhan hidup untuk mengejar hasil.</li>
</ul>

<p>Kalau beberapa hal tersebut mulai terjadi, hentikan aktivitas trading dan ambil jeda. Jangan memaksa diri untuk terus bertransaksi. Jika aktivitas sudah sulit dikendalikan atau mulai mengganggu kondisi keuangan dan kehidupan sehari-hari, pertimbangkan mencari bantuan dari orang tepercaya atau tenaga profesional.</p>

<h3>17.11 Checklist Sebelum Menekan Tombol BUY atau SELL</h3>

<div style="padding:14px;background:#171923;border:1px solid ${COLORS.grid};border-radius:10px;margin:12px 0;">
<ul>
<li>Apakah setup sesuai aturan strategi?</li>
<li>Apakah titik invalidasi sudah jelas?</li>
<li>Apakah risiko uang sudah dihitung?</li>
<li>Apakah ukuran posisi sesuai batas risiko?</li>
<li>Apakah kondisi market dan berita sudah diperiksa?</li>
<li>Apakah saya masuk karena rencana, bukan karena ingin balas loss atau mengejar sensasi?</li>
<li>Apakah saya siap menerima kemungkinan stop loss?</li>
<li>Apakah lebih baik tidak trading saat ini?</li>
</ul>
</div>

<div style="padding:12px;border-left:3px solid ${COLORS.gold};background:#171923;margin:16px 0;">
<strong>TIPS CHOKY PINKY</strong>
<p>Trading itu bukan lomba siapa paling sering klik BUY atau SELL. Kamu tidak dibayar karena sering membuka posisi. Fokuslah pada kualitas setup, perhitungan risiko, dan disiplin menjalankan sistem.</p>
<p>Kalau tidak ada peluang yang sesuai, diam juga keputusan. Jangan sampai chart berubah jadi mesin slot versi kamu sendiri!</p>
</div>

<h3>17.12 Kesimpulan: Bedanya Ada pada Cara Mengambil Keputusan</h3>

<p>Slot memiliki aturan permainan dan house edge yang menguntungkan penyelenggara dalam jangka panjang. Trading memiliki hasil yang dipengaruhi pasar, tetapi trader tidak otomatis mempunyai keunggulan statistik.</p>

<p>Trading baru bisa dijalankan sebagai proses yang terukur ketika kamu memiliki aturan yang jelas, menguji strategi dengan data, menghitung risiko, memperhitungkan biaya, dan mengevaluasi keputusan secara konsisten.</p>

<p>Namun, jangan salah paham: stop loss tidak menghilangkan risiko, jurnal tidak menjamin profit, dan hasil backtest tidak menjamin hasil masa depan.</p>

<blockquote>
"Kalau masuk market hanya karena ingin sensasi, chart bisa berubah jadi tempat berjudi. Tapi kalau kamu punya aturan, mengukur risiko, dan mengevaluasi data, setidaknya setiap keputusan punya alasan yang bisa dipertanggungjawabkan."
<br><strong>— Choky Pinky</strong>
</blockquote>

<div style="padding:14px;border:1px solid ${COLORS.grid};border-radius:10px;margin:16px 0;">
<strong>CATATAN EDUKASI</strong>
<p>Materi ini bertujuan untuk edukasi literasi psikologi, probabilitas, dan manajemen risiko. Materi ini bukan saran investasi, bukan ajakan untuk melakukan trading, dan bukan ajakan untuk berjudi. Trading mengandung risiko kehilangan sebagian atau seluruh modal. Gunakan pemahaman risiko dan jangan memakai dana kebutuhan hidup.</p>
</div>
`;

const level17 = {
  title: "Judol vs Trading: Mirip di Layar, Beda 180 Derajat",
  description:
    "Memahami perbedaan judi online dan trading melalui psikologi, probabilitas, house edge, expectancy, manajemen risiko, dan disiplin eksekusi.",
  lessons: [
    {
      title: "Judol vs Trading: Psikologi, Probabilitas & Disiplin",
      content: part17
    }
  ]
};

export default level17;
