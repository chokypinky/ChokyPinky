
const part1 = `
<h2>1. MEMAHAMI KONSEP IMBALANCE</h2>
<p><strong>Membaca ketidakseimbangan antara tekanan buyer dan seller, lalu menunggu harga kembali ke area yang direncanakan.</strong></p>

<h3>1.1 Apa Itu Imbalance?</h3>
<p>Imbalance adalah kondisi ketika pergerakan harga berlangsung cepat dan agresif sehingga meninggalkan area pergerakan yang relatif minim overlap. Kondisi ini sering terlihat melalui candle impulsif atau rangkaian candle yang menunjukkan dominasi buyer maupun seller.</p>
<p>Dalam metode Choky Pinky, imbalance digunakan sebagai area pemantauan. Trader menunggu harga kembali untuk mengisi area tersebut sebelum mengevaluasi peluang entry.</p>
<p><strong>Catatan:</strong> harga tidak wajib kembali mengisi setiap imbalance. Imbalance bukan jaminan harga akan kembali atau berbalik arah.</p>

<h3>1.2 Mengapa Imbalance Terbentuk?</h3>
<ul>
<li><strong>Buyer dominan:</strong> tekanan beli mendorong harga naik dengan impuls bullish.</li>
<li><strong>Seller dominan:</strong> tekanan jual mendorong harga turun dengan impuls bearish.</li>
<li><strong>Perpindahan cepat:</strong> harga bergerak agresif dan meninggalkan area yang relatif sedikit mengalami overlap.</li>
</ul>
<p>Chart memperlihatkan jejak pergerakan harga, bukan seluruh informasi transaksi yang terjadi di pasar. Karena itu, bentuk candle harus dibaca sebagai petunjuk, bukan kepastian tentang pelaku pasar.</p>

<h3>1.3 Imbalance dan Fair Value Gap (FVG)</h3>
<p>Istilah imbalance dan Fair Value Gap sering digunakan berdekatan, tetapi penerapannya bisa berbeda antar trader.</p>
<ul>
<li><strong>FVG:</strong> umumnya merujuk pada pola tiga candle ketika wick candle pertama dan candle ketiga tidak saling overlap pada area tertentu.</li>
<li><strong>Imbalance Choky Pinky:</strong> fokus pada area ketidakseimbangan yang dipantau hingga harga mengisi seluruh area sebelum mencari entry di zona Supply/Demand.</li>
</ul>
<p>Perbedaan penting metode ini terletak pada cara eksekusi. Choky Pinky tidak menggunakan sentuhan pertama pada gap sebagai sinyal entry.</p>

<h3>1.4 Prinsip Utama Choky Pinky</h3>
<div style="padding:14px;border-left:3px solid #d7ad62;background:#171923;margin:14px 0;">
<strong>JANGAN ENTRY DI TENGAH GAP</strong>
<p>Tandai imbalance, tunggu harga kembali, dan pastikan seluruh area sudah terisi. Setelah itu, evaluasi Supply/Demand di ujung area dan tunggu konfirmasi sebelum entry.</p>
</div>

<h3>1.5 Imbalance Bukan Sinyal Entry Otomatis</h3>
<p>Menemukan imbalance baru menyelesaikan tahap pemetaan. Sebelum entry, trader masih perlu memeriksa:</p>
<ol>
<li>Apakah imbalance memenuhi kriteria?</li>
<li>Apakah harga sudah mengisi seluruh gap?</li>
<li>Di mana zona Supply atau Demand yang relevan?</li>
<li>Apakah ada reaksi atau konfirmasi struktur?</li>
<li>Di mana letak invalidasi dan berapa risiko transaksi?</li>
</ol>
<p>Jika syarat wajib belum terpenuhi, keputusan yang benar adalah menunggu.</p>

<h3>1.6 Tiga Tahap Membaca Imbalance</h3>
<ol>
<li><strong>Identifikasi:</strong> temukan impuls kuat dan tandai batas imbalance.</li>
<li><strong>Penungguan:</strong> biarkan harga kembali. Jangan mengantisipasi full fill.</li>
<li><strong>Evaluasi entry:</strong> setelah full fill, amati Supply/Demand dan tunggu konfirmasi.</li>
</ol>

<div style="padding:12px;border-left:3px solid #d7ad62;background:#171923;margin:16px 0;">
<strong>TIPS CHOKY PINKY</strong>
<p>Imbalance memberi tahu area mana yang perlu diperhatikan. Imbalance tidak menyuruh kita langsung menekan BUY atau SELL.</p>
</div>
`;

const part2 = `
<h2>2. CARA MENGIDENTIFIKASI IMBALANCE YANG VALID</h2>
<p><strong>Membedakan impuls yang jelas, area yang masih fresh, dan pergerakan biasa yang tidak memenuhi kriteria.</strong></p>

<h3>2.1 Mulai dari Candle Impulsif</h3>
<p>Cari candle atau rangkaian candle yang menunjukkan perpindahan harga secara tegas. Ciri yang dapat diamati:</p>
<ul>
<li>Body relatif besar dibanding candle di sekitarnya.</li>
<li>Penutupan candle berada dekat ujung pergerakan.</li>
<li>Harga bergerak menjauh dari area asal dengan cepat.</li>
<li>Overlap dengan candle sekitar relatif kecil.</li>
<li>Pergerakan menghasilkan displacement yang mudah dikenali.</li>
</ul>
<p>Ukuran candle perlu dinilai relatif terhadap volatilitas instrumen dan timeframe. Candle besar pada M5 belum tentu memiliki arti yang sama dengan candle besar pada H1.</p>

<h3>2.2 Membaca Pola Tiga Candle</h3>
<p>Salah satu cara objektif untuk menandai FVG adalah mengamati tiga candle berurutan. Pada pola bullish, area antara high candle pertama dan low candle ketiga tidak overlap. Pada pola bearish, area antara low candle pertama dan high candle ketiga tidak overlap.</p>
<p>Pola ini membantu menentukan batas area secara konsisten. Namun, aturan Choky Pinky tetap perlu menentukan status fresh, cara menghitung full fill, dan zona ujung yang dipantau.</p>

<h3>2.3 Menentukan Batas Gap</h3>
<ul>
<li>Catat harga batas atas.</li>
<li>Catat harga batas bawah.</li>
<li>Catat arah impuls: bullish atau bearish.</li>
<li>Catat timeframe pembentukan.</li>
<li>Catat tanggal dan waktu pembentukan.</li>
</ul>
<p>Gunakan cara pengukuran yang sama pada setiap chart. Jangan mengubah batas hanya karena ingin mendapatkan entry.</p>

<h3>2.4 Apa Arti Fresh?</h3>
<p>Imbalance disebut fresh apabila area yang ditandai belum disentuh kembali oleh wick atau candle setelah terbentuk. Jika harga sudah masuk ke area tersebut, catat bahwa imbalance tidak lagi fresh untuk setup baru berdasarkan aturan ini.</p>
<p>Jangan menghapus riwayat sentuhan karena informasi tersebut penting untuk review dan backtesting.</p>

<h3>2.5 Fresh, Partial Fill, dan Full Fill</h3>
<ul>
<li><strong>Fresh:</strong> harga belum kembali menyentuh area imbalance.</li>
<li><strong>Partial fill:</strong> harga sudah masuk ke area, tetapi belum mencapai batas sisi seberang gap.</li>
<li><strong>Full fill:</strong> harga sudah mencapai batas sisi seberang dan mengisi seluruh rentang gap.</li>
</ul>
<p>Tentukan sejak awal apakah full fill dinyatakan ketika wick menyentuh batas jauh atau ketika candle close melewati batas tersebut. Gunakan definisi yang sama dalam backtest dan live trading.</p>

<h3>2.6 Contoh Pengisian Gap</h3>
<p>Misalnya imbalance berada pada rentang 2.650–2.655. Harga kemudian bergerak turun dari atas:</p>
<ol>
<li>Harga menyentuh 2.655: gap mulai dimasuki.</li>
<li>Harga bergerak sampai 2.652: gap terisi sebagian.</li>
<li>Harga menyentuh 2.650: seluruh rentang sudah diuji menurut definisi wick-to-boundary.</li>
</ol>
<p>Angka di atas hanya ilustrasi cara membaca rentang, bukan level pasar atau rekomendasi transaksi.</p>

<h3>2.7 Kapan Imbalance Tidak Layak Dipakai?</h3>
<ul>
<li>Batas gap tidak dapat ditentukan secara konsisten.</li>
<li>Pergerakan impulsif tidak jelas.</li>
<li>Area sudah disentuh padahal setup mensyaratkan fresh.</li>
<li>Harga belum mengisi seluruh area.</li>
<li>Zona Supply/Demand di ujung tidak jelas.</li>
<li>Stop loss atau risiko tidak dapat dihitung dengan baik.</li>
</ul>

<h3>2.8 Checklist Identifikasi</h3>
<ol>
<li>Apakah ada impuls yang jelas?</li>
<li>Apakah batas imbalance bisa ditandai secara objektif?</li>
<li>Apakah area masih fresh?</li>
<li>Apakah timeframe dan waktu pembentukan sudah dicatat?</li>
<li>Apakah definisi full fill sudah diterapkan secara konsisten?</li>
</ol>

<div style="padding:12px;border-left:3px solid #d7ad62;background:#171923;margin:16px 0;">
<strong>CATATAN CHOKY PINKY</strong>
<p>Jika melihat chart yang sama menghasilkan batas gap berbeda jauh, aturan identifikasi perlu diperjelas sebelum dipakai untuk entry.</p>
</div>
`;

const part3 = `
<h2>3. HUBUNGAN IMBALANCE DENGAN SUPPLY DAN DEMAND</h2>
<p><strong>Imbalance menjadi area penantian, sedangkan Supply/Demand menjadi area evaluasi entry setelah pengisian penuh.</strong></p>

<h3>3.1 Mengapa Mencari Zona di Ujung Gap?</h3>
<p>Dalam pendekatan Choky Pinky, entry tidak dilakukan di tengah imbalance. Setelah gap terisi penuh, perhatian diarahkan ke area asal dorongan harga atau zona Supply/Demand yang berada di ujung pergerakan.</p>
<p>Trader menunggu harga menyelesaikan retracement, kemudian mengamati apakah area asal impuls masih menunjukkan reaksi. Zona bukan jaminan harga akan berbalik.</p>

<h3>3.2 Apa Itu Demand?</h3>
<p>Demand adalah area harga yang sebelumnya menjadi titik awal dorongan naik yang kuat. Area tersebut dapat terlihat sebagai konsolidasi, candle kecil, atau base sebelum impuls bullish.</p>
<ul>
<li>Harga membentuk konsolidasi atau pergerakan relatif sempit.</li>
<li>Terjadi dorongan bullish yang jelas meninggalkan area.</li>
<li>Pergerakan dapat membentuk imbalance.</li>
<li>Area asal dorongan ditandai sebagai kandidat Demand.</li>
</ul>

<h3>3.3 Apa Itu Supply?</h3>
<p>Supply adalah area harga yang sebelumnya menjadi titik awal dorongan turun yang kuat. Area asalnya dapat terlihat sebagai base atau candle ragu-ragu sebelum impuls bearish.</p>
<ul>
<li>Harga membentuk base atau konsolidasi.</li>
<li>Terjadi dorongan bearish yang jelas.</li>
<li>Pergerakan meninggalkan area dengan displacement.</li>
<li>Area asal dorongan ditandai sebagai kandidat Supply.</li>
</ul>

<h3>3.4 Candle Ragu-Ragu dan Base</h3>
<p>Doji atau candle kecil dapat menjadi petunjuk adanya jeda sebelum impuls, tetapi satu doji saja tidak otomatis menjadi zona berkualitas. Perhatikan apakah setelahnya benar-benar muncul displacement dan apakah batas zona bisa ditentukan dengan jelas.</p>

<h3>3.5 Memetakan Zona</h3>
<ol>
<li>Temukan impuls yang membentuk imbalance.</li>
<li>Telusuri ke belakang untuk menemukan base atau candle asal dorongan.</li>
<li>Tandai batas zona Supply/Demand menggunakan aturan konsisten.</li>
<li>Catat apakah zona masih fresh atau sudah pernah diuji.</li>
<li>Hubungkan zona dengan imbalance yang sedang dipantau.</li>
</ol>

<h3>3.6 Jangan Memaksakan Zona</h3>
<p>Jika tidak ada zona yang jelas di ujung imbalance, jangan menggambar zona hanya agar ada alasan entry. Setup yang tidak lengkap lebih baik dilewati.</p>

<h3>3.7 Zona dan Invalidasi</h3>
<p>Zona adalah area kerja, bukan garis ajaib. Sebelum entry, tentukan kondisi yang menunjukkan ide trading tidak lagi valid. Dalam metode ini, penempatan SL mengikuti struktur konfirmasi: di bawah HL untuk BUY dan di atas LH untuk SELL.</p>

<div style="padding:12px;border-left:3px solid #d7ad62;background:#171923;margin:16px 0;">
<strong>PRINSIP CHOKY PINKY</strong>
<p>Jangan hanya bertanya di mana gap berada. Cari tahu dari mana dorongan itu berasal dan apakah zona asalnya benar-benar bisa dipetakan.</p>
</div>
`;

const part4 = `
<h2>4. ALUR ENTRY BUY CHOKY PINKY</h2>
<p><strong>Menunggu imbalance bullish terisi penuh, lalu mengevaluasi Demand di ujung area.</strong></p>

<h3>4.1 Tahap A — Temukan Impuls Bullish</h3>
<p>Identifikasi dorongan naik yang kuat. Pastikan pergerakan membentuk imbalance sesuai definisi sistem. Tandai rentang gap dan catat timeframe pembentukannya.</p>

<h3>4.2 Tahap B — Tandai Kandidat Demand</h3>
<p>Telusuri area asal impuls bullish. Cari base, candle kecil, atau fase ragu-ragu sebelum harga bergerak naik. Tandai kandidat Demand di ujung pergerakan.</p>

<h3>4.3 Tahap C — Tunggu Harga Turun</h3>
<p>Jangan entry hanya karena harga mulai mendekati imbalance. Biarkan harga melakukan retracement. Jika harga hanya menyentuh tepi gap lalu memantul tanpa mengisi seluruh rentang, setup Choky Pinky belum terpenuhi dan harus dilewati.</p>

<h3>4.4 Tahap D — Pastikan Full Fill</h3>
<p>Periksa apakah harga sudah mencapai batas sisi seberang gap sesuai definisi full fill. Jangan mengubah standar wick menjadi close hanya karena ingin menganggap setup valid.</p>

<h3>4.5 Tahap E — Amati Reaksi di Demand</h3>
<p>Setelah full fill, amati perilaku harga di area Demand. Contoh hal yang dapat dievaluasi:</p>
<ul>
<li>Tekanan bearish mulai melemah.</li>
<li>Terbentuk Higher Low (HL) pada struktur kecil.</li>
<li>Harga mulai membentuk Higher High setelah reaksi.</li>
<li>Ada candle penolakan atau reaksi bullish sesuai kriteria.</li>
</ul>
<p>HL dan konfirmasi harus memiliki definisi objektif. Tentukan timeframe konfirmasi dan definisi swing sebelum backtest.</p>

<h3>4.6 Tahap F — Entry dan Risiko</h3>
<ul>
<li><strong>Entry:</strong> dilakukan setelah muncul konfirmasi BUY sesuai aturan sistem.</li>
<li><strong>Stop Loss:</strong> diletakkan di bawah Higher Low (HL) yang menjadi dasar konfirmasi entry.</li>
<li><strong>Take Profit:</strong> target minimal Risk:Reward 1:1,5.</li>
<li><strong>Ukuran posisi:</strong> dihitung berdasarkan jarak Entry ke SL dan batas risiko akun.</li>
</ul>
<p>Pastikan SL memiliki jarak yang cukup dari HL agar tidak mudah tersentuh oleh pergerakan harga normal. Jangan memperlebar SL setelah entry hanya karena takut terkena kerugian.</p>

<h3>4.7 Contoh Perhitungan BUY</h3>
<ul>
<li>Entry BUY: 3.000</li>
<li>Higher Low: 2.990</li>
<li>Stop Loss: 2.988</li>
<li>Risiko: 12 poin</li>
<li>Target minimal: 3.018</li>
<li>Potensi reward: 18 poin</li>
<li>Risk:Reward: 1:1,5</li>
</ul>
<p>Angka tersebut hanya ilustrasi perhitungan, bukan rekomendasi harga transaksi.</p>

<h3>4.8 Kondisi Setup BUY Dibatalkan</h3>
<ul>
<li>Harga hanya menyentuh tepi imbalance lalu langsung memantul.</li>
<li>Imbalance belum full fill.</li>
<li>Zona Demand tidak jelas atau tidak relevan.</li>
<li>Higher Low untuk dasar SL belum terbentuk dengan jelas.</li>
<li>Target tidak menyediakan ruang minimal 1:1,5.</li>
<li>Risiko transaksi tidak sesuai batas yang ditentukan.</li>
</ul>

<h3>4.9 Checklist BUY</h3>
<ol>
<li>Imbalance bullish sudah ditandai.</li>
<li>Area awal impuls dan Demand sudah dipetakan.</li>
<li>Harga sudah mengisi seluruh gap.</li>
<li>Reaksi bullish dan HL sudah terkonfirmasi.</li>
<li>SL sudah diletakkan di bawah HL.</li>
<li>Target minimal 1:1,5 sudah tersedia.</li>
<li>Belum mencapai batas maksimal tiga kali SL dalam sehari.</li>
</ol>

<div style="padding:12px;border-left:3px solid #d7ad62;background:#171923;margin:16px 0;">
<strong>INGAT</strong>
<p>BUY bukan karena harga turun ke imbalance. BUY baru dipertimbangkan setelah gap terisi penuh dan Demand menunjukkan reaksi yang sesuai aturan.</p>
</div>
`;

const part5 = `
<h2>5. ALUR ENTRY SELL CHOKY PINKY</h2>
<p><strong>Menunggu imbalance bearish terisi penuh, lalu mengevaluasi Supply di ujung area.</strong></p>

<h3>5.1 Tahap A — Temukan Impuls Bearish</h3>
<p>Identifikasi dorongan turun yang kuat dan jelas. Tandai imbalance bearish berdasarkan batas candle yang digunakan dalam sistem. Catat timeframe dan waktu pembentukannya.</p>

<h3>5.2 Tahap B — Tandai Kandidat Supply</h3>
<p>Telusuri area asal dorongan bearish. Cari base, candle kecil, atau fase ragu-ragu sebelum harga jatuh. Area asal tersebut menjadi kandidat Supply untuk dipantau.</p>

<h3>5.3 Tahap C — Tunggu Harga Naik</h3>
<p>Jangan langsung SELL ketika harga mulai naik menuju gap. Tunggu retracement berlangsung. Jika harga hanya menyentuh tepi gap kemudian turun lagi tanpa mengisi seluruh gap, jangan memaksakan entry.</p>

<h3>5.4 Tahap D — Pastikan Full Fill</h3>
<p>Harga harus mencapai batas sisi seberang gap sesuai definisi full fill. Periksa chart dengan teliti dan jangan menyamakan partial fill dengan full fill.</p>

<h3>5.5 Tahap E — Amati Reaksi di Supply</h3>
<p>Setelah gap terisi penuh, evaluasi apakah Supply menunjukkan reaksi bearish yang sesuai. Contohnya:</p>
<ul>
<li>Tekanan bullish mulai melemah.</li>
<li>Terbentuk Lower High (LH) pada struktur kecil.</li>
<li>Harga membentuk Lower Low setelah reaksi.</li>
<li>Ada candle penolakan atau reaksi bearish sesuai kriteria.</li>
</ul>
<p>Konfirmasi harus memiliki definisi objektif. Gunakan timeframe dan aturan swing yang sama selama pengujian.</p>

<h3>5.6 Tahap F — Entry dan Risiko</h3>
<ul>
<li><strong>Entry:</strong> dilakukan setelah muncul konfirmasi SELL sesuai aturan sistem.</li>
<li><strong>Stop Loss:</strong> diletakkan di atas Lower High (LH) yang menjadi dasar konfirmasi entry.</li>
<li><strong>Take Profit:</strong> target minimal Risk:Reward 1:1,5.</li>
<li><strong>Ukuran posisi:</strong> dihitung berdasarkan jarak Entry ke SL dan batas risiko akun.</li>
</ul>
<p>Pastikan SL memiliki jarak yang cukup dari LH agar tidak mudah tersentuh oleh pergerakan harga normal. Jangan memperlebar SL setelah entry karena emosi.</p>

<h3>5.7 Contoh Perhitungan SELL</h3>
<ul>
<li>Entry SELL: 3.000</li>
<li>Lower High: 3.010</li>
<li>Stop Loss: 3.012</li>
<li>Risiko: 12 poin</li>
<li>Target minimal: 2.982</li>
<li>Potensi reward: 18 poin</li>
<li>Risk:Reward: 1:1,5</li>
</ul>
<p>Angka tersebut hanya ilustrasi perhitungan, bukan rekomendasi harga transaksi.</p>

<h3>5.8 Kondisi Setup SELL Dibatalkan</h3>
<ul>
<li>Harga hanya menyentuh tepi gap dan langsung turun.</li>
<li>Gap belum terisi seluruhnya.</li>
<li>Supply tidak jelas atau tidak relevan.</li>
<li>Lower High untuk dasar SL belum terbentuk dengan jelas.</li>
<li>Target tidak menyediakan ruang minimal 1:1,5.</li>
<li>Risiko transaksi melebihi batas yang ditentukan.</li>
</ul>

<h3>5.9 Checklist SELL</h3>
<ol>
<li>Imbalance bearish sudah ditandai.</li>
<li>Area asal impuls dan Supply sudah dipetakan.</li>
<li>Harga sudah mengisi seluruh gap.</li>
<li>Reaksi bearish dan LH sudah terkonfirmasi.</li>
<li>SL sudah diletakkan di atas LH.</li>
<li>Target minimal 1:1,5 sudah tersedia.</li>
<li>Batas maksimal tiga kali SL sehari belum tercapai.</li>
</ol>

<div style="padding:12px;border-left:3px solid #d7ad62;background:#171923;margin:16px 0;">
<strong>INGAT</strong>
<p>SELL bukan karena harga naik menyentuh imbalance. SELL baru dipertimbangkan setelah gap terisi penuh dan Supply menunjukkan reaksi yang sesuai aturan.</p>
</div>
`;

const part6 = `
<h2>6. STOP LOSS, TAKE PROFIT, DAN MANAJEMEN RISIKO</h2>
<p><strong>Menentukan SL berdasarkan struktur market dan menjaga Risk:Reward minimal 1:1,5.</strong></p>

<h3>6.1 Aturan Stop Loss Choky Pinky</h3>
<p>Stop Loss mengikuti struktur market setelah konfirmasi entry terbentuk. Penempatan SL tidak lagi menggunakan patokan tetap 50 pips dari ujung zona.</p>
<ul>
<li><strong>BUY:</strong> SL diletakkan di bawah Higher Low (HL) yang menjadi dasar konfirmasi BUY.</li>
<li><strong>SELL:</strong> SL diletakkan di atas Lower High (LH) yang menjadi dasar konfirmasi SELL.</li>
</ul>
<p>HL dan LH harus terlihat jelas pada timeframe konfirmasi. Jangan memilih swing secara asal hanya untuk mendapatkan jarak SL yang lebih kecil.</p>

<h3>6.2 Mengapa SL Mengikuti HL dan LH?</h3>
<p>Higher Low merupakan struktur yang mendukung skenario bullish. Jika harga turun melewati titik tersebut, struktur yang menjadi dasar BUY dapat dianggap tidak lagi valid.</p>
<p>Lower High merupakan struktur yang mendukung skenario bearish. Jika harga naik melewati titik tersebut, struktur yang menjadi dasar SELL dapat dianggap tidak lagi valid.</p>
<p>Penempatan SL di luar struktur tersebut membantu menentukan batas invalidasi ide trading. Buffer yang wajar dapat dipertimbangkan sesuai volatilitas dan spesifikasi instrumen, tanpa mengabaikan batas risiko uang.</p>

<h3>6.3 Aturan Take Profit Minimal 1:1,5</h3>
<p>Setiap transaksi harus memiliki potensi Risk:Reward minimal 1:1,5 sebelum entry dilakukan. Artinya, potensi keuntungan minimal 1,5 kali nilai risiko.</p>
<ul>
<li>Risiko 10 poin → target minimal 15 poin.</li>
<li>Risiko 20 poin → target minimal 30 poin.</li>
<li>Risiko 50 poin → target minimal 75 poin.</li>
<li>Risiko 100 poin → target minimal 150 poin.</li>
</ul>
<p>Jika ruang menuju target tidak memungkinkan minimal 1:1,5, jangan memaksakan transaksi. Tunggu peluang lain.</p>

<h3>6.4 Contoh BUY</h3>
<ul>
<li>Entry: 3.000</li>
<li>HL: 2.990</li>
<li>SL: 2.988</li>
<li>Risiko: 12 poin</li>
<li>TP minimal: 3.018</li>
<li>Reward: 18 poin</li>
<li>Risk:Reward: 1:1,5</li>
</ul>

<h3>6.5 Contoh SELL</h3>
<ul>
<li>Entry: 3.000</li>
<li>LH: 3.010</li>
<li>SL: 3.012</li>
<li>Risiko: 12 poin</li>
<li>TP minimal: 2.982</li>
<li>Reward: 18 poin</li>
<li>Risk:Reward: 1:1,5</li>
</ul>

<h3>6.6 Jangan Memindahkan SL karena Emosi</h3>
<ul>
<li>Jangan memperlebar SL untuk menghindari loss.</li>
<li>Jangan menghapus SL karena berharap harga kembali.</li>
<li>Jangan menambah posisi untuk menutupi kerugian.</li>
<li>Jangan mengubah risiko awal tanpa aturan yang sudah diuji.</li>
<li>Terima hasil transaksi sesuai rencana.</li>
</ul>

<h3>6.7 Menghitung Risiko Sebelum Entry</h3>
<p>Risiko uang harus diketahui sebelum menekan tombol BUY atau SELL.</p>
<p><strong>Risiko uang = jarak Entry ke SL × nilai per pip/point × ukuran posisi.</strong></p>
<p>Perhitungkan spread, komisi, slippage, dan spesifikasi kontrak broker. Sesuaikan ukuran posisi dengan batas risiko akun.</p>

<h3>6.8 Aturan Tiga Kali SL</h3>
<div style="padding:14px;border-left:3px solid #e05b65;background:#21171c;margin:14px 0;">
<strong>PERINGATAN: 3 KALI SL = STOP TRADING HARI ITU</strong>
<p>Jika sudah mengalami tiga kali stop loss dalam satu hari, hentikan aktivitas trading pada hari tersebut. Jangan membalas kerugian dengan entry tambahan.</p>
</div>
<ol>
<li>Hentikan pencarian entry baru.</li>
<li>Catat seluruh transaksi.</li>
<li>Evaluasi apakah aturan sudah dipatuhi.</li>
<li>Jangan mengejar balik modal.</li>
<li>Lanjutkan kembali sesuai jadwal berikutnya.</li>
</ol>

<h3>6.9 Jangan Terjebak Target Compounding</h3>
<p>Target compounding adalah simulasi pertumbuhan akun, bukan jaminan profit. Catat hasil aktual setelah biaya transaksi. Jangan menganggap target compounding sebagai uang yang sudah diperoleh.</p>

<h3>6.10 Prinsip Manajemen Risiko</h3>
<ul>
<li>SL BUY di bawah HL.</li>
<li>SL SELL di atas LH.</li>
<li>TP minimal 1:1,5.</li>
<li>Jangan entry jika RR tidak memenuhi syarat.</li>
<li>Jangan memperlebar SL karena emosi.</li>
<li>Berhenti setelah tiga kali SL dalam sehari.</li>
<li>Utamakan menjaga modal dan disiplin.</li>
</ul>
`;

const part7 = `
<h2>7. MEMBACA KONDISI MARKET DAN MENENTUKAN NO-TRADE</h2>
<p><strong>Memahami kapan setup layak ditunggu dan kapan lebih baik tidak melakukan transaksi.</strong></p>

<h3>7.1 Perhatikan Struktur Market</h3>
<p>Sebelum mencari imbalance, pahami kondisi market secara umum.</p>
<ul>
<li><strong>Trending:</strong> harga menunjukkan arah dominan dengan struktur swing yang relatif jelas.</li>
<li><strong>Ranging:</strong> harga bergerak di antara batas atas dan bawah tanpa arah dominan yang kuat.</li>
<li><strong>Choppy:</strong> harga bergerak naik turun dengan cepat dan banyak perubahan arah.</li>
</ul>
<p>Kondisi market memberikan konteks, tetapi tidak menggantikan syarat entry utama Choky Pinky.</p>

<h3>7.2 Analisis Timeframe Besar</h3>
<p>Gunakan timeframe lebih besar untuk melihat struktur utama dan area penting. Setelah itu, gunakan timeframe eksekusi sesuai aturan yang telah diuji. Hindari memilih timeframe secara berubah-ubah hanya karena ingin menemukan sinyal.</p>

<h3>7.3 Waspadai Volatilitas Tinggi</h3>
<p>Pergerakan harga yang sangat cepat dapat memperbesar spread dan slippage. Jika kondisi eksekusi tidak sesuai dengan batas risiko, keputusan yang lebih baik adalah menunggu.</p>

<h3>7.4 Kondisi News</h3>
<p>Berita ekonomi berdampak tinggi dapat menyebabkan pergerakan tajam. Tentukan aturan apakah trading dihindari sebelum dan sesudah berita tertentu. Jangan membuat keputusan spontan hanya karena melihat candle besar setelah rilis berita.</p>

<h3>7.5 Kapan Sebaiknya No-Trade?</h3>
<ul>
<li>Tidak ada imbalance yang memenuhi kriteria.</li>
<li>Gap belum terisi penuh.</li>
<li>Harga hanya menyentuh tepi lalu memantul.</li>
<li>Zona Supply/Demand tidak jelas.</li>
<li>Konfirmasi belum terbentuk.</li>
<li>HL atau LH untuk dasar SL belum terbentuk.</li>
<li>Ruang target kurang dari 1:1,5.</li>
<li>Spread terlalu lebar atau kondisi eksekusi buruk.</li>
<li>Trader sedang emosi, lelah, atau ingin membalas loss.</li>
<li>Tiga kali SL harian sudah tercapai.</li>
</ul>

<h3>7.6 Jangan Mengejar Harga</h3>
<p>Jika harga sudah bergerak jauh tanpa memberikan setup yang sesuai, jangan mengejar. Jangan memindahkan zona agar terlihat seolah-olah harga masih memberikan peluang.</p>

<h3>7.7 Harga Pergi Tanpa Entry</h3>
<p>Jika harga hanya menyentuh tepi gap lalu memantul, jangan mengejar. Itu bukan setup Choky Pinky. Peluang yang terlewat bukan kerugian. Tugas trader adalah mengikuti aturan, bukan menangkap semua pergerakan.</p>

<div style="padding:12px;border-left:3px solid #d7ad62;background:#171923;margin:16px 0;">
<strong>TIPS CHOKY PINKY</strong>
<p>Market selalu bergerak, tetapi tidak setiap pergerakan adalah peluang yang sesuai sistem. No-trade adalah keputusan yang valid.</p>
</div>
`;

const part8 = `
<h2>8. KESALAHAN UMUM SAAT MENGGUNAKAN IMBALANCE</h2>
<p><strong>Mengenali kesalahan proses agar aturan tidak berubah karena tekanan market.</strong></p>

<h3>8.1 Entry Saat Baru Menyentuh Gap</h3>
<p>Trader melihat harga menyentuh tepi gap lalu masuk karena takut harga berbalik. Padahal, syarat full fill belum terpenuhi.</p>
<p><strong>Perbaikan:</strong> tandai status partial fill dan tunggu. Jika harga pergi tanpa full fill, lewati setup.</p>

<h3>8.2 Menganggap Setiap Candle Besar sebagai Imbalance</h3>
<p>Candle besar tidak otomatis menjadi imbalance yang valid. Perlu ada definisi struktur, batas area, dan konteks yang konsisten.</p>
<p><strong>Perbaikan:</strong> gunakan kriteria identifikasi yang sama dan simpan screenshot contoh valid maupun tidak valid.</p>

<h3>8.3 Menggambar Zona Setelah Melihat Harga Berbalik</h3>
<p>Jika zona baru dibuat setelah mengetahui harga memantul, analisis berisiko terkena hindsight bias.</p>
<p><strong>Perbaikan:</strong> tandai kandidat zona sebelum harga kembali ke area dan simpan screenshot bertanggal.</p>

<h3>8.4 Memaksakan Full Fill</h3>
<p>Trader dapat tergoda menganggap gap sudah penuh walaupun harga belum mencapai batas seberang.</p>
<p><strong>Perbaikan:</strong> tulis definisi full fill secara eksplisit dan gunakan aturan wick atau close yang sama.</p>

<h3>8.5 Entry Tanpa Konfirmasi</h3>
<p>Full fill bukan berarti harus langsung entry. Evaluasi reaksi di Demand atau Supply dan tunggu struktur yang telah ditentukan.</p>

<h3>8.6 Salah Menentukan Stop Loss</h3>
<p>SL BUY harus berada di bawah HL yang menjadi dasar konfirmasi. SL SELL harus berada di atas LH yang menjadi dasar konfirmasi. Jangan menempatkan SL berdasarkan angka acak hanya untuk memperkecil risiko.</p>

<h3>8.7 Mengabaikan Risk:Reward</h3>
<p>Setup yang terlihat bagus belum tentu layak diambil jika ruang menuju target terlalu sempit. Jika target tidak memungkinkan minimal 1:1,5, jangan memaksakan entry.</p>

<h3>8.8 Revenge Trading setelah SL</h3>
<p>Setelah loss, jangan langsung mencari imbalance lain untuk membalas kerugian. Kembali ke checklist dan batas harian. Tiga kali SL berarti berhenti trading.</p>

<h3>8.9 Mengabaikan Biaya dan Eksekusi</h3>
<p>Spread, komisi, slippage, dan kondisi eksekusi dapat membuat hasil real berbeda dari hasil chart atau backtest sederhana. Catat faktor tersebut ketika mengevaluasi strategi.</p>

<h3>8.10 Menilai Strategi dari Sedikit Transaksi</h3>
<p>Beberapa transaksi tidak cukup untuk menyimpulkan strategi konsisten atau tidak. Kumpulkan sampel yang memadai, termasuk kondisi market berbeda, setup gagal, dan hari tanpa transaksi.</p>
`;

const part9 = `
<h2>9. BACKTESTING, JURNAL, DAN VALIDASI SISTEM</h2>
<p><strong>Mengubah konsep menjadi aturan yang dapat diuji, dihitung, dan dievaluasi.</strong></p>

<h3>9.1 Mengapa Harus Backtest?</h3>
<p>Backtest membantu memeriksa bagaimana aturan bekerja pada data historis. Tujuannya bukan membuktikan strategi pasti profit, melainkan melihat pola hasil, kelemahan, dan kondisi ketika strategi cenderung bekerja atau gagal.</p>

<h3>9.2 Ubah Konsep Menjadi Aturan Terukur</h3>
<ol>
<li>Timeframe untuk mencari impuls.</li>
<li>Definisi candle impulsif.</li>
<li>Metode menentukan batas imbalance.</li>
<li>Definisi fresh dan kondisi yang membuatnya tidak fresh.</li>
<li>Definisi full fill: wick atau candle close.</li>
<li>Metode menandai Supply/Demand.</li>
<li>Timeframe dan definisi konfirmasi struktur.</li>
<li>Aturan entry BUY dan SELL.</li>
<li>SL di bawah HL untuk BUY dan di atas LH untuk SELL.</li>
<li>TP minimal 1:1,5.</li>
<li>Aturan berita, sesi, spread, serta batas tiga SL harian.</li>
</ol>

<h3>9.3 Hindari Look-Ahead Bias</h3>
<p>Jangan menandai zona dengan menggunakan informasi candle yang belum terbentuk pada saat keputusan seharusnya dibuat. Gunakan chart replay agar keputusan dibuat berdasarkan informasi yang tersedia saat itu.</p>

<h3>9.4 Catat Semua Sampel</h3>
<p>Jangan hanya menyimpan setup yang berhasil. Catat setup valid yang profit, loss, tidak mencapai target, atau tidak jadi entry karena syarat tidak lengkap. Catatan yang hanya berisi contoh bagus akan menghasilkan kesimpulan yang bias.</p>

<h3>9.5 Data yang Perlu Dicatat</h3>
<ul>
<li>Tanggal, sesi, instrumen, dan timeframe.</li>
<li>Arah impuls dan rentang imbalance.</li>
<li>Status fresh ketika pertama kali dipantau.</li>
<li>Waktu dan cara full fill terjadi.</li>
<li>Lokasi Supply/Demand dan alasan pemilihan zona.</li>
<li>Konfirmasi yang muncul.</li>
<li>Entry, SL berdasarkan HL/LH, dan TP.</li>
<li>R:R rencana.</li>
<li>Hasil dalam R dan hasil uang setelah biaya.</li>
<li>Apakah semua aturan dipatuhi.</li>
<li>Screenshot sebelum entry dan setelah transaksi selesai.</li>
</ul>

<h3>9.6 Metrik Evaluasi</h3>
<ul>
<li><strong>Win rate:</strong> persentase transaksi yang berakhir profit.</li>
<li><strong>Average win:</strong> rata-rata hasil transaksi menang.</li>
<li><strong>Average loss:</strong> rata-rata hasil transaksi kalah.</li>
<li><strong>Expectancy:</strong> rata-rata hasil teoritis per transaksi berdasarkan sampel.</li>
<li><strong>Profit factor:</strong> total gross profit dibagi total gross loss.</li>
<li><strong>Maximum drawdown:</strong> penurunan terbesar dari puncak ekuitas ke titik terendah berikutnya.</li>
<li><strong>Rule adherence:</strong> persentase transaksi yang mengikuti aturan.</li>
</ul>

<h3>9.7 Expectancy Secara Sederhana</h3>
<p><strong>Expectancy = (Win rate × rata-rata win) − (Loss rate × rata-rata loss)</strong></p>
<p>Gunakan satuan yang sama, misalnya R. Hasil positif pada data historis bukan jaminan hasil masa depan, dan sampel kecil dapat menyesatkan.</p>

<h3>9.8 Pisahkan Kesalahan Sistem dan Eksekusi</h3>
<ul>
<li><strong>Kesalahan sistem:</strong> aturan tidak menghasilkan performa memadai pada sampel pengujian atau tidak cocok dengan kondisi tertentu.</li>
<li><strong>Kesalahan eksekusi:</strong> trader tidak mengikuti aturan yang sudah ditetapkan.</li>
</ul>
<p>Jangan mengubah sistem setiap kali mengalami loss yang sesuai aturan. Sebaliknya, jangan menyalahkan psikologi jika data menunjukkan aturan teknis memang perlu dievaluasi.</p>

<h3>9.9 Forward Test</h3>
<p>Setelah backtest, lakukan forward test pada akun demo atau ukuran risiko yang sangat terkendali. Tujuannya memeriksa apakah aturan dapat dijalankan pada kondisi market berjalan, termasuk spread, slippage, dan tekanan saat keputusan dibuat.</p>

<h3>9.10 Jangan Mengklaim Konsisten Terlalu Cepat</h3>
<p>Konsistensi harus dinilai dari data dan kepatuhan proses dalam periode yang memadai. Tidak ada jumlah transaksi universal yang otomatis membuktikan strategi valid.</p>
`;

const part10 = `
<h2>10. SOP HARIAN DAN PRINSIP TRADING CHOKY PINKY</h2>
<p><strong>Menyatukan seluruh aturan menjadi rutinitas sebelum, selama, dan setelah trading.</strong></p>

<h3>10.1 Sebelum Market Diamati</h3>
<ol>
<li>Pastikan kondisi fisik dan mental cukup baik.</li>
<li>Periksa kalender ekonomi dan kondisi volatilitas.</li>
<li>Amati struktur timeframe besar.</li>
<li>Tandai swing high, swing low, serta area Supply/Demand penting.</li>
<li>Identifikasi imbalance yang masih fresh.</li>
<li>Catat batas gap dan timeframe pembentukannya.</li>
<li>Tentukan skenario BUY, SELL, dan kondisi no-trade.</li>
<li>Pastikan batas risiko harian dan ukuran posisi dipahami.</li>
</ol>

<h3>10.2 Saat Menunggu Setup</h3>
<ul>
<li>Jangan entry di tengah gap.</li>
<li>Jangan entry hanya karena harga menyentuh tepi.</li>
<li>Tunggu gap terisi penuh.</li>
<li>Jika harga tidak full fill lalu berbalik, lewati.</li>
<li>Amati Supply/Demand di ujung area.</li>
<li>Tunggu konfirmasi sesuai aturan yang diuji.</li>
</ul>

<h3>10.3 Sebelum Menekan Tombol Entry</h3>
<ol>
<li>Apakah imbalance memenuhi kriteria?</li>
<li>Apakah status pengisian sudah full fill?</li>
<li>Apakah zona Supply/Demand jelas?</li>
<li>Apakah konfirmasi sudah terpenuhi?</li>
<li>Apakah entry sesuai arah dan trigger rencana?</li>
<li>Apakah HL untuk BUY atau LH untuk SELL sudah terbentuk jelas?</li>
<li>Apakah SL sudah diletakkan di bawah HL atau di atas LH?</li>
<li>Apakah target profit minimal Risk:Reward 1:1,5?</li>
<li>Apakah ukuran posisi sudah dihitung berdasarkan jarak Entry ke SL?</li>
<li>Apakah jumlah SL hari ini masih di bawah batas tiga?</li>
<li>Apakah keputusan ini bebas dari FOMO dan revenge trading?</li>
</ol>

<h3>10.4 Setelah Entry</h3>
<ul>
<li>Jangan memperlebar SL karena takut.</li>
<li>Jangan menambah posisi secara impulsif.</li>
<li>Jalankan aturan exit yang telah diuji.</li>
<li>Jangan mengubah target hanya karena serakah atau panik.</li>
<li>Catat hasil aktual dan biaya transaksi.</li>
</ul>

<h3>10.5 Setelah SL atau TP</h3>
<p>Catat hasil tanpa mengubah fakta. Jika SL, periksa apakah setup dan eksekusi sesuai sistem. Jika TP, jangan langsung menaikkan lot atau menganggap transaksi berikutnya pasti menang. Jika sudah tiga kali SL dalam satu hari, berhenti trading.</p>

<h3>10.6 Format Jurnal Singkat</h3>
<ul>
<li>Tanggal:</li>
<li>Instrumen / timeframe:</li>
<li>Arah: BUY / SELL</li>
<li>Rentang imbalance:</li>
<li>Status: fresh / partial / full fill</li>
<li>Zona: Demand / Supply</li>
<li>Konfirmasi:</li>
<li>Entry:</li>
<li>HL atau LH:</li>
<li>Stop Loss:</li>
<li>Take Profit:</li>
<li>Risk:Reward:</li>
<li>Risiko uang:</li>
<li>Hasil real:</li>
<li>Jumlah SL hari ini:</li>
<li>Kepatuhan aturan: Ya / Tidak</li>
<li>Catatan emosi dan evaluasi:</li>
</ul>

<h3>10.7 Sepuluh Prinsip Choky Pinky</h3>
<ol>
<li>Saya tidak entry di tengah gap.</li>
<li>Saya menunggu imbalance terisi penuh.</li>
<li>Saya melewati setup yang hanya menyentuh tepi lalu memantul.</li>
<li>Saya mencari Supply/Demand di ujung area.</li>
<li>Saya menunggu konfirmasi yang sudah ditentukan.</li>
<li>Saya menempatkan SL BUY di bawah HL.</li>
<li>Saya menempatkan SL SELL di atas LH.</li>
<li>Saya hanya mengambil transaksi dengan TP minimal Risk:Reward 1:1,5.</li>
<li>Saya berhenti setelah tiga kali SL dalam satu hari.</li>
<li>Saya mencatat hasil real dan menilai strategi berdasarkan data.</li>
</ol>

<div style="padding:14px;border-left:3px solid #d7ad62;background:#171923;margin:16px 0;">
<strong>PESAN CHOKY PINKY</strong>
<p>Probabilitas lebih penting daripada ego. Kita tidak perlu menang di setiap entry. Kita perlu memiliki aturan yang jelas, menguji aturan tersebut, menjalankannya dengan disiplin, dan menjaga risiko ketika hasil tidak sesuai harapan.</p>
<p>Imbalance bukan alasan untuk terburu-buru. Imbalance adalah alasan untuk bersabar dan menunggu proses yang sudah ditentukan.</p>
<p><strong>— Choky Pinky</strong></p>
</div>
`;

const level15 = {
  title: "IMBALANCE",
  description:
    "Materi mendalam metode Imbalance Choky Pinky, identifikasi impuls dan gap, status fresh/partial/full fill, Supply dan Demand, alur entry BUY dan SELL, SL berdasarkan HL/LH, TP minimal Risk:Reward 1:1,5, batas tiga kali SL per hari, no-trade, backtesting, jurnal, dan SOP eksekusi.",
  lessons: [
    { title: "Memahami Konsep Imbalance", content: part1 },
    { title: "Cara Mengidentifikasi Imbalance yang Valid", content: part2 },
    { title: "Hubungan Imbalance dengan Supply dan Demand", content: part3 },
    { title: "Alur Entry BUY Choky Pinky", content: part4 },
    { title: "Alur Entry SELL Choky Pinky", content: part5 },
    { title: "Stop Loss, Take Profit, dan Manajemen Risiko", content: part6 },
    { title: "Membaca Kondisi Market dan Menentukan No-Trade", content: part7 },
    { title: "Kesalahan Umum saat Menggunakan Imbalance", content: part8 },
    { title: "Backtesting, Jurnal, dan Validasi Sistem", content: part9 },
    { title: "SOP Harian dan Prinsip Trading Choky Pinky", content: part10 }
  ]
};

export default level15;
