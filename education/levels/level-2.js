import { chart } from "./chart.js";
const level2 = {
  title: "DASAR ANALISIS DAN PENGAMBILAN KEPUTUSAN",
  description: "Memahami Arah Market, Membaca Pergerakan Harga, dan Mengelola Risiko",
  lessons: [

{
  title: "Support dan Resistance, Lantai dan Atapnya Harga",
  content: `
    <h2>1. PENGERTIAN</h2>

    <p>Kalau kamu perhatikan chart XAUUSD, harga tidak bergerak lurus ke atas terus atau lurus ke bawah terus. Harga bergerak naik dan turun, seperti bola yang memantul.</p>

    <p>Nah, daerah tempat harga sering tertahan saat turun dan berpotensi memantul ke atas disebut <strong>Support</strong>.</p>
    <p>Daerah tempat harga sering tertahan saat naik dan berpotensi berbalik turun disebut <strong>Resistance</strong>.</p>

    <p>Sesederhana itu untuk memahami dasarnya.</p>

    <p><strong>Support</strong> adalah daerah harga di mana tekanan beli pernah cukup kuat untuk menahan penurunan harga. Ketika harga kembali ke daerah tersebut, ada kemungkinan pembeli kembali masuk ke pasar.</p>

    <p><strong>Resistance</strong> adalah daerah harga di mana tekanan jual pernah cukup kuat untuk menahan kenaikan harga. Ketika harga kembali ke daerah tersebut, ada kemungkinan penjual kembali masuk ke pasar.</p>

    <p>Namun, ingat: Support dan Resistance bukan tempat yang pasti membuat harga berbalik. Harga bisa memantul, menembus, atau bergerak mendatar di sekitar zona tersebut.</p>

    <p>Menurut Choky Pinky, kalau kamu belum bisa melihat lantai dan atap harga, jangan dulu memikirkan entry yang rumit. Belajar mengenali area penting pada chart terlebih dahulu.</p>

    <h2>2. FUNGSI</h2>

    <p>Kenapa kita harus memahami Support dan Resistance?</p>

    <p>Karena keduanya membantu kita memahami posisi harga dan membuat rencana trading dengan lebih terarah.</p>

    <p><strong>1. Mengetahui Daerah yang Perlu Diperhatikan</strong></p>
    <p>Kalau kamu mengetahui daerah Support, kamu bisa memperhatikan bagaimana reaksi harga ketika mendekati daerah tersebut. Kamu tidak perlu asal BUY di tengah pergerakan harga.</p>

    <p><strong>2. Mengetahui Daerah yang Berpotensi Menjadi Hambatan</strong></p>
    <p>Kalau kamu mengetahui daerah Resistance, kamu bisa memperhatikan apakah harga tertahan, menembus, atau justru berbalik arah di daerah tersebut.</p>

    <p><strong>3. Membantu Menentukan Rencana Entry dan Risiko</strong></p>
    <p>Support dan Resistance bisa membantu menentukan lokasi untuk mengamati peluang, memperkirakan area pembatalan analisis, serta menyusun rencana Stop Loss dan Take Profit.</p>

    <p>Support dan Resistance itu seperti peta. Tanpa peta, kamu mungkin kesulitan mengetahui posisi harga. Dengan peta, kamu bisa melihat daerah yang perlu diperhatikan.</p>

    <p>Tetapi peta bukan jaminan bahwa perjalanan akan selalu berjalan sesuai rencana. Market tetap bisa bergerak di luar perkiraan.</p>

    <h2>3. CARA KERJA</h2>

    <p><strong>Cara kerja Support:</strong></p>
    <ol>
      <li>Harga bergerak turun sampai ke suatu daerah.</li>
      <li>Di daerah tersebut, tekanan jual mulai berkurang atau tekanan beli meningkat.</li>
      <li>Harga kemudian bergerak naik.</li>
      <li>Beberapa waktu kemudian, harga kembali ke daerah yang mirip.</li>
      <li>Jika harga kembali tertahan dan naik, daerah tersebut bisa menjadi kandidat Support.</li>
    </ol>

    <p><strong>Cara kerja Resistance:</strong></p>
    <ol>
      <li>Harga bergerak naik sampai ke suatu daerah.</li>
      <li>Di daerah tersebut, tekanan beli mulai berkurang atau tekanan jual meningkat.</li>
      <li>Harga kemudian bergerak turun.</li>
      <li>Beberapa waktu kemudian, harga kembali ke daerah yang mirip.</li>
      <li>Jika harga kembali tertahan dan turun, daerah tersebut bisa menjadi kandidat Resistance.</li>
    </ol>

    <p>Jika harga bereaksi dua atau tiga kali di area yang mirip, area tersebut bisa menjadi lebih mudah dikenali oleh trader.</p>

    <p>Namun, semakin sering harga menyentuh suatu zona tidak otomatis berarti zona tersebut semakin kuat. Setiap pengujian bisa diikuti pantulan, tetapi bisa juga berakhir dengan penembusan.</p>

    <p>Ingat, tidak ada Support atau Resistance yang mampu menahan harga selamanya.</p>

    <h2>4. PENJELASAN MENDALAM</h2>

    <h3>Bagian A: Cara Menggambar yang Benar</h3>

    <p>Untuk tahap awal, kita akan menggunakan Timeframe H1 agar lebih mudah mengamati pergerakan harga dan mengurangi gangguan dari perubahan harga yang terlalu cepat.</p>

    <p>Ikuti langkah berikut:</p>
    <ol>
      <li>Buka chart XAUUSD di MT5.</li>
      <li>Pilih Timeframe H1.</li>
      <li>Amati bagian chart yang menunjukkan harga pernah berbalik naik atau berbalik turun.</li>
      <li>Cari beberapa titik reaksi harga yang berada di daerah yang relatif mirip.</li>
      <li>Tandai daerah tersebut menggunakan garis horizontal atau Rectangle untuk membentuk zona.</li>
    </ol>

    <p><strong>Tips penting:</strong></p>
    <p>Support dan Resistance lebih tepat dipahami sebagai zona, bukan satu garis tipis yang harus tepat sampai angka belakang koma.</p>

    <p>Ketika menggambar zona, perhatikan dua bagian Candle:</p>
    <ul>
      <li><strong>Body Candle:</strong> Menunjukkan area pembukaan dan penutupan harga.</li>
      <li><strong>Wick / Sumbu:</strong> Menunjukkan harga tertinggi dan terendah yang sempat dicapai.</li>
    </ul>

    <p>Body dan Wick sama-sama memiliki informasi. Jangan hanya menggunakan body atau hanya menggunakan ujung sumbu. Perhatikan kumpulan reaksi harga untuk menentukan batas zona yang masuk akal.</p>

    <p>Contohnya, beberapa Candle mungkin memiliki harga penutupan di sekitar 2641.00, tetapi sumbunya sesekali turun sampai 2639.50. Kamu bisa menandai area reaksi tersebut sebagai zona, bukan memaksakan satu angka 2641.00 sebagai harga yang wajib menjadi titik pantulan.</p>

    <p>Jangan menggambar terlalu banyak zona. Untuk latihan awal, cukup tandai satu Support dan satu Resistance yang paling jelas dan relevan dengan harga sekarang.</p>

    <h3>Bagian B: Support yang Berubah Menjadi Resistance</h3>

    <p>Ini adalah konsep yang sering membuat pemula bingung, padahal sebenarnya cukup sederhana.</p>

    <p>Bayangkan sebuah lantai yang akhirnya jebol. Harga berhasil turun menembus daerah Support. Setelah itu, harga naik kembali menuju daerah yang sama, tetapi justru tertahan dan turun lagi.</p>

    <p>Dalam kondisi seperti ini, Support lama berpotensi berubah menjadi Resistance baru.</p>

    <p>Begitu juga sebaliknya. Jika harga berhasil menembus Resistance ke atas, kemudian kembali turun menguji daerah tersebut dan bertahan di atasnya, Resistance lama berpotensi berubah menjadi Support baru.</p>

    <p>Perubahan peran ini sering disebut <strong>Role Reversal</strong> atau perubahan fungsi Support dan Resistance.</p>

    <p><strong>Contoh Support berubah menjadi Resistance:</strong></p>
    <ol>
      <li>Harga beberapa kali tertahan di zona Support.</li>
      <li>Harga kemudian menembus zona tersebut ke bawah.</li>
      <li>Harga bergerak turun dan kemudian naik kembali.</li>
      <li>Harga menguji zona Support lama dari bawah.</li>
      <li>Jika harga kembali tertahan dan menunjukkan tekanan turun, zona tersebut berpotensi berfungsi sebagai Resistance.</li>
    </ol>

    <p>Namun, jangan langsung menyimpulkan bahwa setiap Support yang ditembus pasti menjadi Resistance. Bisa saja penembusan tersebut merupakan False Breakout dan harga kembali masuk ke zona sebelumnya.</p>

    <p>Karena itu, perhatikan bagaimana harga bereaksi setelah penembusan. Jangan hanya melihat satu gerakan sesaat.</p>

    <h3>Bagian C: Cara Memakai Support dan Resistance untuk Entry</h3>

    <p>Aturan dasarnya sederhana:</p>

    <p><strong>1. Ketika Harga Mendekati Support</strong></p>
    <p>Support adalah daerah yang bisa kita perhatikan untuk mencari kemungkinan peluang BUY.</p>
    <p>Namun, jangan langsung BUY hanya karena harga sudah menyentuh Support. Tunggu reaksi harga dan pastikan kondisi tersebut sesuai dengan aturan strategi yang digunakan.</p>

    <p><strong>2. Ketika Harga Mendekati Resistance</strong></p>
    <p>Resistance adalah daerah yang bisa kita perhatikan untuk mencari kemungkinan peluang SELL.</p>
    <p>Namun, jangan langsung SELL hanya karena harga sudah menyentuh Resistance. Tunggu reaksi harga dan pastikan kondisi tersebut sesuai dengan aturan strategi yang digunakan.</p>

    <p><strong>3. Ketika Harga Berada di Tengah Support dan Resistance</strong></p>
    <p>Jika harga berada di tengah-tengah antara Support dan Resistance, jangan terburu-buru mengambil keputusan.</p>
    <p>Perhatikan apakah ada alasan yang jelas untuk entry. Jika tidak ada peluang yang sesuai dengan strategi, lebih baik menunggu.</p>

    <p><strong>4. Ketika Support atau Resistance Ditembus</strong></p>
    <p>Jangan langsung menganggap harga pasti akan terus bergerak ke arah penembusan. Perhatikan apakah Candle benar-benar ditutup di luar zona, apakah harga kembali masuk ke zona, dan bagaimana reaksi selanjutnya.</p>

    <p>Ingat: Support dan Resistance membantu kita menentukan lokasi untuk mengamati peluang. Keduanya bukan sinyal entry otomatis.</p>

    <h2>5. CONTOH NYATA</h2>

    <p>Semua angka di bawah ini adalah <strong>SIMULASI UNTUK BELAJAR</strong>, bukan janji profit atau prediksi harga XAUUSD.</p>

    <p><strong>Contoh 1 - Harga Bereaksi di Support:</strong></p>
    <p>Harga turun ke sekitar 2641.00, lalu bergerak naik ke 2650.00.</p>
    <p>Beberapa waktu kemudian, harga kembali ke sekitar 2641.00 dan kembali bergerak naik.</p>
    <p>Jika reaksi tersebut terlihat beberapa kali, area sekitar 2641.00 bisa ditandai sebagai zona Support yang perlu diperhatikan.</p>
    <p>Namun, bukan berarti harga pasti akan memantul lagi jika kembali ke sana.</p>

    <p><strong>Contoh 2 - Harga Bereaksi di Resistance:</strong></p>
    <p>Harga naik ke sekitar 2651.00, lalu bergerak turun ke 2640.00.</p>
    <p>Beberapa waktu kemudian, harga kembali ke sekitar 2651.00 dan kembali bergerak turun.</p>
    <p>Area sekitar 2651.00 bisa ditandai sebagai zona Resistance yang perlu diperhatikan.</p>

    <p><strong>Contoh 3 - Support Ditembus:</strong></p>
    <p>Harga beberapa kali tertahan di zona 2641.00. Kemudian, harga bergerak turun dan Candle H1 ditutup dengan jelas di bawah zona tersebut.</p>
    <p>Setelah itu, harga naik kembali untuk menguji zona 2641.00 dari bawah. Jika harga tertahan dan kembali turun, zona Support lama berpotensi berubah menjadi Resistance.</p>
    <p>Tetapi jika harga kembali naik dan bertahan di atas zona tersebut, penembusan sebelumnya bisa saja merupakan False Breakout.</p>

    <p><strong>Contoh 4 - Entry di Tengah Jalan:</strong></p>
    <p>Harga sedang berada di 2645.00. Support berada di sekitar 2641.00 dan Resistance berada di sekitar 2651.00.</p>
    <p>Kamu BUY di 2645.00 hanya karena takut ketinggalan peluang.</p>
    <p>Padahal, harga masih berada di tengah-tengah rentang. Tidak ada alasan yang jelas berdasarkan strategi untuk mengambil posisi.</p>
    <p>Ini contoh kenapa kita perlu membuat rencana dan tidak mengejar harga hanya karena tidak sabar.</p>

    <h2>6. PENERAPAN</h2>

    <p>Praktik hari ini cukup sederhana. Belum perlu entry.</p>

    <p><strong>1. Buka XAUUSD di H1.</strong></p>
    <p>Gunakan Timeframe H1 untuk latihan pertama agar lebih mudah melihat titik reaksi harga.</p>

    <p><strong>2. Cari Satu Zona Support.</strong></p>
    <p>Amati daerah tempat harga sebelumnya beberapa kali tertahan saat turun dan kemudian bergerak naik.</p>

    <p><strong>3. Cari Satu Zona Resistance.</strong></p>
    <p>Amati daerah tempat harga sebelumnya beberapa kali tertahan saat naik dan kemudian bergerak turun.</p>

    <p><strong>4. Tandai Kedua Zona.</strong></p>
    <p>Gunakan garis horizontal atau Rectangle. Jangan membuat terlalu banyak garis sampai chart menjadi penuh.</p>

    <p><strong>5. Catat di Buku.</strong></p>
    <ul>
      <li>Di mana zona Support yang kamu temukan?</li>
      <li>Di mana zona Resistance yang kamu temukan?</li>
      <li>Berapa kali harga bereaksi di area tersebut?</li>
      <li>Apakah harga sedang mendekati salah satu zona atau masih berada di tengah?</li>
    </ul>

    <p><strong>6. Amati Selama Satu Minggu.</strong></p>
    <p>Latihan ini dilakukan untuk membiasakan mata mengenali zona Support dan Resistance. Perhatikan apakah harga memantul, menembus, atau bergerak mendatar ketika mendekati zona tersebut.</p>
    <p>Ingat, tujuan latihan ini bukan membuktikan bahwa setiap garis yang kamu gambar pasti benar. Tujuannya adalah belajar membaca chart secara objektif.</p>

    <h2>7. KESALAHAN UMUM</h2>

    <p><strong>1. Menggambar Terlalu Banyak Garis.</strong></p>
    <p>Chart penuh dengan garis sampai Candle tidak terlihat jelas. Padahal untuk latihan awal, cukup tandai satu Support dan satu Resistance yang paling relevan.</p>

    <p><strong>2. Entry di Tengah Jalan.</strong></p>
    <p>Tidak sabar menunggu harga mendekati area yang sudah ditandai, lalu entry di tengah pergerakan tanpa alasan yang jelas.</p>

    <p><strong>3. Menganggap Support Tidak Akan Pernah Ditembus.</strong></p>
    <p>Support bukan tembok yang tidak bisa ditembus. Harga bisa menembus Support kapan saja. Jika terjadi penembusan, evaluasi kondisi market dan jangan memaksakan analisis lama.</p>

    <p><strong>4. Menggambar di Timeframe Terlalu Kecil Saat Baru Belajar.</strong></p>
    <p>M1 dan M5 menampilkan banyak perubahan harga jangka pendek. Bagi pemula, hal ini bisa membuat chart terasa terlalu ramai. Mulailah latihan dengan H1 terlebih dahulu.</p>

    <p><strong>5. Memaksakan Zona yang Sudah Tidak Relevan.</strong></p>
    <p>Zona dari beberapa hari atau minggu lalu belum tentu masih relevan dengan kondisi sekarang. Perhatikan posisi harga terbaru dan reaksi yang terjadi setelah zona terbentuk.</p>

    <p><strong>6. Hanya Menggunakan Body Candle.</strong></p>
    <p>Body menunjukkan area pembukaan dan penutupan, sedangkan Wick menunjukkan harga ekstrem yang sempat dicapai. Keduanya perlu diperhatikan ketika menentukan zona.</p>

    <p><strong>7. Menganggap Semakin Banyak Sentuhan Pasti Semakin Kuat.</strong></p>
    <p>Sentuhan berulang membuat sebuah zona lebih mudah dikenali, tetapi tidak menjamin zona itu akan bertahan. Harga tetap bisa menembusnya.</p>

    <p><strong>8. Menganggap Setiap Penembusan Adalah Breakout yang Valid.</strong></p>
    <p>Harga bisa menembus zona sesaat lalu kembali masuk ke area sebelumnya. Kondisi seperti ini dikenal sebagai False Breakout. Karena itu, perhatikan penutupan Candle dan reaksi harga berikutnya.</p>

    <h2>8. TIPS CHOKY PINKY</h2>

    <p><strong>Prinsip 1: Sedikit Garis, Lebih Jelas.</strong></p>
    <p>Chart yang bersih lebih mudah dibaca daripada chart yang penuh garis. Tandai zona yang benar-benar terlihat jelas dan relevan.</p>

    <p><strong>Prinsip 2: Tunggu Harga Datang ke Area yang Sudah Ditandai.</strong></p>
    <p>Jangan mengejar harga karena takut ketinggalan peluang. Buat rencana terlebih dahulu, lalu tunggu harga mendekati area yang ingin kamu amati.</p>

    <p><strong>Prinsip 3: Kalau Ragu, Jangan Memaksakan Entry.</strong></p>
    <p>Jika kamu belum yakin apakah suatu area benar-benar layak disebut Support atau Resistance, jangan memaksakan analisis. Amati lebih banyak pergerakan harga dan latih kemampuan membaca chart.</p>

    <p><strong>Prinsip 4: Zona Bukan Jaminan.</strong></p>
    <p>Support dan Resistance hanya membantu kita mengenali area penting. Tidak ada zona yang menjamin harga akan berbalik. Selalu siapkan rencana jika analisis ternyata salah.</p>

    <h2>9. RANGKUMAN</h2>

    <ul>
      <li>Support adalah zona tempat harga sebelumnya sering tertahan saat turun dan berpotensi memantul ke atas.</li>
      <li>Resistance adalah zona tempat harga sebelumnya sering tertahan saat naik dan berpotensi memantul ke bawah.</li>
      <li>Support dan Resistance lebih tepat dipahami sebagai zona, bukan garis tipis yang harus presisi.</li>
      <li>Body dan Wick sama-sama memberikan informasi saat menentukan zona.</li>
      <li>Semakin sering harga bereaksi di suatu zona, semakin mudah zona tersebut dikenali, tetapi bukan berarti pasti semakin kuat.</li>
      <li>Support yang ditembus ke bawah berpotensi berubah menjadi Resistance.</li>
      <li>Resistance yang ditembus ke atas berpotensi berubah menjadi Support.</li>
      <li>Perubahan peran harus diamati melalui reaksi harga setelah penembusan.</li>
      <li>Harga yang mendekati Support atau Resistance bukan sinyal entry otomatis.</li>
      <li>Jangan mengejar harga di tengah jalan. Tunggu peluang yang sesuai dengan strategi.</li>
      <li>Jika kondisi market tidak jelas, tidak entry juga merupakan keputusan yang baik.</li>
    </ul>

    <p><strong>Pesan Choky Pinky:</strong></p>
    <p>Sebelum memikirkan di mana harus BUY atau SELL, belajarlah terlebih dahulu mengenali di mana harga sedang berada. Jangan terburu-buru mengambil posisi. Pahami area, amati reaksi, buat rencana, dan selalu perhatikan risiko.</p>
  `
},

{
  title: "Trend, Arahnya Harga Sedang ke Mana",
  content: `
    <h2>1. PENGERTIAN</h2>

    <p>Trend adalah arah umum pergerakan harga dalam periode waktu tertentu.</p>

    <p>Bayangkan kamu sedang berjalan di jalan yang menanjak. Walaupun kamu sempat berhenti atau mundur sedikit, arah jalan secara keseluruhan tetap menanjak. Begitu juga pergerakan harga.</p>

    <p>Kalau harga secara keseluruhan bergerak naik, itu disebut <strong>Trend Naik (Uptrend)</strong>.</p>
    <p>Kalau harga secara keseluruhan bergerak turun, itu disebut <strong>Trend Turun (Downtrend)</strong>.</p>
    <p>Kalau harga bergerak mendatar dan naik turun dalam rentang yang relatif sama, itu disebut <strong>Sideways</strong> atau <strong>Ranging Market</strong>.</p>

    <p>Menurut Choky Pinky, trend itu seperti arus sungai. Kalau kamu berenang mengikuti arus, kamu tidak perlu melawan arah aliran air. Kalau kamu berenang melawan arus, usaha yang dibutuhkan bisa lebih besar.</p>

    <p>Namun, trend bukan jaminan harga akan terus bergerak ke arah yang sama. Trend bisa melemah, berubah arah, atau masuk ke kondisi Sideways.</p>

    <h2>2. FUNGSI</h2>

    <p>Kenapa trend itu penting?</p>

    <p>Karena trend membantu kamu memahami arah pergerakan harga dan menentukan sisi market yang lebih layak diperhatikan.</p>

    <p><strong>1. Membantu Menentukan Fokus Analisis</strong></p>
    <p>Kalau trend sedang naik, kamu bisa lebih fokus mengamati peluang BUY. Kamu tidak perlu terburu-buru mencari SELL hanya karena merasa harga sudah naik terlalu tinggi.</p>

    <p>Kalau trend sedang turun, kamu bisa lebih fokus mengamati peluang SELL. Kamu tidak perlu terburu-buru mencari BUY hanya karena merasa harga sudah turun terlalu jauh.</p>

    <p><strong>2. Membantu Menghindari Keputusan yang Terburu-buru</strong></p>
    <p>Dengan memahami trend, kamu tidak mudah bereaksi hanya karena melihat satu Candle naik atau turun. Kamu belajar melihat gambaran pergerakan harga yang lebih besar.</p>

    <p><strong>3. Membantu Menggabungkan Analisis dengan Support dan Resistance</strong></p>
    <p>Trend membantu menentukan arah yang sedang dominan, sedangkan Support dan Resistance membantu menemukan area penting untuk mengamati reaksi harga.</p>

    <p>Untuk pemula, mengamati peluang yang searah dengan trend bisa menjadi pendekatan latihan yang lebih terstruktur. Namun, mengikuti trend tidak menjamin hasil trading selalu lebih aman atau selalu profit.</p>

    <h2>3. CARA KERJA</h2>

    <p>Cara melihat trend tidak harus menggunakan indikator yang rumit. Kita bisa mulai dengan mengamati puncak dan lembah harga.</p>

    <p><strong>1. Trend Naik (Uptrend)</strong></p>
    <p>Trend naik ditandai dengan dua pola utama:</p>
    <ul>
      <li><strong>Higher High (HH):</strong> Puncak harga yang baru lebih tinggi daripada puncak sebelumnya.</li>
      <li><strong>Higher Low (HL):</strong> Lembah harga yang baru lebih tinggi daripada lembah sebelumnya.</li>
    </ul>
    <p>Artinya, harga berhasil membuat puncak yang lebih tinggi dan ketika turun, penurunannya tertahan di area yang lebih tinggi daripada lembah sebelumnya.</p>

    <p><strong>2. Trend Turun (Downtrend)</strong></p>
    <p>Trend turun juga memiliki dua pola utama:</p>
    <ul>
      <li><strong>Lower High (LH):</strong> Puncak harga yang baru lebih rendah daripada puncak sebelumnya.</li>
      <li><strong>Lower Low (LL):</strong> Lembah harga yang baru lebih rendah daripada lembah sebelumnya.</li>
    </ul>
    <p>Artinya, harga gagal mencapai puncak sebelumnya dan kemudian membuat lembah yang lebih rendah.</p>

    <p><strong>3. Trend Sideways</strong></p>
    <p>Sideways terjadi ketika harga bergerak dalam rentang tertentu tanpa membentuk rangkaian Higher High dan Higher Low atau Lower High dan Lower Low yang jelas.</p>
    <p>Harga cenderung bergerak di antara zona Support dan Resistance yang relatif mendatar.</p>

    <p>Ingat, trend dibaca dari rangkaian puncak dan lembah yang sudah terbentuk, bukan hanya dari warna satu atau dua Candle.</p>

    <h2>4. PENJELASAN MENDALAM</h2>

    <h3>Bagian A: Cara Menentukan Trend di H1</h3>

    <p>Buka chart XAUUSD di Timeframe H1.</p>

    <p>Untuk latihan awal, kamu bisa mengamati sekitar 20 sampai 30 Candle terakhir sebagai titik awal. Namun, jumlah tersebut bukan aturan mutlak. Yang lebih penting adalah apakah sudah terlihat beberapa puncak dan lembah yang bisa dibandingkan.</p>

    <p>Ikuti cara berikut:</p>
    <ol>
      <li>Lihat pergerakan harga dari kiri ke kanan.</li>
      <li>Cari puncak-puncak harga yang sudah terbentuk.</li>
      <li>Cari lembah-lembah harga yang sudah terbentuk.</li>
      <li>Bandingkan puncak dan lembah terbaru dengan puncak dan lembah sebelumnya.</li>
      <li>Tentukan apakah struktur harga cenderung naik, turun, atau mendatar.</li>
    </ol>

    <p><strong>Jika puncak dan lembah semakin tinggi:</strong></p>
    <p>Harga sedang menunjukkan struktur Higher High dan Higher Low. Ini merupakan ciri Trend Naik.</p>

    <p><strong>Jika puncak dan lembah semakin rendah:</strong></p>
    <p>Harga sedang menunjukkan struktur Lower High dan Lower Low. Ini merupakan ciri Trend Turun.</p>

    <p><strong>Jika puncak dan lembah berada di area yang hampir sama:</strong></p>
    <p>Harga sedang bergerak dalam rentang. Ini merupakan ciri Sideways.</p>

    <p>Jangan hanya melihat dua atau tiga Candle terakhir. Trend perlu dibaca dari struktur pergerakan harga yang lebih luas.</p>

    <h3>Bagian B: Trend di Timeframe Berbeda Bisa Berbeda</h3>

    <p>Ini salah satu hal yang sering membuat pemula bingung.</p>

    <p>Di H1 trend naik, tetapi di M15 trend turun. Mana yang benar?</p>

    <p>Jawabannya: keduanya bisa benar, karena setiap Timeframe menunjukkan pergerakan harga dalam periode yang berbeda.</p>

    <p>Contohnya:</p>
    <ul>
      <li>Di H1, harga sedang membentuk Higher High dan Higher Low.</li>
      <li>Di M15, harga sedang turun dan membentuk pergerakan koreksi.</li>
    </ul>

    <p>Artinya, M15 sedang menunjukkan pergerakan turun dalam periode yang lebih pendek, sementara struktur H1 masih menunjukkan kecenderungan naik.</p>

    <p>Namun, jangan langsung menganggap setiap penurunan di M15 hanya istirahat. Jika penurunan terus berlanjut dan merusak struktur harga H1, kita perlu mengevaluasi kembali analisis trend H1.</p>

    <p><strong>Aturan Timeframe di Choky Pinky:</strong></p>
    <ul>
      <li>H1 digunakan sebagai patokan utama untuk mengamati arah pergerakan yang lebih besar.</li>
      <li>M15 digunakan untuk mengamati pergerakan yang lebih detail dan mencari kondisi entry sesuai strategi.</li>
    </ul>

    <p>H1 dipilih karena menjadi Timeframe yang cukup nyaman untuk latihan membaca struktur harga. Tetapi ini adalah metode belajar Choky Pinky, bukan aturan universal untuk semua trader.</p>

    <h3>Bagian C: Cara Memadukan Trend dengan Support dan Resistance</h3>

    <p>Ini bagian penting karena kita mulai menggabungkan dua materi yang sudah dipelajari.</p>

    <p><strong>1. Jika Trend Naik</strong></p>
    <p>Fokus mengamati zona Support untuk mencari kemungkinan peluang BUY.</p>
    <p>Jangan langsung BUY hanya karena harga menyentuh Support. Amati apakah harga menunjukkan reaksi yang sesuai dengan strategi.</p>

    <p><strong>2. Jika Trend Turun</strong></p>
    <p>Fokus mengamati zona Resistance untuk mencari kemungkinan peluang SELL.</p>
    <p>Jangan langsung SELL hanya karena harga menyentuh Resistance. Tunggu reaksi harga dan pastikan ada alasan yang sesuai dengan strategi.</p>

    <p><strong>3. Jika Trend Sideways</strong></p>
    <p>Harga sedang bergerak dalam rentang. Jangan memaksakan strategi mengikuti trend ketika arah belum jelas.</p>
    <p>Untuk tahap latihan ini, kamu boleh memilih menunggu sampai harga membentuk struktur yang lebih jelas.</p>

    <p><strong>4. Jika Trend Mulai Berubah</strong></p>
    <p>Jangan langsung mempertahankan analisis lama. Amati apakah struktur Higher High dan Higher Low mulai rusak, atau struktur Lower High dan Lower Low mulai terbentuk.</p>

    <p>Contohnya:</p>
    <ul>
          <li>Trend naik, harga mendekati Support, lalu muncul reaksi naik. Area tersebut layak diamati untuk kemungkinan BUY.</li>
      <li>Trend turun, harga mendekati Resistance, lalu muncul reaksi turun. Area tersebut layak diamati untuk kemungkinan SELL.</li>
      <li>Harga berada di tengah rentang dan tidak menunjukkan arah yang jelas. Tidak perlu memaksakan entry.</li>
    </ul>

    <p>Ingat, Trend membantu menentukan arah analisis. Support dan Resistance membantu menentukan area pengamatan. Keduanya tetap membutuhkan konfirmasi dan pengelolaan risiko.</p>

    <h2>5. CONTOH NYATA</h2>

    <p>Semua angka dan kondisi di bawah ini adalah <strong>SIMULASI UNTUK BELAJAR</strong>, bukan prediksi harga atau jaminan profit.</p>

    <p><strong>Contoh 1 - Trend Naik:</strong></p>
    <p>Harga XAUUSD bergerak dari 2630.00 menuju 2640.00. Setelah itu, harga turun ke 2635.00, kemudian naik kembali sampai 2645.00.</p>
    <p>Selanjutnya, harga turun lagi tetapi hanya sampai 2640.00, lalu kembali naik.</p>
    <p>Jika rangkaian puncak dan lembah tersebut terus membentuk Higher High dan Higher Low, struktur ini menunjukkan kecenderungan Uptrend.</p>
    <p>Dalam kondisi seperti ini, kita bisa lebih fokus mengamati peluang BUY ketika harga melakukan koreksi ke area yang relevan.</p>

    <p><strong>Contoh 2 - Trend Turun:</strong></p>
    <p>Harga bergerak dari 2650.00 menuju 2640.00. Setelah itu, harga naik kembali sampai 2645.00, kemudian turun ke 2635.00.</p>
    <p>Selanjutnya, harga naik lagi tetapi hanya sampai 2640.00, lalu kembali turun.</p>
    <p>Jika rangkaian puncak dan lembah tersebut membentuk Lower High dan Lower Low, struktur ini menunjukkan kecenderungan Downtrend.</p>
    <p>Dalam kondisi seperti ini, kita bisa lebih fokus mengamati peluang SELL ketika harga melakukan koreksi ke area Resistance yang relevan.</p>

    <p><strong>Contoh 3 - Trend Sideways:</strong></p>
    <p>Harga bergerak naik turun di antara 2640.00 sampai 2650.00 selama beberapa waktu.</p>
    <p>Harga beberapa kali naik mendekati 2650.00, lalu turun kembali mendekati 2640.00.</p>
    <p>Karena belum terlihat rangkaian Higher High dan Higher Low atau Lower High dan Lower Low yang jelas, kondisi ini bisa dikategorikan sebagai Sideways.</p>
    <p>Dalam kondisi seperti ini, kita perlu lebih berhati-hati. Jangan memaksakan strategi mengikuti trend jika arah market belum terlihat jelas.</p>

    <p><strong>Contoh 4 - Melawan Trend:</strong></p>
    <p>Struktur H1 menunjukkan Uptrend dengan Higher High dan Higher Low. Namun, kamu melihat satu Candle bearish yang cukup besar dan langsung mengambil posisi SELL.</p>
    <p>Padahal, satu Candle bearish belum cukup untuk menyimpulkan bahwa trend sudah berubah.</p>
    <p>Harga bisa saja hanya sedang melakukan koreksi sebelum melanjutkan kenaikan. Namun, jika struktur H1 benar-benar berubah, analisis juga perlu dievaluasi.</p>
    <p>Jangan mengambil keputusan hanya berdasarkan satu Candle. Perhatikan struktur harga secara keseluruhan.</p>

    <h2>6. PENERAPAN</h2>

    <p>Sekarang waktunya latihan membaca trend secara langsung. Untuk latihan ini, belum perlu melakukan entry.</p>

    <p><strong>1. Buka Chart XAUUSD.</strong></p>
    <p>Pilih Timeframe H1 sebagai titik awal latihan.</p>

    <p><strong>2. Amati Puncak dan Lembah Harga.</strong></p>
    <p>Perhatikan beberapa puncak dan lembah yang sudah terbentuk. Jangan hanya melihat Candle terakhir.</p>

    <p><strong>3. Tentukan Kondisi Trend.</strong></p>
    <ul>
      <li>Apakah harga membentuk Higher High dan Higher Low?</li>
      <li>Apakah harga membentuk Lower High dan Lower Low?</li>
      <li>Apakah harga bergerak mendatar dalam suatu rentang?</li>
    </ul>

    <p><strong>4. Bandingkan dengan Timeframe M15.</strong></p>
    <p>Setelah memahami struktur H1, buka M15. Perhatikan apakah arah pergerakannya sama atau berbeda.</p>
    <p>Jika berbeda, coba amati apakah M15 sedang mengalami koreksi terhadap struktur H1 atau justru mulai menunjukkan perubahan struktur yang perlu diperhatikan.</p>

    <p><strong>5. Gabungkan dengan Support dan Resistance.</strong></p>
    <p>Tandai area Support dan Resistance yang relevan. Perhatikan posisi harga terhadap zona tersebut dan bagaimana reaksinya.</p>

    <p><strong>6. Catat Hasil Pengamatan.</strong></p>
    <ul>
      <li>Trend H1 saat ini: Naik, Turun, atau Sideways?</li>
      <li>Trend M15 saat ini: Naik, Turun, atau Sideways?</li>
      <li>Apakah kedua Timeframe menunjukkan arah yang sama?</li>
      <li>Di mana zona Support dan Resistance terdekat?</li>
      <li>Apakah ada alasan yang jelas untuk mengamati peluang BUY atau SELL?</li>
    </ul>

    <p>Lakukan latihan ini selama beberapa hari. Tujuannya agar kamu terbiasa membaca arah market sebelum memikirkan entry.</p>

    <h2>7. KESALAHAN UMUM</h2>

    <p><strong>1. Menganggap Satu Candle Sudah Mengubah Trend.</strong></p>
    <p>Satu Candle besar yang berlawanan arah belum tentu menunjukkan perubahan trend. Perhatikan struktur puncak dan lembah harga.</p>

    <p><strong>2. Selalu Memaksakan BUY atau SELL.</strong></p>
    <p>Ketika trend naik, bukan berarti kamu wajib BUY setiap saat. Ketika trend turun, bukan berarti kamu wajib SELL setiap saat. Tetap tunggu kondisi yang sesuai dengan strategi.</p>

    <p><strong>3. Menganggap Harga yang Sudah Naik Tinggi Pasti Akan Turun.</strong></p>
    <p>Harga yang sudah naik jauh tidak otomatis harus berbalik turun. Trend bisa berlanjut lebih lama dari perkiraan. Jangan melakukan SELL hanya karena merasa harga sudah terlalu tinggi.</p>

    <p><strong>4. Menganggap Harga yang Sudah Turun Jauh Pasti Akan Naik.</strong></p>
    <p>Harga yang sudah turun jauh tidak otomatis harus berbalik naik. Jangan melakukan BUY hanya karena merasa harga sudah terlalu murah.</p>

    <p><strong>5. Bingung Ketika H1 dan M15 Berbeda Arah.</strong></p>
    <p>Setiap Timeframe menunjukkan periode pengamatan yang berbeda. Perbedaan arah bisa terjadi karena koreksi atau perubahan struktur. Pelajari hubungan keduanya sebelum mengambil keputusan.</p>

    <p><strong>6. Memaksakan Trend Ketika Market Sideways.</strong></p>
    <p>Tidak semua kondisi market memiliki trend yang jelas. Jika harga bergerak dalam rentang, akui bahwa market sedang Sideways daripada memaksakan arah.</p>

    <p><strong>7. Menganggap Jumlah Candle Tertentu Menentukan Trend.</strong></p>
    <p>Mengamati 20 sampai 30 Candle bisa menjadi latihan awal, tetapi bukan aturan wajib. Trend ditentukan dari struktur harga, bukan sekadar jumlah Candle yang dilihat.</p>

    <p><strong>8. Menganggap Trend Pasti Berlanjut.</strong></p>
    <p>Trend bisa melemah, berubah arah, atau masuk ke kondisi Sideways. Selalu evaluasi struktur terbaru dan siapkan rencana jika analisis tidak lagi sesuai.</p>

    <h2>8. TIPS CHOKY PINKY</h2>

    <p><strong>Prinsip 1: Kenali Arah Sebelum Mencari Entry.</strong></p>
    <p>Jangan terburu-buru mencari posisi BUY atau SELL sebelum memahami kondisi market. Luangkan waktu untuk membaca struktur harga terlebih dahulu.</p>

    <p><strong>Prinsip 2: Utamakan Struktur, Bukan Perasaan.</strong></p>
    <p>Jangan mengatakan trend sedang naik hanya karena kamu ingin BUY. Begitu juga sebaliknya. Biarkan puncak dan lembah harga memberikan gambaran yang lebih objektif.</p>

    <p><strong>Prinsip 3: Jangan Melawan Arah Tanpa Alasan yang Teruji.</strong></p>
    <p>Untuk latihan awal, fokus mengamati peluang yang searah dengan struktur trend. Jika ingin mengembangkan strategi melawan trend, pelajari dan uji secara terpisah.</p>

    <p><strong>Prinsip 4: Tidak Semua Market Harus Ditradingkan.</strong></p>
    <p>Jika arah market tidak jelas atau kondisi tidak sesuai dengan strategi, menunggu adalah keputusan yang lebih baik daripada memaksakan entry.</p>

    <p><strong>Prinsip 5: Trend Bukan Sinyal Entry.</strong></p>
    <p>Mengetahui trend hanya membantu menentukan arah analisis. Kamu tetap membutuhkan area yang relevan, aturan konfirmasi, rencana Stop Loss, dan perhitungan risiko.</p>

    <h2>9. RANGKUMAN</h2>

    <ul>
      <li>Trend adalah arah umum pergerakan harga dalam periode tertentu.</li>
      <li>Uptrend ditandai dengan Higher High dan Higher Low.</li>
      <li>Downtrend ditandai dengan Lower High dan Lower Low.</li>
      <li>Sideways terjadi ketika harga bergerak dalam rentang tanpa arah trend yang jelas.</li>
      <li>Trend membantu menentukan fokus analisis, tetapi bukan sinyal entry otomatis.</li>
      <li>Trend di H1 dan M15 bisa berbeda karena masing-masing menunjukkan periode yang berbeda.</li>
      <li>Perbedaan arah Timeframe bisa berupa koreksi atau perubahan struktur yang perlu dievaluasi.</li>
      <li>Gunakan Support dan Resistance untuk membantu mengenali area penting.</li>
      <li>Jangan menyimpulkan perubahan trend hanya dari satu Candle.</li>
      <li>Jangan memaksakan entry ketika market sedang Sideways atau kondisi belum jelas.</li>
      <li>Selalu siapkan rencana risiko karena trend tidak menjamin harga akan terus bergerak ke arah yang sama.</li>
    </ul>

    <p><strong>Pesan Choky Pinky:</strong></p>
    <p>Jangan hanya melihat harga sedang naik atau turun. Belajarlah memahami struktur di balik pergerakan tersebut. Trader yang baik tidak harus selalu berada di market. Ia juga harus tahu kapan peluang belum cukup jelas dan kapan lebih baik menunggu.</p>
  `
},
{
  title: "Candle Konfirmasi, Tanda Harga Berpotensi Berbalik",
  content: `
    <h2>1. PENGERTIAN</h2>

    <p>Setelah mempelajari Support, Resistance, dan Trend, sekarang kita masuk ke salah satu materi penting dalam membaca pergerakan harga, yaitu Candle Konfirmasi.</p>

    <p>Candle Konfirmasi adalah Candle yang memberikan petunjuk bahwa harga mungkin akan melanjutkan pergerakan atau mengalami perubahan arah.</p>

    <p>Dalam materi ini, kita akan mengenal beberapa pola Candle yang sering digunakan trader untuk membaca kemungkinan reaksi harga, yaitu:</p>

    <ul>
      <li>Engulfing Candle</li>
      <li>Pin Bar</li>
      <li>Hammer</li>
      <li>Shooting Star</li>
    </ul>

    <p>Namun, ada satu hal yang harus kamu pahami sejak awal: pola Candle tidak bisa memastikan harga akan berbalik arah.</p>

    <p>Candle hanya menggambarkan pergerakan harga selama periode tertentu, termasuk harga pembukaan, tertinggi, terendah, dan penutupan. Candle tidak secara langsung menunjukkan siapa yang membeli atau menjual dalam jumlah tertentu.</p>

    <p>Menurut Choky Pinky, jangan hanya menghafal bentuk Candle. Belajarlah memahami di mana pola tersebut muncul dan bagaimana reaksi harga setelahnya.</p>

    <h2>2. FUNGSI</h2>

    <p>Kenapa Candle Konfirmasi perlu dipelajari?</p>

    <p><strong>1. Membantu Membaca Reaksi Harga</strong></p>
    <p>Candle dapat memberikan gambaran apakah harga mengalami penolakan di suatu area atau justru berhasil bergerak melewati area tersebut.</p>

    <p><strong>2. Membantu Menyaring Peluang Entry</strong></p>
    <p>Jika harga mendekati Support dalam kondisi trend naik, pola Candle tertentu bisa menjadi salah satu petunjuk tambahan untuk mengamati peluang BUY.</p>
    <p>Jika harga mendekati Resistance dalam kondisi trend turun, pola Candle tertentu bisa menjadi salah satu petunjuk tambahan untuk mengamati peluang SELL.</p>

    <p><strong>3. Membantu Menentukan Waktu Pengambilan Keputusan</strong></p>
    <p>Dengan menunggu Candle selesai terbentuk, kamu dapat melihat bentuk akhir Candle tersebut sebelum membuat keputusan berdasarkan pola yang sedang diamati.</p>

    <p><strong>4. Mengurangi Keputusan Berdasarkan Tebakan</strong></p>
    <p>Daripada langsung entry hanya karena harga menyentuh suatu area, kamu bisa menunggu reaksi harga yang sesuai dengan aturan strategi.</p>

    <p>Ingat, Candle Konfirmasi hanya salah satu bagian dari analisis. Tetap perhatikan struktur trend, Support dan Resistance, kondisi market, serta risiko transaksi.</p>

    <h2>3. CARA KERJA</h2>

    <p>Ada beberapa pola Candle yang perlu kamu kenali.</p>

    <h3>A. Engulfing Candle</h3>

    <p>Engulfing adalah pola yang terdiri dari dua Candle. Body Candle kedua lebih besar dan menutupi body Candle pertama.</p>

    <p><strong>Bullish Engulfing:</strong></p>
    <ul>
      <li>Candle pertama bearish.</li>
      <li>Candle kedua bullish.</li>
      <li>Body Candle bullish kedua menutupi body Candle bearish pertama.</li>
    </ul>
    <p>Pola ini menunjukkan bahwa harga bergerak naik dengan kuat dibandingkan rentang body Candle sebelumnya. Dalam konteks tertentu, pola ini dapat menjadi petunjuk potensi perubahan arah ke atas.</p>

    <p><strong>Bearish Engulfing:</strong></p>
    <ul>
      <li>Candle pertama bullish.</li>
      <li>Candle kedua bearish.</li>
      <li>Body Candle bearish kedua menutupi body Candle bullish pertama.</li>
    </ul>
    <p>Pola ini dapat menjadi petunjuk potensi perubahan arah ke bawah, terutama jika muncul di area Resistance atau setelah kenaikan harga.</p>

    <p>Catatan: Dalam definisi Body Engulfing, yang dibandingkan adalah body kedua Candle. Wick tidak harus ikut tertutup seluruhnya.</p>

    <h3>B. Pin Bar</h3>

    <p>Pin Bar adalah istilah umum untuk Candle yang memiliki salah satu sumbu relatif panjang dibandingkan body-nya. Pola ini dapat menunjukkan adanya penolakan harga di salah satu sisi.</p>

    <p><strong>Bullish Pin Bar:</strong></p>
    <p>Memiliki sumbu bawah yang relatif panjang dan body berada di bagian atas Candle. Pola ini dapat menunjukkan bahwa harga sempat bergerak turun, tetapi kemudian kembali naik sebelum Candle ditutup.</p>

    <p><strong>Bearish Pin Bar:</strong></p>
    <p>Memiliki sumbu atas yang relatif panjang dan body berada di bagian bawah Candle. Pola ini dapat menunjukkan bahwa harga sempat bergerak naik, tetapi kemudian kembali turun sebelum Candle ditutup.</p>

    <p>Pin Bar tidak otomatis berarti pembalikan arah. Perhatikan lokasi kemunculannya dan kondisi market saat itu.</p>

    <h3>C. Hammer</h3>

    <p>Hammer merupakan pola Candle yang biasanya muncul setelah pergerakan turun.</p>

    <p>Ciri-cirinya:</p>
    <ul>
      <li>Body relatif kecil.</li>
      <li>Sumbu bawah panjang, umumnya sekitar dua kali atau lebih dari panjang body.</li>
      <li>Sumbu atas pendek atau hampir tidak terlihat.</li>
    </ul>

    <p>Hammer dapat menunjukkan bahwa harga sempat turun, tetapi kemudian mendapat reaksi beli sehingga penutupan berada lebih tinggi daripada titik terendahnya.</p>

    <p>Hammer lebih bermakna jika muncul setelah penurunan dan berada di area yang relevan, misalnya Support. Jika bentuk serupa muncul setelah kenaikan, pola tersebut tidak tepat langsung disebut Hammer dalam penggunaan candlestick klasik.</p>

    <h3>D. Shooting Star</h3>

    <p>Shooting Star merupakan pola Candle yang biasanya muncul setelah pergerakan naik.</p>

    <p>Ciri-cirinya:</p>
    <ul>
      <li>Body relatif kecil.</li>
      <li>Sumbu atas panjang, umumnya sekitar dua kali atau lebih dari panjang body.</li>
      <li>Sumbu bawah pendek atau hampir tidak terlihat.</li>
    </ul>

    <p>Pola ini menunjukkan bahwa harga sempat naik, tetapi kemudian mengalami tekanan turun sebelum Candle ditutup.</p>

    <p>Shooting Star lebih bermakna jika muncul setelah kenaikan harga dan berada di area yang relevan, misalnya Resistance.</p>

    <p>Ingat, bentuk Candle yang mirip belum tentu memiliki makna yang sama jika muncul dalam kondisi market yang berbeda.</p>

    <h2>4. PENJELASAN MENDALAM</h2>

    <h3>Bagian A: Kenapa Lokasi Candle Sangat Penting?</h3>

    <p>Kesalahan pemula adalah menganggap setiap pola Candle memiliki kekuatan yang sama di semua tempat.</p>

    <p>Padahal, lokasi kemunculan pola sangat penting untuk membantu kita memahami konteks pergerakan harga.</p>

    <p><strong>Contoh 1: Bullish Engulfing di Support</strong></p>
    <p>Harga sedang berada dalam kecenderungan naik, kemudian turun melakukan koreksi ke zona Support. Di area tersebut muncul Bullish Engulfing.</p>
    <p>Kondisi ini dapat menjadi petunjuk tambahan bahwa harga berpotensi melanjutkan kenaikan. Namun, tetap tidak ada jaminan bahwa harga akan naik.</p>

    <p><strong>Contoh 2: Bearish Engulfing di Resistance</strong></p>
    <p>Harga sedang berada dalam kecenderungan turun, kemudian naik melakukan koreksi ke zona Resistance. Di area tersebut muncul Bearish Engulfing.</p>
    <p>Kondisi ini dapat menjadi petunjuk tambahan bahwa harga berpotensi melanjutkan penurunan.</p>

    <p><strong>Contoh 3: Hammer di Tengah Chart</strong></p>
    <p>Hammer muncul di tengah pergerakan harga tanpa berada di area Support atau struktur penting.</p>
    <p>Pola tersebut tetap merupakan bentuk Candle yang bisa diamati, tetapi konteksnya mungkin tidak sekuat pola yang muncul di area penting.</p>

    <p>Jadi, jangan hanya mencari bentuk Candle. Perhatikan juga lokasi dan kondisi market ketika pola tersebut terbentuk.</p>

    <h3>Bagian B: Tunggu Candle Selesai Terbentuk</h3>

    <p>Candle yang masih berjalan dapat berubah bentuk sebelum periode Timeframe berakhir.</p>

    <p>Contohnya, sebuah Candle terlihat seperti Hammer ketika masih berjalan. Namun, beberapa menit kemudian harga turun kembali sehingga bentuk akhirnya tidak lagi memenuhi karakteristik Hammer.</p>

    <p>Karena itu, jika strategi kamu menggunakan konfirmasi penutupan Candle, tunggulah sampai Candle selesai terbentuk.</p>

    <p>Namun, perlu diingat bahwa Candle yang sudah ditutup hanya memastikan bentuk akhirnya. Penutupan Candle tidak menjamin harga berikutnya akan bergerak sesuai arah pola.</p>

    <h3>Bagian C: Gabungkan dengan Trend dan Support Resistance</h3>

    <p>Untuk latihan awal, gunakan urutan pengamatan berikut:</p>

    <ol>
      <li>Tentukan terlebih dahulu apakah market sedang Uptrend, Downtrend, atau Sideways.</li>
      <li>Tandai zona Support dan Resistance yang relevan.</li>
      <li>Tunggu harga mendekati zona yang sudah ditandai.</li>
      <li>Amati apakah muncul pola Candle yang sesuai dengan strategi.</li>
      <li>Tentukan apakah kondisi tersebut memenuhi aturan entry dan risiko yang sudah direncanakan.</li>
    </ol>

    <p>Urutan ini membantu kamu menghindari kebiasaan mencari pola Candle secara acak di seluruh chart.</p>

    <p>Jangan menganggap semakin banyak pola Candle yang terlihat berarti semakin banyak peluang bagus. Kualitas konteks dan aturan strategi tetap lebih penting daripada jumlah pola.</p>

    <h2>5. CONTOH NYATA</h2>

    <p>Semua angka dan kondisi berikut adalah <strong>SIMULASI UNTUK BELAJAR</strong>, bukan prediksi harga atau jaminan profit.</p>

    <p><strong>Contoh 1 - Bullish Engulfing:</strong></p>
    <p>Harga XAUUSD sedang turun mendekati zona Support sekitar 2640.00.</p>
    <p>Muncul Candle bearish dengan body kecil, kemudian disusul Candle bullish yang body-nya menutupi body Candle sebelumnya.</p>
    <p>Pola tersebut dapat menjadi petunjuk tambahan bahwa tekanan beli mulai terlihat. Namun, kamu tetap perlu memperhatikan struktur harga dan aturan strategi sebelum mengambil keputusan.</p>

    <p><strong>Contoh 2 - Bearish Engulfing:</strong></p>
    <p>Harga sedang naik menuju zona Resistance sekitar 2650.00.</p>
    <p>Muncul Candle bullish, kemudian disusul Candle bearish dengan body yang menutupi body Candle bullish sebelumnya.</p>
    <p>Pola ini dapat menjadi petunjuk tambahan adanya tekanan jual di area tersebut.</p>

    <p><strong>Contoh 3 - Hammer:</strong></p>
    <p>Harga bergerak turun dan mendekati zona Support. Kemudian muncul Candle dengan body kecil dan sumbu bawah yang panjang.</p>
    <p>Harga sempat turun lebih jauh, tetapi kembali naik sebelum Candle ditutup.</p>
    <p>Pola ini dapat menunjukkan adanya penolakan harga di sisi bawah. Namun, tetap tunggu apakah kondisi tersebut sesuai dengan aturan strategi.</p>

    <p><strong>Contoh 4 - Shooting Star:</strong></p>
    <p>Harga bergerak naik dan mendekati zona Resistance. Kemudian muncul Candle dengan body kecil dan sumbu atas yang panjang.</p>
    <p>Harga sempat naik lebih tinggi, tetapi kemudian turun kembali sebelum Candle ditutup.</p>
    <p>Pola ini dapat menunjukkan adanya penolakan harga di sisi atas.</p>

    <h2>6. PENERAPAN</h2>

    <p>Sekarang waktunya latihan mengenali pola Candle di chart XAUUSD.</p>

    <p><strong>1. Buka Chart XAUUSD.</strong></p>
    <p>Gunakan Timeframe H1 untuk latihan awal.</p>

    <p><strong>2. Tentukan Kondisi Trend.</strong></p>
    <p>Amati apakah harga sedang naik, turun, atau bergerak Sideways.</p>

    <p><strong>3. Tandai Support dan Resistance.</strong></p>
    <p>Gunakan zona yang sudah kamu pelajari pada materi sebelumnya.</p>

    <p><strong>4. Cari Pola Candle.</strong></p>
    <p>Amati apakah ada Engulfing, Pin Bar, Hammer, atau Shooting Star di sekitar zona yang sudah ditandai.</p>

    <p><strong>5. Tunggu Candle Ditutup.</strong></p>
    <p>Jika strategi kamu menggunakan konfirmasi penutupan Candle, jangan mengambil keputusan dari bentuk Candle yang masih berjalan.</p>

    <p><strong>6. Catat Hasil Pengamatan.</strong></p>
    <ul>
      <li>Pola Candle apa yang kamu temukan?</li>
      <li>Di mana lokasi pola tersebut muncul?</li>
      <li>Bagaimana kondisi trend saat itu?</li>
      <li>Apakah pola muncul di dekat Support atau Resistance?</li>
      <li>Apa yang terjadi setelah Candle selesai terbentuk?</li>
    </ul>

    <p>Untuk tahap ini, fokuslah pada pengamatan dan pencatatan. Tidak perlu memaksakan entry hanya karena menemukan salah satu pola.</p>

    <h2>7. KESALAHAN UMUM</h2>

    <p><strong>1. Entry Sebelum Candle Ditutup.</strong></p>
    <p>Bentuk Candle yang masih berjalan bisa berubah. Jika strategi membutuhkan konfirmasi penutupan, tunggulah sampai periode Candle selesai.</p>

    <p><strong>2. Menganggap Semua Hammer Pasti Naik.</strong></p>
    <p>Hammer bukan jaminan harga akan naik. Perhatikan trend, lokasi, dan reaksi harga berikutnya.</p>

    <p><strong>3. Menganggap Semua Shooting Star Pasti Turun.</strong></p>
    <p>Shooting Star hanya menunjukkan kemungkinan penolakan harga di sisi atas. Harga masih bisa melanjutkan kenaikan.</p>

    <p><strong>4. Menghafal Bentuk Tanpa Memahami Lokasi.</strong></p>
    <p>Pola Candle yang muncul di tengah pergerakan mungkin memiliki konteks berbeda dibandingkan pola yang muncul di zona Support atau Resistance.</p>

    <p><strong>5. Menganggap Candle Menunjukkan Siapa yang Menguasai Seluruh Market.</strong></p>
    <p>Candle hanya merangkum pergerakan harga pada chart dan sumber data yang digunakan broker. Candle tidak secara langsung memperlihatkan seluruh transaksi atau jumlah pembeli dan penjual di pasar global.</p>

    <p><strong>6. Menggunakan Terlalu Banyak Pola.</strong></p>
    <p>Jangan menghafal puluhan pola sekaligus. Kuasai beberapa pola dasar dan pelajari bagaimana pola tersebut bekerja dalam strategi yang bisa diuji.</p>

    <p><strong>7. Menganggap Pola yang Sama Selalu Memberikan Hasil yang Sama.</strong></p>
    <p>Pola yang sama dapat menghasilkan pergerakan berbeda karena kondisi market, volatilitas, waktu, dan lokasi kemunculannya tidak selalu sama.</p>

    <h2>8. TIPS CHOKY PINKY</h2>

    <p><strong>Prinsip 1: Jangan Entry Hanya karena Melihat Bentuk Candle.</strong></p>
    <p>Pastikan pola muncul di area yang relevan dan sesuai dengan aturan strategi yang kamu gunakan.</p>

    <p><strong>Prinsip 2: Perhatikan Struktur Sebelum Konfirmasi.</strong></p>
    <p>Trend dan Support Resistance membantu memberikan konteks. Candle Konfirmasi menjadi salah satu petunjuk tambahan, bukan pengganti analisis.</p>

    <p><strong>Prinsip 3: Tunggu Sesuai Aturan Strategi.</strong></p>
    <p>Jika strategi membutuhkan Candle yang sudah ditutup, jangan terburu-buru mengambil keputusan saat Candle masih berjalan.</p>

    <p><strong>Prinsip 4: Terima Bahwa Konfirmasi Bisa Gagal.</strong></p>
    <p>Walaupun semua kondisi terlihat sesuai, harga tetap bisa bergerak berlawanan. Karena itu, rencana Stop Loss dan pengelolaan risiko tetap diperlukan.</p>

    <h2>9. RANGKUMAN</h2>

    <ul>
      <li>Candle Konfirmasi membantu membaca kemungkinan reaksi harga, bukan memastikan arah berikutnya.</li>
      <li>Engulfing terdiri dari dua Candle dengan body kedua menutupi body pertama.</li>
      <li>Pin Bar memiliki salah satu sumbu yang relatif panjang dibandingkan body.</li>
      <li>Hammer biasanya muncul setelah penurunan dan memiliki sumbu bawah panjang.</li>
      <li>Shooting Star biasanya muncul setelah kenaikan dan memiliki sumbu atas panjang.</li>
      <li>Lokasi kemunculan pola sangat penting untuk memahami konteksnya.</li>
      <li>Candle yang masih berjalan dapat berubah bentuk sebelum ditutup.</li>
      <li>Penutupan Candle memastikan bentuk akhirnya, bukan menjamin arah harga berikutnya.</li>
      <li>Candle tidak secara langsung menunjukkan seluruh aktivitas transaksi pasar global.</li>
      <li>Gabungkan pola Candle dengan Trend, Support, Resistance, dan aturan risiko.</li>
    </ul>

    <p><strong>Pesan Choky Pinky:</strong></p>
    <p>Jangan menjadi trader yang hanya hafal bentuk Candle. Jadilah trader yang memahami konteks. Candle yang bagus di lokasi yang tidak tepat belum tentu menjadi peluang yang layak. Belajarlah membaca keseluruhan kondisi market sebelum mengambil keputusan.</p>
  `
},
    {
  title: "Pending Order, Cara Entry Tanpa Menunggu Chart Seharian",
  content: `
    <h2>1. PENGERTIAN</h2>

    <p>Pernahkah kamu menemukan area entry yang menarik, tetapi tidak bisa terus-menerus melihat chart karena harus bekerja, beraktivitas, atau beristirahat?</p>

    <p>Nah, salah satu fitur yang bisa membantu adalah <strong>Pending Order</strong>.</p>

    <p>Pending Order adalah perintah untuk membuka posisi secara otomatis ketika harga mencapai kondisi atau level yang sudah ditentukan sebelumnya.</p>

    <p>Berbeda dengan Market Order yang digunakan untuk membuka posisi berdasarkan harga yang tersedia saat itu, Pending Order menunggu sampai kondisi pemicu yang ditentukan terpenuhi.</p>

    <p>Di MT5 terdapat empat jenis Pending Order utama:</p>

    <ul>
      <li><strong>Buy Limit:</strong> Perintah BUY pada harga yang ditentukan di bawah harga Ask saat ini.</li>
      <li><strong>Sell Limit:</strong> Perintah SELL pada harga yang ditentukan di atas harga Bid saat ini.</li>
      <li><strong>Buy Stop:</strong> Perintah BUY pada harga yang ditentukan di atas harga Ask saat ini.</li>
      <li><strong>Sell Stop:</strong> Perintah SELL pada harga yang ditentukan di bawah harga Bid saat ini.</li>
    </ul>

    <p>Pending Order bukan alat untuk memastikan entry mendapatkan harga terbaik. Fungsinya adalah membantu menjalankan rencana entry ketika kondisi harga yang ditentukan tercapai.</p>

    <p>Menurut Choky Pinky, kita tidak harus terus-menerus menatap chart. Lebih baik membuat rencana yang jelas, memasang order sesuai kebutuhan, dan tetap memahami risiko yang mungkin terjadi.</p>

    <h2>2. FUNGSI</h2>

    <p>Kenapa Pending Order perlu dipelajari?</p>

    <p><strong>1. Membantu Menjalankan Rencana Entry</strong></p>
    <p>Jika kamu sudah menentukan area entry berdasarkan analisis, Pending Order dapat membantu mengeksekusi rencana tersebut ketika harga mencapai level yang ditentukan.</p>

    <p><strong>2. Mengurangi Kebutuhan Menunggu di Depan Chart</strong></p>
    <p>Kamu tidak perlu terus-menerus menunggu harga menyentuh area entry. Order dapat dipasang terlebih dahulu sesuai aturan strategi.</p>

    <p><strong>3. Membantu Mengurangi Keputusan Spontan</strong></p>
    <p>Dengan menentukan level entry sebelum harga sampai ke area tersebut, kamu bisa mengurangi kebiasaan mengejar harga karena takut ketinggalan peluang.</p>

    <p><strong>4. Membantu Menyiapkan SL dan TP</strong></p>
    <p>Ketika memasang Pending Order, kamu juga dapat menentukan Stop Loss dan Take Profit sesuai rencana transaksi, jika fitur tersebut tersedia pada jenis order yang digunakan.</p>

    <p>Namun, Pending Order bukan jaminan bahwa transaksi akan tereksekusi tepat pada harga yang kamu inginkan. Kondisi market, gap harga, likuiditas, dan aturan broker dapat memengaruhi hasil eksekusi.</p>

    <h2>3. CARA KERJA</h2>

    <h3>A. Buy Limit</h3>

    <p>Buy Limit digunakan ketika kamu ingin membeli pada harga yang lebih rendah daripada harga Ask saat ini.</p>

    <p>Contoh:</p>
    <ul>
      <li>Harga Ask XAUUSD saat ini: 2650.00</li>
      <li>Kamu ingin BUY jika harga turun ke: 2645.00</li>
      <li>Kamu memasang Buy Limit di: 2645.00</li>
    </ul>

    <p>Jika harga Ask mencapai level pemicu sesuai ketentuan broker, order dapat dieksekusi menjadi posisi BUY.</p>

    <h3>B. Sell Limit</h3>

    <p>Sell Limit digunakan ketika kamu ingin menjual pada harga yang lebih tinggi daripada harga Bid saat ini.</p>

    <p>Contoh:</p>
    <ul>
      <li>Harga Bid XAUUSD saat ini: 2650.00</li>
      <li>Kamu ingin SELL jika harga naik ke: 2655.00</li>
      <li>Kamu memasang Sell Limit di: 2655.00</li>
    </ul>

    <p>Jika harga Bid mencapai level pemicu sesuai ketentuan broker, order dapat dieksekusi menjadi posisi SELL.</p>

    <h3>C. Buy Stop</h3>

    <p>Buy Stop digunakan ketika kamu ingin membeli jika harga bergerak naik melewati level tertentu di atas harga Ask saat ini.</p>

    <p>Contoh:</p>
    <ul>
      <li>Harga Ask XAUUSD saat ini: 2650.00</li>
      <li>Kamu ingin BUY jika harga naik ke: 2655.00</li>
      <li>Kamu memasang Buy Stop di: 2655.00</li>
    </ul>

    <p>Jika harga Ask mencapai level pemicu sesuai ketentuan broker, order dapat dieksekusi menjadi posisi BUY.</p>

    <h3>D. Sell Stop</h3>

    <p>Sell Stop digunakan ketika kamu ingin menjual jika harga bergerak turun melewati level tertentu di bawah harga Bid saat ini.</p>

    <p>Contoh:</p>
    <ul>
      <li>Harga Bid XAUUSD saat ini: 2650.00</li>
      <li>Kamu ingin SELL jika harga turun ke: 2645.00</li>
      <li>Kamu memasang Sell Stop di: 2645.00</li>
    </ul>

    <p>Jika harga Bid mencapai level pemicu sesuai ketentuan broker, order dapat dieksekusi menjadi posisi SELL.</p>

    <p><strong>Catatan penting:</strong> BUY umumnya dibuka pada harga Ask dan ditutup pada harga Bid. SELL umumnya dibuka pada harga Bid dan ditutup pada harga Ask. Karena itu, perhatikan Spread ketika menentukan level Pending Order.</p>

    <h2>4. PENJELASAN MENDALAM</h2>

    <h3>Bagian A: Cara Menentukan Jenis Pending Order</h3>

    <p>Jangan memilih Pending Order hanya karena ingin menggunakan fitur tersebut. Tentukan jenis order berdasarkan rencana dan kondisi harga.</p>

    <p><strong>Gunakan Buy Limit jika:</strong></p>
    <ul>
      <li>Harga sedang bergerak turun menuju area yang ingin kamu amati.</li>
      <li>Kamu memiliki rencana BUY pada harga yang lebih rendah.</li>
      <li>Area tersebut sesuai dengan aturan strategi yang sudah diuji.</li>
    </ul>

    <p><strong>Gunakan Sell Limit jika:</strong></p>
    <ul>
      <li>Harga sedang bergerak naik menuju area yang ingin kamu amati.</li>
      <li>Kamu memiliki rencana SELL pada harga yang lebih tinggi.</li>
      <li>Area tersebut sesuai dengan aturan strategi yang sudah diuji.</li>
    </ul>

    <p><strong>Gunakan Buy Stop jika:</strong></p>
    <ul>
      <li>Kamu ingin mengamati peluang BUY setelah harga menembus level tertentu ke atas.</li>
      <li>Level tersebut sudah ditentukan berdasarkan strategi.</li>
      <li>Kamu memahami risiko penembusan palsu dan kemungkinan slippage.</li>
    </ul>

    <p><strong>Gunakan Sell Stop jika:</strong></p>
    <ul>
      <li>Kamu ingin mengamati peluang SELL setelah harga menembus level tertentu ke bawah.</li>
      <li>Level tersebut sudah ditentukan berdasarkan strategi.</li>
      <li>Kamu memahami risiko penembusan palsu dan kemungkinan slippage.</li>
    </ul>

    <h3>Bagian B: Cara Memasang Pending Order di MT5</h3>

    <p>Berikut langkah umum untuk memasang Pending Order melalui MT5. Nama menu dan tampilan dapat berbeda tergantung perangkat serta versi aplikasi.</p>

    <ol>
      <li>Buka aplikasi MT5.</li>
      <li>Pilih simbol XAUUSD pada akun yang digunakan.</li>
      <li>Buka menu New Order atau Order Baru.</li>
      <li>Pada pilihan Type, pilih Pending Order.</li>
      <li>Pilih jenis order: Buy Limit, Sell Limit, Buy Stop, atau Sell Stop.</li>
      <li>Masukkan harga entry yang sudah direncanakan.</li>
      <li>Masukkan volume atau lot sesuai perhitungan risiko.</li>
      <li>Atur Stop Loss dan Take Profit jika sudah ditentukan dalam rencana.</li>
      <li>Atur waktu kedaluwarsa jika fitur tersebut tersedia dan diperlukan.</li>
      <li>Periksa kembali semua detail sebelum menekan Place atau tombol konfirmasi.</li>
    </ol>

    <p>Perhatikan bahwa broker dapat menetapkan jarak minimum antara harga saat ini dengan level Pending Order. Broker juga dapat memiliki ketentuan volume minimum, perubahan order, dan waktu kedaluwarsa.</p>

    <p>Jangan memasang order jika kamu belum memahami nilai risiko yang mungkin terjadi ketika order aktif.</p>

    <h3>Bagian C: Pending Order Tetap Aktif Walaupun Aplikasi Ditutup</h3>

    <p>Ini hal yang sangat penting untuk dipahami.</p>

    <p>Setelah Pending Order berhasil dikirim dan tercatat di server broker, order tersebut umumnya tetap aktif walaupun aplikasi MT5 di HP atau komputer ditutup.</p>

    <p>Artinya:</p>
    <ul>
      <li>Order masih bisa terpicu ketika harga mencapai level yang ditentukan.</li>
      <li>Posisi dapat terbuka meskipun kamu sedang tidak melihat chart.</li>
      <li>Stop Loss dan Take Profit yang sudah terpasang dapat tetap dikelola oleh server broker sesuai ketentuannya.</li>
    </ul>

    <p>Karena itu, jangan menganggap menutup aplikasi berarti membatalkan order atau menghentikan risiko.</p>

    <p>Gunakan notifikasi, periksa status order secara berkala, dan pahami bagaimana cara membatalkan Pending Order jika rencana sudah tidak berlaku.</p>

    <p>Jika kamu tidak bisa memantau atau mengelola posisi yang mungkin terbuka, pertimbangkan kembali apakah memasang order tersebut sesuai dengan kondisi dan kemampuanmu.</p>

    <h3>Bagian D: Kapan Pending Order Harus Dibatalkan?</h3>

    <p>Pending Order tidak harus dibiarkan aktif selamanya.</p>

    <p>Order sebaiknya dievaluasi atau dibatalkan ketika:</p>
    <ul>
      <li>Struktur market berubah sehingga alasan entry sudah tidak berlaku.</li>
      <li>Zona Support atau Resistance yang menjadi dasar analisis sudah ditembus dan tidak lagi sesuai dengan rencana.</li>
      <li>Kondisi market berubah sehingga risiko tidak lagi sesuai dengan strategi.</li>
      <li>Jadwal berita atau kondisi volatilitas membuat rencana awal tidak lagi layak dijalankan.</li>
      <li>Waktu kedaluwarsa yang sudah ditentukan telah tercapai.</li>
    </ul>

    <p>Menurut metode latihan Choky Pinky, Pending Order yang belum terpicu dapat dievaluasi kembali pada akhir sesi trading. Salah satu aturan pribadi yang bisa digunakan adalah memeriksa dan membatalkan order yang tidak lagi relevan sebelum pukul 22.00 WIB.</p>

    <p>Jam tersebut adalah contoh aturan pribadi, bukan batas waktu universal. Ingat juga bahwa waktu server broker belum tentu sama dengan WIB.</p>

    <h3>Bagian E: Pending Order Tidak Selalu Lebih Baik daripada Market Order</h3>

    <p>Setiap jenis order memiliki kegunaan dan risikonya masing-masing.</p>

    <p>Pending Order membantu menjalankan rencana pada level tertentu, tetapi harga bisa bergerak tanpa menyentuh level tersebut.</p>

    <p>Market Order memungkinkan transaksi dibuka berdasarkan harga yang tersedia saat itu, tetapi harga eksekusi dapat berbeda dari harga yang terlihat ketika tombol ditekan.</p>

    <p>Jadi, jangan memilih jenis order hanya karena ingin terlihat lebih profesional. Pilih berdasarkan aturan strategi dan kondisi yang sedang terjadi.</p>

    <h2>5. CONTOH NYATA</h2>

    <p>Semua angka berikut adalah <strong>SIMULASI UNTUK BELAJAR</strong>, bukan rekomendasi entry atau prediksi harga XAUUSD.</p>

    <p><strong>Contoh 1 - Buy Limit:</strong></p>
    <p>Harga XAUUSD sedang berada di 2650.00. Kamu menemukan zona Support yang relevan di sekitar 2645.00.</p>
    <p>Kamu membuat rencana BUY pada 2645.00 dan memasang Buy Limit di level tersebut.</p>
    <p>Jika harga mencapai level pemicu dan order berhasil dieksekusi, posisi BUY akan terbuka sesuai ketentuan broker.</p>

    <p><strong>Contoh 2 - Sell Limit:</strong></p>
    <p>Harga XAUUSD sedang berada di 2640.00. Kamu menemukan zona Resistance yang relevan di sekitar 2645.00.</p>
    <p>Kamu membuat rencana SELL pada 2645.00 dan memasang Sell Limit di level tersebut.</p>
    <p>Jika harga mencapai level pemicu dan order berhasil dieksekusi, posisi SELL akan terbuka sesuai ketentuan broker.</p>

    <p><strong>Contoh 3 - Buy Stop:</strong></p>
    <p>Harga XAUUSD sedang berada di 2640.00. Kamu ingin mengamati kemungkinan BUY jika harga berhasil menembus level 2645.00.</p>
    <p>Kamu memasang Buy Stop di 2645.00 sesuai aturan strategi.</p>
    <p>Jika harga mencapai level pemicu, order dapat dieksekusi. Namun, penembusan tersebut bisa saja gagal dan harga kembali turun.</p>

    <p><strong>Contoh 4 - Sell Stop:</strong></p>
    <p>Harga XAUUSD sedang berada di 2650.00. Kamu ingin mengamati kemungkinan SELL jika harga berhasil menembus level 2645.00 ke bawah.</p>
    <p>Kamu memasang Sell Stop di 2645.00 sesuai aturan strategi.</p>
    <p>Jika harga mencapai level pemicu, order dapat dieksekusi. Namun, harga tetap bisa berbalik naik setelah penembusan.</p>

    <p><strong>Contoh 5 - Pending Order Tidak Terpicu:</strong></p>
    <p>Kamu memasang Buy Limit di 2645.00. Namun, harga hanya turun sampai 2646.00 lalu kembali naik.</p>
    <p>Karena level pemicu tidak tercapai, order tidak terbuka. Tidak ada transaksi yang terjadi dari order tersebut.</p>
    <p>Jangan mengejar harga dengan mengubah level entry secara spontan hanya karena takut kehilangan peluang.</p>

    <h2>6. PENERAPAN</h2>

    <p>Sekarang waktunya latihan memasang Pending Order di akun Demo.</p>

    <p><strong>1. Buka Akun Demo.</strong></p>
    <p>Gunakan akun Demo agar kamu dapat mempelajari fitur tanpa mempertaruhkan uang sungguhan.</p>

    <p><strong>2. Buka Chart XAUUSD.</strong></p>
    <p>Amati struktur trend dan zona Support serta Resistance yang sudah dipelajari.</p>

    <p><strong>3. Tentukan Rencana Entry.</strong></p>
    <p>Tentukan apakah kondisi yang kamu amati lebih sesuai dengan Buy Limit, Sell Limit, Buy Stop, atau Sell Stop.</p>

    <p><strong>4. Hitung Risiko Sebelum Memasang Order.</strong></p>
    <p>Tentukan volume berdasarkan jarak Stop Loss, spesifikasi kontrak, tick value, mata uang akun, dan biaya transaksi. Jangan menganggap lot 0.01 otomatis memiliki risiko kecil.</p>

    <p><strong>5. Pasang Pending Order.</strong></p>
    <p>Masukkan harga entry, volume, Stop Loss, dan Take Profit sesuai rencana. Periksa semua detail sebelum mengonfirmasi.</p>

    <p><strong>6. Periksa Status Order.</strong></p>
    <p>Pastikan order muncul di bagian Trade atau tab yang menampilkan order aktif. Pelajari cara mengubah dan membatalkan order.</p>

    <p><strong>7. Catat Hasil Latihan.</strong></p>
    <ul>
      <li>Jenis Pending Order yang digunakan.</li>
      <li>Alasan memilih level entry.</li>
      <li>Harga entry yang direncanakan.</li>
      <li>Harga Stop Loss dan Take Profit.</li>
      <li>Perkiraan risiko berdasarkan spesifikasi akun.</li>
      <li>Apakah order terpicu, kedaluwarsa, atau dibatalkan.</li>
    </ul>

    <p>Latihan ini bertujuan agar kamu memahami cara kerja Pending Order, bukan mengejar jumlah transaksi.</p>

    <h2>7. KESALAHAN UMUM</h2>

    <p><strong>1. Memasang Pending Order Tanpa Analisis.</strong></p>
    <p>Jangan memasang order hanya karena ingin memiliki posisi. Tentukan area dan alasan entry terlebih dahulu.</p>

    <p><strong>2. Menganggap Pending Order Pasti Dieksekusi di Harga yang Sama.</strong></p>
    <p>Dalam kondisi tertentu, gap harga, volatilitas, dan aturan eksekusi broker dapat menyebabkan harga eksekusi berbeda dari level pemicu.</p>

    <p><strong>3. Lupa Membatalkan Order yang Tidak Relevan.</strong></p>
    <p>Order yang masih aktif dapat terpicu walaupun alasan analisis awal sudah tidak berlaku. Periksa order dan batalkan jika rencana sudah berubah.</p>

    <p><strong>4. Menganggap Menutup Aplikasi Berarti Order Berhenti.</strong></p>
    <p>Pending Order yang sudah tercatat di server broker umumnya tetap aktif walaupun aplikasi ditutup. Menutup aplikasi bukan cara membatalkan order.</p>

    <p><strong>5. Tidak Memasang Stop Loss Tanpa Rencana Risiko.</strong></p>
    <p>Jika strategi membutuhkan batas kerugian melalui Stop Loss, tentukan sebelum memasang order. Ingat, Stop Loss tidak menjamin harga eksekusi persis pada level yang ditentukan.</p>

    <p><strong>6. Mengubah Level Entry karena Tidak Sabar.</strong></p>
    <p>Jangan terus menggeser Pending Order hanya karena harga belum menyentuh level yang direncanakan. Perubahan harus berdasarkan alasan analisis, bukan emosi.</p>

    <p><strong>7. Menganggap Satu Pending Order Bisa Memiliki Banyak Target Secara Otomatis.</strong></p>
    <p>Pada posisi standar, satu posisi biasanya memiliki satu level Take Profit yang berlaku untuk volume posisi tersebut. Jika ingin membagi target, diperlukan pengaturan posisi atau beberapa order sesuai fitur dan ketentuan broker.</p>

    <p><strong>8. Mengabaikan Spread dan Perbedaan Bid-Ask.</strong></p>
    <p>Harga pemicu BUY dan SELL dapat menggunakan sisi harga yang berbeda. Pahami perbedaan Bid dan Ask sebelum memasang level Pending Order.</p>

    <h2>8. TIPS CHOKY PINKY</h2>

    <p><strong>Prinsip 1: Rencanakan Sebelum Memasang.</strong></p>
    <p>Jangan memasang Pending Order hanya karena chart sedang bergerak cepat. Tentukan alasan, level, dan risiko terlebih dahulu.</p>

    <p><strong>Prinsip 2: Satu Rencana Lebih Baik daripada Banyak Order Tanpa Alasan.</strong></p>
    <p>Untuk latihan awal, kamu bisa membatasi diri pada satu rencana Pending Order yang benar-benar dipahami. Ini adalah aturan latihan pribadi, bukan batas universal.</p>

    <p><strong>Prinsip 3: Periksa Order yang Masih Aktif.</strong></p>
    <p>Jangan lupa bahwa order dapat terpicu ketika kamu sedang tidak membuka aplikasi. Gunakan notifikasi dan periksa statusnya sesuai rencana.</p>

    <p><strong>Prinsip 4: Tidak Terpicu Bukan Berarti Gagal.</strong></p>
    <p>Jika harga tidak mencapai level entry, tidak ada transaksi dari order tersebut. Jangan mengejar harga hanya karena peluang yang direncanakan tidak terjadi.</p>

    <p><strong>Prinsip 5: Pahami Risiko Sebelum Meninggalkan Chart.</strong></p>
    <p>Jika order terpicu saat kamu tidak memantau market, posisi tetap memiliki risiko. Pastikan kamu memahami rencana pengelolaan posisi dan memiliki cara untuk memantau kondisi penting.</p>

    <h2>9. RANGKUMAN</h2>

    <ul>
      <li>Pending Order adalah perintah transaksi yang menunggu kondisi harga tertentu.</li>
      <li>Buy Limit dipasang di bawah harga Ask saat ini.</li>
      <li>Sell Limit dipasang di atas harga Bid saat ini.</li>
      <li>Buy Stop dipasang di atas harga Ask saat ini.</li>
      <li>Sell Stop dipasang di bawah harga Bid saat ini.</li>
      <li>Pending Order membantu menjalankan rencana, tetapi tidak menjamin harga eksekusi tepat sesuai level.</li>
      <li>Order yang sudah tercatat di server broker umumnya tetap aktif meskipun aplikasi ditutup.</li>
      <li>Periksa dan batalkan order jika alasan analisis sudah tidak berlaku.</li>
      <li>Perhatikan Spread, Bid-Ask, volatilitas, dan aturan broker.</li>
      <li>Hitung risiko sebelum memasang order dan jangan menganggap lot 0.01 otomatis aman.</li>
      <li>Jika order tidak terpicu, jangan mengejar harga secara spontan.</li>
    </ul>

    <p><strong>Pesan Choky Pinky:</strong></p>
    <p>Pending Order bukan alat untuk mencari entry sebanyak-banyaknya. Gunakan fitur ini untuk menjalankan rencana yang sudah dibuat. Ingat, tidak semua area harus dipasang order dan tidak semua peluang harus diambil. Menunggu juga merupakan bagian dari trading.</p>
  `
},
    {
  title: "Manajemen Risiko, Cara Hitung Lot, dan Aturan 1 Entry 1 Hari",
  content: `
    <h2>1. PENGERTIAN</h2>

    <p>Dalam trading, ada satu hal yang jauh lebih penting daripada sekadar mencari profit, yaitu bagaimana cara mengelola risiko.</p>

    <p>Banyak trader pemula terlalu fokus mencari entry yang bagus. Mereka ingin tahu kapan harus BUY, kapan harus SELL, dan berapa besar target profit yang bisa didapatkan.</p>

    <p>Padahal, sebelum memikirkan keuntungan, kamu harus memahami berapa besar kerugian yang mungkin terjadi jika analisis ternyata salah.</p>

    <p>Inilah yang disebut <strong>Risk Management</strong> atau Manajemen Risiko.</p>

    <p>Manajemen Risiko adalah cara mengatur modal, ukuran posisi, batas kerugian, dan eksposur transaksi agar risiko trading tetap berada dalam batas yang sudah direncanakan.</p>

    <p>Dalam trading XAUUSD, Manajemen Risiko sangat penting karena harga emas dapat bergerak cepat. Perubahan harga yang terlihat kecil sekalipun dapat menghasilkan keuntungan atau kerugian yang berbeda tergantung ukuran posisi dan spesifikasi kontrak.</p>

    <p>Menurut Choky Pinky, jangan hanya belajar bagaimana cara mendapatkan profit. Belajarlah juga bagaimana cara menjaga modal ketika market tidak berjalan sesuai harapan.</p>

    <h2>2. FUNGSI</h2>

    <p>Kenapa Manajemen Risiko wajib dipelajari?</p>

    <p><strong>1. Membatasi Kerugian yang Direncanakan</strong></p>
    <p>Dengan menentukan batas risiko sebelum entry, kamu bisa mengetahui perkiraan kerugian yang bersedia kamu tanggung jika Stop Loss tercapai.</p>

    <p><strong>2. Membantu Menentukan Ukuran Lot</strong></p>
    <p>Ukuran lot tidak boleh dipilih hanya berdasarkan besar modal. Lot harus disesuaikan dengan jarak Stop Loss, nilai tick, spesifikasi kontrak, mata uang akun, dan biaya transaksi.</p>

    <p><strong>3. Menghindari Penggunaan Modal Secara Berlebihan</strong></p>
    <p>Tanpa perhitungan risiko, trader bisa membuka posisi terlalu besar sehingga pergerakan harga yang kecil saja dapat menghasilkan kerugian yang besar.</p>

    <p><strong>4. Membantu Menjaga Konsistensi</strong></p>
    <p>Dengan aturan risiko yang jelas, kamu tidak perlu mengubah ukuran posisi hanya karena sedang menang atau sedang mengalami kerugian.</p>

    <p><strong>5. Membantu Menghadapi Rangkaian Kerugian</strong></p>
    <p>Kerugian beruntun bisa terjadi dalam trading. Manajemen Risiko membantu mengendalikan dampaknya, walaupun tidak dapat menghilangkan risiko kehilangan modal.</p>

    <h2>3. CARA KERJA</h2>

    <h3>A. Tentukan Batas Risiko Sebelum Entry</h3>

    <p>Sebelum membuka posisi, tentukan terlebih dahulu berapa besar kerugian yang sanggup kamu terima jika transaksi mengalami kerugian.</p>

    <p>Sebagai contoh, seorang trader memiliki saldo akun sebesar USD 100.</p>

    <p>Jika ia menggunakan batas risiko ilustratif sebesar 1%, maka perhitungannya:</p>

    <p><strong>USD 100 × 1% = USD 1</strong></p>

    <p>Artinya, ia merencanakan risiko sekitar USD 1 untuk transaksi tersebut, sebelum memperhitungkan kemungkinan biaya tambahan atau slippage.</p>

    <p>Persentase 1% di atas hanya contoh perhitungan edukasi, bukan rekomendasi yang wajib digunakan semua trader.</p>

    <p>Setiap orang memiliki kondisi modal, toleransi risiko, pengalaman, dan kebutuhan yang berbeda. Bahkan risiko 1% pun tetap bisa menghasilkan rangkaian kerugian yang berarti.</p>

    <h3>B. Pahami Hubungan Lot, Stop Loss, dan Risiko</h3>

    <p>Ukuran lot menentukan besar kecilnya eksposur posisi. Semakin besar volume transaksi, semakin besar pula dampak perubahan harga terhadap keuntungan atau kerugian.</p>

    <p>Jarak Stop Loss juga memengaruhi ukuran lot yang dapat digunakan jika kamu ingin mempertahankan batas risiko tertentu.</p>

    <p>Contohnya:</p>
    <ul>
      <li>Modal akun: USD 100.</li>
      <li>Batas risiko ilustratif: USD 1.</li>
      <li>Jarak Stop Loss: ditentukan berdasarkan analisis.</li>
      <li>Ukuran lot: dihitung berdasarkan spesifikasi kontrak dan nilai pergerakan harga.</li>
    </ul>

    <p>Jika jarak Stop Loss semakin jauh, ukuran lot biasanya perlu diperkecil agar risiko uang tetap berada dalam batas yang direncanakan.</p>

    <p>Jika jarak Stop Loss semakin dekat, ukuran lot secara perhitungan bisa lebih besar. Namun, Stop Loss yang terlalu dekat dapat lebih mudah tersentuh oleh pergerakan harga normal.</p>

    <p>Jangan mengubah jarak Stop Loss hanya agar bisa menggunakan lot yang lebih besar. Tentukan Stop Loss berdasarkan alasan analisis, kemudian hitung lot yang sesuai.</p>

    <h3>C. Cara Menghitung Risiko dengan Benar</h3>

    <p>Untuk menghitung risiko XAUUSD, kamu harus mengetahui beberapa hal:</p>

    <ul>
      <li>Saldo atau Equity akun.</li>
      <li>Persentase atau jumlah uang yang direncanakan untuk risiko.</li>
      <li>Harga entry dan Stop Loss.</li>
      <li>Contract Size simbol XAUUSD.</li>
      <li>Tick Size dan Tick Value.</li>
      <li>Ukuran volume atau lot.</li>
      <li>Mata uang akun dan biaya transaksi.</li>
    </ul>

    <p>Rumus dasar untuk menentukan jumlah uang yang direncanakan sebagai risiko:</p>

    <p><strong>Risiko Uang = Equity × Persentase Risiko</strong></p>

    <p>Setelah itu, ukuran lot dihitung menggunakan nilai pergerakan harga sesuai spesifikasi kontrak dan Stop Loss yang digunakan.</p>

    <p>Jangan menggunakan rumus sederhana yang menganggap semua akun XAUUSD memiliki nilai USD yang sama untuk setiap perubahan harga. Contract Size dan Tick Value dapat berbeda antara broker maupun jenis akun.</p>

    <p>Untuk memeriksa spesifikasi, buka MT5, pilih simbol XAUUSD, lalu cari menu Specification atau Spesifikasi Simbol.</p>

    <p>Perhatikan bahwa biaya Spread, Commission, Swap, konversi mata uang, dan Slippage dapat membuat hasil aktual berbeda dari perhitungan awal.</p>

    <h3>D. Aturan 1 Entry 1 Hari</h3>

    <p>Dalam metode latihan Choky Pinky, salah satu aturan yang digunakan adalah <strong>1 Entry 1 Hari</strong>.</p>

    <p>Artinya, untuk latihan awal, kamu membatasi diri hanya mengambil satu transaksi dalam satu hari.</p>

    <p>Tujuannya bukan karena satu entry pasti lebih menguntungkan daripada banyak entry. Tujuannya adalah melatih kesabaran, mengurangi kebiasaan overtrading, dan membiasakan diri memilih peluang dengan lebih selektif.</p>

    <p>Aturan satu entry per hari adalah aturan latihan pribadi Choky Pinky, bukan standar wajib bagi semua trader.</p>

    <p>Jika transaksi sudah selesai, jangan langsung mencari entry berikutnya hanya karena masih ingin mendapatkan profit atau ingin mengembalikan kerugian.</p>

    <h3>E. Memahami Kerugian Beruntun</h3>

    <p>Dalam trading, kerugian beruntun atau Losing Streak bisa terjadi walaupun kamu sudah mengikuti strategi.</p>

    <p>Contohnya, jika kamu memiliki lima transaksi yang semuanya mengalami kerugian, dampaknya akan berbeda tergantung persentase risiko setiap transaksi.</p>

    <p>Jika risiko dihitung dari saldo terbaru dan setiap transaksi mengalami kerugian sebesar 5%, maka setelah lima kerugian berturut-turut, saldo tersisa sekitar 77,4% dari saldo awal, sebelum biaya tambahan dan kemungkinan Slippage.</p>

    <p>Setelah sepuluh kerugian berturut-turut dengan perhitungan yang sama, saldo tersisa sekitar 59,9% dari saldo awal.</p>

    <p>Ini menunjukkan bahwa persentase risiko yang terlihat kecil sekalipun dapat memberikan dampak besar jika kerugian terjadi berulang kali.</p>

    <p>Risiko 5% per transaksi tergolong agresif bagi banyak trader ritel dan tidak tepat disebut sebagai batas aman universal.</p>

    <h2>4. PENJELASAN MENDALAM</h2>

    <h3>Bagian A: Jangan Menentukan Lot Hanya dari Modal</h3>

    <p>Salah satu kesalahan paling umum adalah menentukan lot hanya berdasarkan besar saldo akun.</p>

    <p>Contohnya, seseorang membuat aturan seperti berikut:</p>

    <ul>
      <li>Modal USD 100 menggunakan 0.01 lot.</li>
      <li>Modal USD 200 menggunakan 0.02 lot.</li>
      <li>Modal USD 300 menggunakan 0.03 lot.</li>
    </ul>

    <p>Aturan seperti ini belum tentu benar atau aman.</p>

    <p>Kenapa?</p>

    <p>Karena risiko transaksi tidak hanya ditentukan oleh saldo dan ukuran lot. Jarak Stop Loss, Contract Size, Tick Value, mata uang akun, serta biaya transaksi juga memengaruhi nilai kerugian.</p>

    <p>Lot 0.01 pada satu jenis akun belum tentu memiliki risiko yang sama dengan lot 0.01 pada jenis akun lain.</p>

    <p>Karena itu, jangan menganggap 0.01 lot otomatis aman untuk semua modal dan semua broker.</p>

    <h3>Bagian B: Memahami Perbedaan Jarak Harga dan Nilai Uang</h3>

    <p>Ini sangat penting khususnya untuk trading XAUUSD.</p>

    <p>Misalnya:</p>
    <ul>
      <li>Entry BUY: 2641.00</li>
      <li>Stop Loss: 2636.00</li>
    </ul>

    <p>Jarak harga antara Entry dan Stop Loss adalah 5.00.</p>

    <p>Namun, angka 5.00 tersebut bukan otomatis berarti kerugian USD 5.</p>

    <p>Nilai uang yang hilang bergantung pada ukuran posisi, Contract Size, Tick Value, mata uang akun, serta biaya transaksi.</p>

    <p>Karena itu, selalu periksa spesifikasi simbol XAUUSD pada akun yang benar-benar digunakan.</p>

    <h3>Bagian C: Compounding dan Pertumbuhan Modal</h3>

    <p>Compounding adalah proses ketika keuntungan yang diperoleh tetap berada dalam modal dan ikut menjadi bagian dari perhitungan transaksi berikutnya.</p>

    <p>Contohnya, modal awal USD 100 mendapatkan keuntungan bersih USD 10. Jika keuntungan tersebut tetap berada di akun, saldo menjadi USD 110.</p>

    <p>Namun, Compounding tidak menjamin modal akan terus bertambah.</p>

    <p>Jika transaksi berikutnya mengalami kerugian, modal juga bisa berkurang. Bahkan, penggunaan ukuran posisi yang semakin besar dapat mempercepat kerugian jika tidak dikendalikan.</p>

    <p>Karena itu, jangan menaikkan lot hanya karena saldo akun sedang bertambah. Hitung kembali risiko berdasarkan kondisi akun dan rencana transaksi.</p>

    <p>Keuntungan juga tidak harus selalu dibiarkan berada di akun broker. Keputusan untuk menyimpan atau menarik dana perlu mempertimbangkan kebutuhan pribadi, biaya, ketentuan broker, dan risiko pihak penyedia layanan.</p>

    <h3>Bagian D: Kapan Harus Berhenti Trading?</h3>

    <p>Selain menentukan risiko per transaksi, kamu juga perlu memiliki batas risiko harian atau kondisi yang membuatmu berhenti sementara.</p>

    <p>Contoh aturan pribadi yang dapat dipertimbangkan:</p>

    <ul>
      <li>Berhenti setelah satu transaksi selesai, sesuai latihan satu entry per hari.</li>
      <li>Berhenti jika kondisi emosi sudah tidak mendukung pengambilan keputusan yang objektif.</li>
      <li>Evaluasi jika terjadi kerugian beruntun.</li>
      <li>Hentikan aktivitas jika kondisi market tidak sesuai dengan strategi.</li>
      <li>Jangan membuka posisi baru hanya untuk mengejar kerugian sebelumnya.</li>
    </ul>

    <p>Dalam metode latihan Choky Pinky, dua kali Stop Loss berturut-turut dapat dijadikan pemicu untuk mengevaluasi strategi dan menurunkan risiko sementara.</p>

    <p>Namun, aturan tersebut merupakan pilihan pribadi. Setiap trader perlu menentukan batas berdasarkan rencana dan hasil pengujian masing-masing.</p>

    <p>Jika strategi mengalami kerugian, jangan langsung menyimpulkan bahwa strategi sudah tidak layak hanya dari satu atau dua transaksi. Evaluasi menggunakan data yang cukup dan periksa apakah semua aturan sudah dijalankan dengan benar.</p>

    <h2>5. CONTOH NYATA</h2>

    <p>Semua angka di bawah ini adalah <strong>SIMULASI UNTUK BELAJAR</strong>. Angka tersebut bukan rekomendasi ukuran lot atau target keuntungan.</p>

    <p><strong>Contoh 1 - Menentukan Batas Risiko:</strong></p>
    <p>Saldo akun: USD 100.</p>
    <p>Persentase risiko ilustratif: 1%.</p>
    <p>Perhitungan: USD 100 × 1% = USD 1.</p>
    <p>Artinya, rencana transaksi tersebut memiliki anggaran risiko sekitar USD 1 sebelum memperhitungkan biaya tambahan dan Slippage.</p>

    <p><strong>Contoh 2 - Jarak Stop Loss Berbeda:</strong></p>
    <p>Seorang trader memiliki anggaran risiko yang sama untuk dua rencana transaksi.</p>
    <p>Rencana pertama memiliki Stop Loss yang relatif dekat. Rencana kedua memiliki Stop Loss yang lebih jauh.</p>
    <p>Jika nilai pergerakan harga dan spesifikasi kontrak sama, ukuran lot pada rencana kedua perlu lebih kecil agar risiko uang tetap berada dalam batas yang sama.</p>

    <p><strong>Contoh 3 - Risiko 5%:</strong></p>
    <p>Saldo akun USD 100 dengan risiko 5% berarti risiko yang direncanakan sekitar USD 5 untuk satu transaksi.</p>
    <p>Jika terjadi lima kerugian berturut-turut dan risiko dihitung dari saldo terbaru, saldo tersisa sekitar USD 77,38 sebelum biaya tambahan dan Slippage.</p>
    <p>Contoh ini menunjukkan bahwa risiko 5% dapat memberikan dampak yang besar. Jangan menganggap angka tersebut sebagai batas aman.</p>

    <p><strong>Contoh 4 - Compounding:</strong></p>
    <p>Saldo awal USD 100 kemudian memperoleh keuntungan bersih simulasi USD 10. Saldo menjadi USD 110 jika keuntungan tetap berada di akun.</p>
    <p>Namun, saldo tersebut masih bisa berkurang jika transaksi berikutnya mengalami kerugian. Pertumbuhan modal tidak pernah dijamin.</p>

    <h2>6. PENERAPAN</h2>

    <p>Sekarang waktunya membuat rencana risiko sederhana sebelum melakukan transaksi di akun Demo.</p>

    <p><strong>1. Catat Saldo atau Equity.</strong></p>
    <p>Pastikan kamu mengetahui jumlah modal yang sedang digunakan.</p>

    <p><strong>2. Tentukan Batas Risiko.</strong></p>
    <p>Tentukan jumlah uang yang sanggup kamu tanggung jika transaksi mengalami kerugian. Gunakan angka latihan yang masuk akal dan pahami bahwa tidak ada persentase yang menjamin keamanan.</p>

    <p><strong>3. Tentukan Entry dan Stop Loss.</strong></p>
    <p>Jarak Stop Loss harus berdasarkan alasan analisis, bukan sekadar agar lot bisa diperbesar.</p>

    <p><strong>4. Periksa Spesifikasi XAUUSD.</strong></p>
    <p>Periksa Contract Size, Tick Size, Tick Value, Volume Minimum, Volume Step, serta biaya transaksi di MT5.</p>

    <p><strong>5. Hitung Ukuran Lot.</strong></p>
    <p>Gunakan data spesifikasi simbol dan jarak Stop Loss untuk memperkirakan ukuran posisi yang sesuai dengan anggaran risiko.</p>

    <p><strong>6. Buat Aturan Harian.</strong></p>
    <p>Untuk latihan, kamu dapat menerapkan aturan satu entry per hari. Setelah transaksi selesai, catat hasilnya dan jangan memaksakan entry tambahan.</p>

    <p><strong>7. Evaluasi Hasil.</strong></p>
    <p>Catat apakah kerugian yang terjadi masih sesuai dengan rencana. Jika hasilnya berbeda jauh, periksa kemungkinan Spread, Slippage, biaya, dan kesalahan perhitungan.</p>

    <h2>7. KESALAHAN UMUM</h2>

    <p><strong>1. Menggunakan Lot Berdasarkan Perasaan.</strong></p>
    <p>Jangan memperbesar lot hanya karena merasa yakin harga akan bergerak sesuai prediksi.</p>

    <p><strong>2. Menganggap Lot 0.01 Selalu Aman.</strong></p>
    <p>Ukuran lot yang sama bisa memiliki risiko uang berbeda pada spesifikasi akun yang berbeda.</p>

    <p><strong>3. Menentukan Lot Sebelum Menentukan Stop Loss.</strong></p>
    <p>Tentukan alasan dan lokasi Stop Loss terlebih dahulu, kemudian hitung ukuran lot yang sesuai dengan anggaran risiko.</p>

    <p><strong>4. Menganggap Jarak Harga Sama dengan Nilai Kerugian.</strong></p>
    <p>Perbedaan harga 5.00 pada XAUUSD tidak otomatis berarti kerugian USD 5. Perhitungannya bergantung pada spesifikasi kontrak dan volume posisi.</p>

    <p><strong>5. Menggunakan Risiko 5% dan Menyebutnya Aman.</strong></p>
    <p>Risiko 5% per transaksi tergolong agresif bagi banyak trader ritel. Jangan menjadikannya standar aman untuk semua orang.</p>

    <p><strong>6. Menaikkan Lot Setelah Mendapat Profit.</strong></p>
    <p>Saldo yang bertambah bukan alasan untuk langsung memperbesar posisi. Hitung ulang risiko berdasarkan rencana yang sudah diuji.</p>

    <p><strong>7. Melakukan Revenge Trading.</strong></p>
    <p>Jangan membuka transaksi baru hanya karena ingin mengembalikan uang yang hilang. Keputusan seperti ini dapat membuat risiko semakin besar.</p>

    <p><strong>8. Menganggap Stop Loss Menjamin Kerugian Tepat Sesuai Angka.</strong></p>
    <p>Stop Loss membantu membatasi risiko, tetapi harga eksekusi dapat berbeda karena Gap, volatilitas, dan Slippage.</p>

    <h2>8. TIPS CHOKY PINKY</h2>

    <p><strong>Prinsip 1: Modal Harus Dijaga Terlebih Dahulu.</strong></p>
    <p>Jangan hanya fokus pada berapa besar keuntungan yang bisa diperoleh. Pahami juga berapa besar kerugian yang mungkin terjadi.</p>

    <p><strong>Prinsip 2: Hitung Risiko Sebelum Entry.</strong></p>
    <p>Jangan membuka posisi sebelum mengetahui ukuran lot, jarak Stop Loss, dan perkiraan kerugian berdasarkan spesifikasi akun.</p>

    <p><strong>Prinsip 3: Jangan Memaksakan Trading Setiap Hari.</strong></p>
    <p>Aturan satu entry per hari adalah latihan disiplin. Jika tidak ada peluang yang sesuai dengan strategi, tidak entry juga merupakan keputusan yang baik.</p>

    <p><strong>Prinsip 4: Jangan Mengejar Kerugian.</strong></p>
    <p>Kerugian adalah bagian dari risiko trading. Jangan membalas kerugian dengan memperbesar lot atau mengambil transaksi tanpa analisis.</p>

    <p><strong>Prinsip 5: Gunakan Dana yang Siap Menanggung Risiko.</strong></p>
    <p>Jangan menggunakan uang kebutuhan hidup, dana darurat, atau uang pinjaman untuk trading. Kerugian dapat terjadi dan modal bisa berkurang secara signifikan.</p>

    <p><strong>Prinsip 6: Evaluasi Berdasarkan Data.</strong></p>
    <p>Jangan mengubah strategi hanya karena satu atau dua kali mengalami kerugian. Kumpulkan data yang cukup dan evaluasi berdasarkan aturan yang sudah ditetapkan.</p>

    <h2>9. RANGKUMAN</h2>

    <ul>
      <li>Manajemen Risiko adalah bagian penting dalam trading untuk mengendalikan eksposur dan potensi kerugian.</li>
      <li>Ukuran lot harus disesuaikan dengan jarak Stop Loss dan spesifikasi kontrak.</li>
      <li>Risiko uang dihitung berdasarkan Equity dan persentase risiko yang direncanakan.</li>
      <li>Lot 0.01 tidak otomatis aman untuk semua akun dan broker.</li>
      <li>Jarak harga XAUUSD tidak otomatis sama dengan jumlah kerugian dalam USD.</li>
      <li>Periksa Contract Size, Tick Size, Tick Value, dan biaya transaksi.</li>
      <li>Risiko 5% per transaksi tergolong agresif bagi banyak trader ritel.</li>
      <li>Compounding dapat memperbesar pertumbuhan ketika hasil bersih positif, tetapi juga dapat mempercepat kerugian.</li>
      <li>Aturan satu entry per hari merupakan latihan disiplin pribadi, bukan standar universal.</li>
      <li>Jangan mengejar kerugian dengan memperbesar lot atau mengambil transaksi tanpa rencana.</li>
      <li>Stop Loss tidak menjamin harga eksekusi selalu tepat pada level yang ditentukan.</li>
      <li>Gunakan hanya dana yang sanggup kamu tanggung risikonya, bukan uang kebutuhan hidup atau pinjaman.</li>
    </ul>

    <p><strong>Pesan Choky Pinky:</strong></p>
    <p>Trader tidak hanya dinilai dari seberapa besar profit yang bisa diperoleh, tetapi juga dari bagaimana ia mengelola risiko ketika market tidak sesuai harapan. Jangan terburu-buru membesarkan lot. Belajarlah menghitung, mengendalikan, dan menjaga modal terlebih dahulu.</p>

    <p><em>Catatan edukasi: Materi ini bersifat umum dan bukan rekomendasi investasi atau keuangan pribadi. Saya bukan penasihat keuangan. Trading XAUUSD memiliki risiko tinggi dan dapat menyebabkan kehilangan sebagian atau seluruh modal.</em></p>
  `
},

{
  title: "Berita Ekonomi, Jam Trading, dan Kapan Harus Tidak Trading",
  content: `
    <h2>1. PENGERTIAN</h2>

    <p>Harga emas atau XAUUSD tidak hanya bergerak karena pola Candle, Support, Resistance, dan Trend. Ada faktor lain yang dapat memengaruhi pergerakannya, yaitu berita ekonomi dan kondisi fundamental global.</p>

    <p>Berita ekonomi adalah informasi mengenai kondisi perekonomian suatu negara atau dunia yang dapat memengaruhi nilai mata uang, suku bunga, inflasi, dan harga berbagai aset, termasuk emas.</p>

    <p>Beberapa berita ekonomi yang sering diperhatikan trader XAUUSD antara lain:</p>

    <ul>
      <li>Non-Farm Payroll (NFP).</li>
      <li>Consumer Price Index (CPI).</li>
      <li>Personal Consumption Expenditures (PCE).</li>
      <li>Keputusan suku bunga Federal Reserve (The Fed).</li>
      <li>Gross Domestic Product (GDP).</li>
      <li>Retail Sales.</li>
      <li>Initial Jobless Claims.</li>
      <li>Pernyataan dan pidato pejabat The Fed.</li>
    </ul>

    <p>Berita tersebut dapat memengaruhi ekspektasi pasar terhadap kondisi ekonomi dan kebijakan moneter Amerika Serikat.</p>

    <p>Karena XAUUSD merupakan harga emas terhadap Dolar AS, perubahan ekspektasi suku bunga, kekuatan Dolar AS, inflasi, dan kondisi ekonomi dapat ikut memengaruhi pergerakan harga emas.</p>

    <p>Namun, hubungan antara berita dan harga emas tidak selalu sederhana. Berita yang terlihat positif bagi Dolar AS tidak otomatis membuat emas turun, begitu juga sebaliknya.</p>

    <p>Menurut Choky Pinky, seorang trader tidak harus memahami seluruh berita ekonomi secara mendalam sejak awal. Namun, trader perlu mengetahui kapan ada berita penting dan bagaimana cara mengelola risiko ketika market sedang tidak normal.</p>

    <h2>2. FUNGSI</h2>

    <p>Kenapa trader XAUUSD perlu memahami berita ekonomi dan jam trading?</p>

    <p><strong>1. Mengetahui Jadwal Berita Penting</strong></p>
    <p>Dengan mengetahui jadwal berita, kamu bisa mempersiapkan diri sebelum market mengalami perubahan volatilitas.</p>

    <p><strong>2. Memahami Penyebab Pergerakan Harga</strong></p>
    <p>Berita ekonomi dapat membantu menjelaskan mengapa harga bergerak lebih cepat atau berbeda dari kondisi biasanya.</p>

    <p><strong>3. Menghindari Risiko yang Tidak Dipahami</strong></p>
    <p>Ketika berita penting dirilis, Spread dapat melebar, harga bergerak cepat, dan Slippage dapat meningkat. Trader perlu memahami risiko tersebut sebelum memutuskan untuk bertransaksi.</p>

    <p><strong>4. Menentukan Waktu Pengamatan</strong></p>
    <p>Jam perdagangan dapat memengaruhi aktivitas dan likuiditas market. Dengan memahami sesi perdagangan, kamu bisa menyusun jadwal pengamatan yang lebih teratur.</p>

    <p><strong>5. Mengetahui Kapan Lebih Baik Menunggu</strong></p>
    <p>Tidak semua kondisi market cocok untuk setiap strategi. Jika kondisi terlalu cepat, Spread tidak wajar, atau alasan entry tidak lagi jelas, menunggu dapat menjadi pilihan yang lebih bijak.</p>

    <h2>3. CARA KERJA</h2>

    <h3>A. Hubungan Berita Ekonomi dengan XAUUSD</h3>

    <p>Harga emas dipengaruhi oleh banyak faktor. Beberapa faktor penting yang sering diperhatikan pasar adalah:</p>

    <p><strong>1. Suku Bunga Amerika Serikat</strong></p>
    <p>Emas tidak memberikan bunga seperti instrumen berbunga. Ketika suku bunga atau ekspektasi suku bunga meningkat, daya tarik relatif emas dapat berubah karena investor mempertimbangkan peluang imbal hasil dari aset lain.</p>

    <p>Namun, hubungan ini tidak selalu langsung. Pasar juga memperhatikan alasan perubahan suku bunga dan bagaimana kebijakan tersebut memengaruhi kondisi ekonomi.</p>

    <p><strong>2. Kekuatan Dolar AS</strong></p>
    <p>Emas secara umum diperdagangkan dalam denominasi Dolar AS di pasar internasional. Karena itu, perubahan nilai Dolar AS dapat memengaruhi harga emas.</p>

    <p>Sering kali Dolar AS yang menguat memberikan tekanan pada emas, tetapi hubungan tersebut tidak selalu terjadi. Faktor lain seperti permintaan aset aman, inflasi, dan kondisi geopolitik juga dapat memengaruhi harga.</p>

    <p><strong>3. Inflasi</strong></p>
    <p>Inflasi menggambarkan kenaikan harga barang dan jasa secara umum. Emas sering diperhatikan sebagai salah satu aset yang dapat digunakan untuk diversifikasi atau perlindungan nilai dalam kondisi tertentu.</p>

    <p>Namun, inflasi yang tinggi tidak otomatis membuat harga emas naik. Reaksi pasar juga bergantung pada ekspektasi suku bunga dan faktor lainnya.</p>

    <p><strong>4. Kondisi Ekonomi dan Ketidakpastian Global</strong></p>
    <p>Ketika terjadi ketidakpastian ekonomi, konflik geopolitik, atau kekhawatiran terhadap stabilitas keuangan, sebagian pelaku pasar dapat meningkatkan minat terhadap emas sebagai aset yang dianggap memiliki karakteristik safe haven.</p>

    <p>Namun, permintaan tersebut tidak menjamin harga emas selalu naik dalam setiap kondisi krisis.</p>

    <h3>B. Mengenal Economic Calendar</h3>

    <p>Economic Calendar adalah kalender yang menampilkan jadwal rilis berita ekonomi dan indikator penting dari berbagai negara.</p>

    <p>Informasi yang biasanya tersedia meliputi:</p>

    <ul>
      <li>Nama berita atau indikator ekonomi.</li>
      <li>Negara atau wilayah yang menerbitkan data.</li>
      <li>Jadwal tanggal dan waktu rilis.</li>
      <li>Previous atau data sebelumnya.</li>
      <li>Forecast atau perkiraan pasar.</li>
      <li>Actual atau hasil yang benar-benar dirilis.</li>
      <li>Tingkat dampak atau kategori kepentingan berita.</li>
    </ul>

    <p>Untuk trader XAUUSD, berita Amerika Serikat sering menjadi perhatian karena berkaitan dengan Dolar AS dan kebijakan moneter The Fed.</p>

    <p>Namun, jangan hanya melihat warna atau kategori berita. Pahami nama indikator, waktu rilis, dan kemungkinan perubahan volatilitas.</p>

    <h3>C. Memahami Previous, Forecast, dan Actual</h3>

    <p>Ketiga istilah ini sering muncul dalam Economic Calendar.</p>

    <p><strong>Previous:</strong> Data yang dirilis pada periode sebelumnya.</p>
    <p><strong>Forecast:</strong> Perkiraan atau ekspektasi pasar terhadap data yang akan dirilis.</p>
    <p><strong>Actual:</strong> Hasil data yang benar-benar diumumkan.</p>

    <p>Perbedaan antara Actual dan Forecast dapat memengaruhi reaksi pasar. Namun, harga tidak selalu bergerak sesuai dugaan sederhana berdasarkan selisih kedua angka tersebut.</p>

    <p>Pasar juga dapat mempertimbangkan revisi data sebelumnya, rincian laporan, ekspektasi yang sudah terbentuk, serta kondisi ekonomi yang lebih luas.</p>

    <h3>D. Mengenal Sesi Perdagangan Dunia</h3>

    <p>Perdagangan global berlangsung mengikuti jam kerja berbagai pusat keuangan dunia.</p>

    <p>Secara umum, sesi yang sering diperhatikan trader adalah:</p>

    <ul>
      <li><strong>Sesi Asia:</strong> Aktivitas perdagangan dari kawasan Asia, termasuk Tokyo.</li>
      <li><strong>Sesi London:</strong> Aktivitas perdagangan pusat keuangan Eropa.</li>
      <li><strong>Sesi New York:</strong> Aktivitas perdagangan pusat keuangan Amerika Serikat.</li>
    </ul>

    <p>Periode ketika sesi London dan New York sama-sama aktif sering disebut London-New York Overlap.</p>

    <p>Periode tersebut sering memiliki aktivitas perdagangan yang tinggi, tetapi bukan berarti selalu menjadi waktu terbaik atau paling aman untuk trading.</p>

    <p>Sesi Asia juga tidak selalu sepi. Aktivitas dapat meningkat karena berita, kondisi pasar, dan pergerakan aset tertentu.</p>

    <p>Jam sesi dapat berubah mengikuti Daylight Saving Time (DST) di beberapa negara. Karena itu, jam yang digunakan pada musim tertentu belum tentu sama sepanjang tahun.</p>

    <p>Selain itu, jam perdagangan XAUUSD juga bergantung pada jadwal broker, waktu server, maintenance harian, hari libur, dan ketentuan kontrak yang berlaku.</p>

    <h2>4. PENJELASAN MENDALAM</h2>

    <h3>Bagian A: Cara Membaca Economic Calendar</h3>

    <p>Untuk pemula, kamu tidak perlu membaca semua berita yang ada. Mulailah dengan memperhatikan berita yang berpotensi memberikan dampak besar terhadap Dolar AS dan emas.</p>

    <p>Ikuti langkah berikut:</p>

    <ol>
      <li>Buka Economic Calendar dari penyedia informasi yang tepercaya.</li>
      <li>Pilih tanggal yang ingin diperiksa.</li>
      <li>Perhatikan berita yang berasal dari Amerika Serikat.</li>
      <li>Kenali berita yang berhubungan dengan inflasi, tenaga kerja, pertumbuhan ekonomi, dan suku bunga.</li>
      <li>Periksa waktu rilis dan sesuaikan dengan zona waktu WIB.</li>
      <li>Perhatikan Forecast, Previous, dan Actual ketika data sudah dirilis.</li>
      <li>Amati reaksi harga XAUUSD, tetapi jangan langsung mengambil posisi hanya berdasarkan satu angka.</li>
    </ol>

    <p>Selalu pastikan zona waktu Economic Calendar sudah sesuai. Jangan menganggap waktu yang ditampilkan otomatis menggunakan WIB.</p>

    <h3>Bagian B: Kenapa Market Bisa Bergerak Sangat Cepat Saat Berita?</h3>

    <p>Ketika berita penting dirilis, pelaku pasar dapat memperbarui ekspektasi mereka terhadap kondisi ekonomi dan kebijakan moneter.</p>

    <p>Perubahan ekspektasi tersebut dapat memicu aktivitas transaksi yang lebih tinggi.</p>

    <p>Akibatnya:</p>

    <ul>
      <li>Harga dapat bergerak cepat ke atas atau ke bawah.</li>
      <li>Spread dapat melebar.</li>
      <li>Slippage dapat meningkat.</li>
      <li>Pending Order dapat terpicu dalam kondisi harga yang berubah cepat.</li>
      <li>Stop Loss dapat dieksekusi pada harga yang berbeda dari level yang ditentukan.</li>
    </ul>

    <p>Inilah alasan mengapa trader perlu memperhatikan berita, terutama jika strategi yang digunakan sensitif terhadap perubahan volatilitas.</p>

    <h3>Bagian C: Kapan Sebaiknya Tidak Trading?</h3>

    <p>Tidak ada satu aturan waktu yang berlaku untuk semua trader. Namun, ada beberapa kondisi yang layak dipertimbangkan untuk tidak membuka posisi.</p>

    <p><strong>1. Ketika Berita Penting Akan Dirilis</strong></p>
    <p>Jika strategi belum diuji untuk menghadapi volatilitas berita, kamu dapat memilih menunggu sampai kondisi lebih stabil.</p>

    <p>Jarak waktu untuk menghindari berita tidak harus selalu sama. Tentukan berdasarkan jenis berita, karakteristik strategi, Spread, volatilitas, dan hasil pengujian.</p>

    <p><strong>2. Ketika Spread Tidak Normal</strong></p>
    <p>Jika Spread melebar jauh dari kondisi biasanya, biaya transaksi dapat meningkat dan memengaruhi perhitungan risiko.</p>

    <p><strong>3. Ketika Market Terlalu Cepat untuk Dikelola</strong></p>
    <p>Jika harga bergerak sangat cepat dan kamu tidak mampu menjalankan aturan entry serta pengelolaan risiko dengan baik, tidak perlu memaksakan transaksi.</p>

    <p><strong>4. Ketika Tidak Ada Setup yang Jelas</strong></p>
    <p>Jika trend, area, dan konfirmasi tidak sesuai dengan aturan strategi, lebih baik menunggu daripada mengambil posisi hanya karena ingin trading.</p>

    <p><strong>5. Ketika Kondisi Emosi Tidak Stabil</strong></p>
    <p>Jika sedang marah, takut, terlalu bersemangat, atau ingin membalas kerugian, sebaiknya berhenti sejenak dan jangan memaksakan keputusan.</p>

    <p><strong>6. Ketika Tidak Bisa Mengelola Posisi</strong></p>
    <p>Jika kamu tidak memiliki kesempatan untuk memantau atau mengelola risiko sesuai rencana, pertimbangkan untuk tidak membuka posisi baru.</p>

    <h3>Bagian D: Jam Trading dalam Metode Choky Pinky</h3>

    <p>Dalam metode latihan Choky Pinky, salah satu waktu pengamatan yang digunakan adalah sekitar pukul 14.00 sampai 17.00 WIB.</p>

    <p>Waktu tersebut merupakan pilihan jadwal pribadi untuk membantu membangun rutinitas dan membatasi waktu di depan chart.</p>

    <p>Jam tersebut bukan jaminan bahwa market selalu aktif, selalu memberikan peluang, atau selalu lebih menguntungkan.</p>

    <p>Perhatikan juga perubahan DST, jadwal berita, jam perdagangan broker, serta kondisi market pada hari tersebut.</p>

    <p>Jika pada waktu tersebut tidak ada peluang yang sesuai dengan strategi, tidak perlu memaksakan entry.</p>

    <h2>5. CONTOH NYATA</h2>

    <p>Contoh berikut merupakan <strong>SIMULASI UNTUK BELAJAR</strong>, bukan prediksi pergerakan XAUUSD.</p>

    <p><strong>Contoh 1 - Menjelang Berita CPI:</strong></p>

    <p>Harga XAUUSD sedang bergerak dalam rentang yang relatif sempit. Economic Calendar menunjukkan bahwa data CPI Amerika Serikat akan dirilis.</p>

    <p>Seorang trader yang belum memiliki strategi khusus untuk menghadapi berita memilih menunggu sampai data dirilis dan kondisi harga serta Spread kembali sesuai dengan batas yang telah ditentukan.</p>

    <p>Keputusan tersebut bukan berarti semua trader wajib menghindari CPI. Itu adalah pilihan pengelolaan risiko sesuai strategi yang digunakan.</p>

    <p><strong>Contoh 2 - Spread Melebar:</strong></p>

    <p>Dalam kondisi normal, Spread XAUUSD pada akun yang digunakan relatif kecil. Namun, menjelang berita penting, Spread meningkat jauh dari kebiasaan.</p>

    <p>Trader memutuskan tidak membuka posisi karena biaya transaksi sudah tidak sesuai dengan perhitungan dan aturan strateginya.</p>

    <p><strong>Contoh 3 - Tidak Ada Setup:</strong></p>

    <p>Waktu pengamatan sudah tiba, tetapi harga masih berada di tengah rentang dan belum menunjukkan struktur yang jelas.</p>

    <p>Trader memilih tidak entry dan mencatat bahwa pada hari tersebut belum ada peluang yang sesuai dengan strateginya.</p>

    <p><strong>Contoh 4 - Berita Tidak Sesuai Dugaan Sederhana:</strong></p>

    <p>Data ekonomi Amerika Serikat dirilis lebih tinggi daripada perkiraan. Sebagian orang mungkin langsung menduga Dolar AS akan menguat dan emas akan turun.</p>

    <p>Namun, harga XAUUSD justru bergerak naik setelah berita dirilis.</p>

    <p>Hal ini bisa terjadi karena pasar mempertimbangkan berbagai faktor lain, termasuk ekspektasi yang sudah terbentuk, rincian data, dan reaksi aset lainnya.</p>

    <p>Karena itu, jangan menganggap satu angka berita selalu menentukan arah harga.</p>

    <h2>6. PENERAPAN</h2>

    <p>Sekarang waktunya membiasakan diri memeriksa berita dan kondisi market sebelum trading.</p>

    <p><strong>1. Periksa Economic Calendar.</strong></p>
    <p>Lihat jadwal berita untuk hari ini dan identifikasi berita penting dari Amerika Serikat.</p>

    <p><strong>2. Catat Waktu Berita.</strong></p>
    <p>Pastikan waktu yang ditampilkan sudah sesuai dengan WIB. Perhatikan kemungkinan perbedaan zona waktu dan DST.</p>

    <p><strong>3. Periksa Kondisi XAUUSD.</strong></p>
    <p>Amati trend, Support, Resistance, dan volatilitas harga.</p>

    <p><strong>4. Periksa Spread.</strong></p>
    <p>Bandingkan Spread saat ini dengan kondisi normal pada akun yang kamu gunakan.</p>

    <p><strong>5. Tentukan Apakah Kondisi Sesuai Strategi.</strong></p>
    <p>Jika berita, volatilitas, dan kondisi harga masih berada dalam batas yang sudah diuji, jalankan rencana sesuai aturan. Jika tidak, tunggu.</p>

    <p><strong>6. Catat Hasil Pengamatan.</strong></p>
    <ul>
      <li>Berita penting apa yang akan dirilis?</li>
      <li>Jam berapa berita tersebut dirilis dalam WIB?</li>
      <li>Bagaimana kondisi XAUUSD sebelum berita?</li>
      <li>Apakah Spread berubah?</li>
      <li>Apakah kondisi market sesuai dengan strategi?</li>
      <li>Apakah kamu memilih trading atau menunggu? Apa alasannya?</li>
    </ul>

    <p>Lakukan latihan ini selama beberapa hari agar kamu terbiasa memeriksa kondisi market sebelum mengambil keputusan.</p>

    <h2>7. KESALAHAN UMUM</h2>

    <p><strong>1. Menganggap Berita Positif untuk Dolar Selalu Membuat Emas Turun.</strong></p>
    <p>Hubungan berita dengan harga emas tidak selalu langsung. Pasar mempertimbangkan banyak faktor dan ekspektasi yang sudah terbentuk.</p>

    <p><strong>2. Menganggap Berita Negatif Selalu Membuat Emas Naik.</strong></p>
    <p>Harga emas juga dipengaruhi suku bunga, Dolar AS, permintaan aset aman, dan kondisi pasar lainnya.</p>

    <p><strong>3. Mengabaikan Jadwal Berita.</strong></p>
    <p>Berita penting dapat meningkatkan volatilitas dan risiko eksekusi. Biasakan memeriksa Economic Calendar sebelum trading.</p>

    <p><strong>4. Salah Membaca Zona Waktu.</strong></p>
    <p>Jadwal pada Economic Calendar bisa menggunakan zona waktu berbeda. Selalu periksa pengaturan waktu sebelum menyusun jadwal trading.</p>

    <p><strong>5. Menganggap Jam Tertentu Selalu Paling Bagus.</strong></p>
    <p>Aktivitas market dapat berubah karena DST, berita, hari libur, dan kondisi perdagangan. Tidak ada jam yang menjamin peluang terbaik.</p>

    <p><strong>6. Menghindari Seluruh Hari Hanya karena Ada Berita.</strong></p>
    <p>Tidak semua berita mengharuskan trader menghindari seluruh sesi. Pertimbangkan dampak berita dan aturan strategi yang sudah diuji.</p>

    <p><strong>7. Entry Saat Spread Tidak Normal.</strong></p>
    <p>Spread yang melebar dapat meningkatkan biaya transaksi. Jangan mengabaikannya hanya karena ingin segera masuk market.</p>

    <p><strong>8. Memaksakan Entry karena Sudah Menentukan Jam Trading.</strong></p>
    <p>Jadwal trading dibuat untuk membantu disiplin, bukan kewajiban untuk membuka posisi setiap kali jam tersebut tiba.</p>

    <h2>8. TIPS CHOKY PINKY</h2>

    <p><strong>Prinsip 1: Periksa Berita Sebelum Membuka Chart Terlalu Lama.</strong></p>
    <p>Biasakan mengetahui jadwal berita penting terlebih dahulu agar kamu tidak terkejut ketika market bergerak cepat.</p>

    <p><strong>Prinsip 2: Jangan Menebak Arah Hanya dari Berita.</strong></p>
    <p>Berita membantu memahami konteks fundamental, tetapi keputusan trading tetap harus mengikuti aturan strategi dan pengelolaan risiko.</p>

    <p><strong>Prinsip 3: Hindari Kondisi yang Belum Kamu Pahami.</strong></p>
    <p>Jika strategi belum diuji pada saat berita berdampak tinggi, menunggu adalah pilihan yang dapat dipertimbangkan.</p>

    <p><strong>Prinsip 4: Gunakan Jam Trading sebagai Rutinitas.</strong></p>
    <p>Jadwal 14.00 sampai 17.00 WIB merupakan contoh waktu pengamatan pribadi Choky Pinky. Sesuaikan dengan aktivitas dan hasil pengujian strategimu sendiri.</p>

    <p><strong>Prinsip 5: Tidak Trading Juga Merupakan Keputusan.</strong></p>
    <p>Jika market tidak sesuai dengan strategi, jangan memaksakan transaksi hanya karena ingin mendapatkan hasil setiap hari.</p>

    <h2>9. RANGKUMAN</h2>

    <ul>
      <li>Berita ekonomi dapat memengaruhi ekspektasi pasar terhadap Dolar AS, suku bunga, dan harga emas.</li>
      <li>Berita penting yang sering diperhatikan trader XAUUSD antara lain NFP, CPI, PCE, keputusan The Fed, GDP, Retail Sales, dan Jobless Claims.</li>
      <li>Previous adalah data sebelumnya, Forecast adalah perkiraan, dan Actual adalah hasil yang dirilis.</li>
      <li>Reaksi harga tidak selalu sesuai dengan dugaan sederhana berdasarkan satu angka berita.</li>
      <li>Berita penting dapat meningkatkan volatilitas, Spread, dan risiko Slippage.</li>
      <li>Economic Calendar membantu mengetahui jadwal rilis berita.</li>
      <li>Jam sesi perdagangan dapat berubah karena DST dan ketentuan broker.</li>
      <li>London-New York Overlap sering aktif, tetapi tidak otomatis menjadi waktu terbaik.</li>
      <li>Jam 14.00 sampai 17.00 WIB adalah jadwal pengamatan pribadi Choky Pinky, bukan aturan universal.</li>
      <li>Tidak semua berita mengharuskan trader menghindari seluruh hari.</li>
      <li>Jika Spread tidak normal, kondisi market tidak jelas, atau strategi tidak sesuai, menunggu adalah keputusan yang baik.</li>
    </ul>

    <p><strong>Pesan Choky Pinky:</strong></p>
    <p>Jangan hanya melihat chart dan melupakan kondisi di luar chart. Trader perlu memahami kapan market sedang dipengaruhi berita dan kapan risiko menjadi lebih besar. Tidak perlu memaksakan diri trading setiap hari. Kesempatan selalu bisa datang lagi, tetapi modal yang hilang tidak selalu mudah dikembalikan.</p>
  `
},
    {
  title: "Cara Buat Jurnal Trading, Evaluasi Harian, dan Cara Naik ke Level 3",
  content: `
    <h2>1. PENGERTIAN</h2>

    <p>Jurnal Trading adalah catatan yang dibuat untuk merekam seluruh aktivitas dan keputusan trading, mulai dari alasan entry, kondisi market, pengaturan risiko, hasil transaksi, hingga evaluasi setelah trading selesai.</p>

    <p>Jurnal bukan hanya tempat mencatat profit dan loss. Jurnal membantu kita mengetahui apakah keputusan yang diambil sudah sesuai dengan Trading Plan atau justru menyimpang karena emosi.</p>

    <p>Seorang trader tidak cukup hanya mengingat transaksi yang pernah dilakukan. Ingatan manusia dapat berubah dan sering kali hanya mengingat hasil yang paling menonjol.</p>

    <p>Dengan jurnal, setiap transaksi dapat diperiksa kembali berdasarkan catatan yang lebih objektif.</p>

    <p>Menurut Choky Pinky, salah satu kebiasaan penting dalam proses belajar trading adalah membiasakan diri mencatat dan mengevaluasi keputusan, bukan hanya melihat hasil akhirnya.</p>

    <h2>2. FUNGSI</h2>

    <p>Kenapa Jurnal Trading penting?</p>

    <p><strong>1. Mengetahui Kualitas Keputusan</strong></p>
    <p>Kamu bisa memeriksa apakah entry dilakukan sesuai strategi atau hanya karena takut ketinggalan pergerakan harga.</p>

    <p><strong>2. Mengukur Hasil Strategi</strong></p>
    <p>Catatan transaksi membantu mengetahui hasil strategi dalam sejumlah sampel, termasuk keuntungan, kerugian, biaya, dan Drawdown.</p>

    <p><strong>3. Menemukan Kesalahan Berulang</strong></p>
    <p>Contohnya terlalu cepat entry, memindahkan Stop Loss tanpa alasan, atau membuka posisi ketika tidak ada setup yang sesuai.</p>

    <p><strong>4. Melatih Disiplin</strong></p>
    <p>Dengan mencatat setiap transaksi, kamu belajar bertanggung jawab terhadap keputusan yang dibuat sendiri.</p>

    <p><strong>5. Menentukan Hal yang Perlu Diperbaiki</strong></p>
    <p>Evaluasi membantu menentukan apakah masalah berasal dari pelaksanaan aturan, strategi, pengelolaan risiko, atau kondisi market yang belum dipahami.</p>

    <h2>3. CARA KERJA</h2>

    <h3>A. Apa Saja yang Harus Dicatat?</h3>

    <p>Jurnal Trading tidak harus rumit. Untuk pemula, beberapa informasi berikut sudah cukup sebagai dasar.</p>

    <ul>
      <li><strong>Tanggal:</strong> Hari dan tanggal transaksi.</li>
      <li><strong>Waktu:</strong> Jam ketika posisi dibuka.</li>
      <li><strong>Posisi:</strong> BUY atau SELL.</li>
      <li><strong>Alasan Entry:</strong> Setup atau kondisi yang menjadi dasar keputusan.</li>
      <li><strong>Harga Entry:</strong> Harga saat posisi dibuka.</li>
      <li><strong>Stop Loss:</strong> Level pembatas risiko yang direncanakan.</li>
      <li><strong>Take Profit:</strong> Target harga jika digunakan dalam strategi.</li>
      <li><strong>Lot:</strong> Volume transaksi.</li>
      <li><strong>Risiko:</strong> Perkiraan nilai uang atau persentase modal yang berisiko.</li>
      <li><strong>Hasil:</strong> Profit atau Loss setelah transaksi ditutup.</li>
      <li><strong>Biaya:</strong> Spread, komisi, swap, dan biaya lain yang relevan.</li>
      <li><strong>Evaluasi:</strong> Apakah keputusan sudah sesuai dengan Trading Plan?</li>
    </ul>

    <h3>B. Catat Kondisi Market</h3>

    <p>Selain data transaksi, catat juga kondisi market ketika entry dilakukan.</p>

    <ul>
      <li>Trend pada timeframe yang digunakan.</li>
      <li>Posisi harga terhadap Support dan Resistance.</li>
      <li>Struktur market.</li>
      <li>Konfirmasi Candle.</li>
      <li>Apakah ada berita ekonomi penting?</li>
      <li>Apakah Spread dalam kondisi normal?</li>
      <li>Apakah entry sesuai dengan aturan strategi?</li>
    </ul>

    <p>Jika memungkinkan, simpan screenshot chart sebelum entry dan setelah posisi ditutup. Screenshot membantu membandingkan rencana awal dengan keputusan yang benar-benar dilakukan.</p>

    <h3>C. Evaluasi Hasil Transaksi</h3>

    <p>Setelah transaksi selesai, jangan hanya bertanya apakah hasilnya profit atau loss.</p>

    <p>Ajukan beberapa pertanyaan berikut:</p>

    <ol>
      <li>Apakah saya entry sesuai dengan Trading Plan?</li>
      <li>Apakah posisi dibuka berdasarkan alasan yang jelas?</li>
      <li>Apakah risiko sudah dihitung sebelum entry?</li>
      <li>Apakah saya mematuhi aturan Stop Loss dan pengelolaan posisi?</li>
      <li>Apakah ada keputusan yang dipengaruhi emosi?</li>
      <li>Apa yang perlu dipertahankan atau diperbaiki?</li>
    </ol>

    <p>Perlu diingat, transaksi yang berakhir loss belum tentu merupakan transaksi yang buruk jika seluruh proses sudah sesuai dengan sistem. Sebaliknya, transaksi yang profit belum tentu merupakan transaksi yang baik jika dilakukan dengan melanggar aturan.</p>

    <h2>4. PENJELASAN MENDALAM</h2>

    <h3>Bagian A: Evaluasi Harian</h3>

    <p>Evaluasi harian dilakukan setelah aktivitas trading selesai atau ketika kamu memutuskan tidak lagi membuka posisi pada hari tersebut.</p>

    <p>Hal yang perlu diperiksa:</p>

    <ul>
      <li>Berapa transaksi yang dilakukan?</li>
      <li>Apakah semua entry sesuai strategi?</li>
      <li>Apakah ada kesalahan dalam pengelolaan risiko?</li>
      <li>Bagaimana kondisi emosi selama trading?</li>
      <li>Apakah ada berita atau perubahan kondisi market yang memengaruhi keputusan?</li>
      <li>Apakah ada hal yang perlu dicatat untuk evaluasi berikutnya?</li>
    </ul>

    <p>Jika hari itu tidak ada transaksi, tetap boleh mencatat kondisi market dan alasan tidak entry. Tidak trading juga merupakan bagian dari proses pengambilan keputusan.</p>

    <h3>Bagian B: Evaluasi Mingguan</h3>

    <p>Evaluasi mingguan membantu melihat aktivitas trading dalam periode yang lebih luas.</p>

    <p>Jangan hanya menghitung berapa kali profit dan berapa kali loss. Perhatikan juga:</p>

    <ul>
      <li>Jumlah transaksi yang benar-benar selesai.</li>
      <li>Hasil bersih setelah biaya transaksi.</li>
      <li>Rata-rata keuntungan dan kerugian.</li>
      <li>Persentase kemenangan atau Win Rate.</li>
      <li>Expectancy atau rata-rata hasil yang diharapkan per transaksi berdasarkan data.</li>
      <li>Drawdown atau penurunan nilai akun dari titik tertinggi.</li>
      <li>Tingkat kepatuhan terhadap Trading Plan.</li>
      <li>Kondisi market dan jenis setup yang paling sering digunakan.</li>
    </ul>

    <p>Win Rate tinggi tidak otomatis berarti strategi bagus. Strategi dengan banyak kemenangan tetap dapat merugi jika rata-rata kerugiannya jauh lebih besar daripada rata-rata keuntungannya.</p>

    <p>Sebaliknya, Win Rate yang lebih rendah belum tentu berarti strategi buruk jika rata-rata keuntungan cukup untuk menutup kerugian dan biaya transaksi.</p>

    <h3>Bagian C: Evaluasi Bulanan</h3>

    <p>Evaluasi bulanan digunakan untuk melihat perkembangan strategi dan kebiasaan trading dalam periode yang lebih panjang.</p>

    <p>Beberapa hal yang perlu diperiksa:</p>

    <ul>
      <li>Apakah strategi masih dijalankan sesuai aturan?</li>
      <li>Bagaimana hasil bersih setelah Spread, komisi, swap, dan biaya lain?</li>
      <li>Berapa besar Drawdown yang terjadi?</li>
      <li>Apakah ada pola kesalahan yang terus berulang?</li>
      <li>Apakah hasil berbeda antara sesi atau kondisi market tertentu?</li>
      <li>Apakah jumlah sampel sudah cukup untuk menarik kesimpulan sementara?</li>
      <li>Apakah ada perubahan market yang perlu diuji lebih lanjut?</li>
    </ul>

    <p>Jangan langsung mengubah strategi hanya karena mengalami beberapa kerugian. Perubahan perlu didasarkan pada data yang cukup dan alasan yang jelas, bukan sekadar perasaan.</p>

    <h3>Bagian D: Memahami Win Rate dan Expectancy</h3>

    <p><strong>Win Rate</strong> adalah persentase transaksi yang menghasilkan keuntungan dari seluruh transaksi yang selesai.</p>

    <p>Contoh simulasi:</p>

    <ul>
      <li>Total transaksi selesai: 20.</li>
      <li>Transaksi profit: 12.</li>
      <li>Transaksi loss: 8.</li>
      <li>Win Rate: 60%.</li>
    </ul>

    <p>Perhitungan:</p>
    <p><strong>Win Rate = (Jumlah Transaksi Profit ÷ Total Transaksi Selesai) × 100%</strong></p>

    <p>Dalam contoh tersebut, Win Rate adalah 60%. Namun, angka ini belum cukup untuk menyimpulkan bahwa strategi menguntungkan.</p>

    <p>Misalnya, rata-rata profit hanya USD 2, sedangkan rata-rata loss USD 5. Walaupun Win Rate mencapai 60%, hasil keseluruhan masih dapat negatif sebelum biaya transaksi.</p>

    <p><strong>Expectancy</strong> membantu memperkirakan rata-rata hasil per transaksi berdasarkan tingkat kemenangan, rata-rata keuntungan, dan rata-rata kerugian.</p>

    <p>Rumus sederhana:</p>

    <p><strong>Expectancy = (Win Rate × Rata-rata Profit) − (Loss Rate × Rata-rata Loss)</strong></p>

    <p>Gunakan Win Rate dan Loss Rate dalam bentuk desimal. Perhitungan ini sebaiknya memakai hasil bersih setelah biaya yang relevan agar evaluasi lebih realistis.</p>

    <p>Expectancy positif dari sampel terbatas belum menjamin hasil masa depan. Semakin besar dan representatif sampel pengujian, semakin berguna data tersebut untuk menilai strategi.</p>

    <h2>5. CONTOH NYATA</h2>

    <p>Berikut contoh jurnal trading sederhana. Semua angka merupakan <strong>SIMULASI UNTUK BELAJAR</strong>, bukan hasil transaksi nyata atau jaminan profit.</p>

    <p><strong>Contoh Jurnal Harian:</strong></p>

    <table style="width:100%;border-collapse:collapse;font-size:13px;">
      <thead>
        <tr style="background:#f3dce9;color:#54243e;">
          <th style="padding:9px;border:1px solid #e6c6d7;">Waktu</th>
          <th style="padding:9px;border:1px solid #e6c6d7;">Posisi</th>
          <th style="padding:9px;border:1px solid #e6c6d7;">Alasan</th>
          <th style="padding:9px;border:1px solid #e6c6d7;">Hasil</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="padding:9px;border:1px solid #e6c6d7;">14.20</td>
          <td style="padding:9px;border:1px solid #e6c6d7;">BUY</td>
          <td style="padding:9px;border:1px solid #e6c6d7;">Retest Support</td>
          <td style="padding:9px;border:1px solid #e6c6d7;color:#16834a;">+USD 3</td>
        </tr>
        <tr>
          <td style="padding:9px;border:1px solid #e6c6d7;">15.10</td>
          <td style="padding:9px;border:1px solid #e6c6d7;">SELL</td>
          <td style="padding:9px;border:1px solid #e6c6d7;">Konfirmasi Resistance</td>
          <td style="padding:9px;border:1px solid #e6c6d7;color:#c03950;">-USD 2</td>
        </tr>
        <tr>
          <td style="padding:9px;border:1px solid #e6c6d7;">16.05</td>
          <td style="padding:9px;border:1px solid #e6c6d7;">BUY</td>
          <td style="padding:9px;border:1px solid #e6c6d7;">Breakout dan Retest</td>
          <td style="padding:9px;border:1px solid #e6c6d7;color:#16834a;">+USD 4</td>
        </tr>
        <tr>
          <td style="padding:9px;border:1px solid #e6c6d7;">16.40</td>
          <td style="padding:9px;border:1px solid #e6c6d7;">BUY</td>
          <td style="padding:9px;border:1px solid #e6c6d7;">Konfirmasi lanjutan</td>
          <td style="padding:9px;border:1px solid #e6c6d7;color:#16834a;">+USD 2</td>
        </tr>
      </tbody>
    </table>

    <p><strong>Hasil simulasi hari tersebut: +USD 7 sebelum biaya tambahan yang belum dimasukkan.</strong></p>

    <p>Jangan hanya mencatat angka akhir. Periksa juga apakah seluruh transaksi sesuai dengan aturan yang sudah ditetapkan.</p>

    <h3>Contoh Evaluasi Mingguan</h3>

    <ul>
      <li>Total transaksi selesai: 4.</li>
      <li>Profit: 3 transaksi.</li>
      <li>Loss: 1 transaksi.</li>
      <li>Win Rate: 75%.</li>
      <li>Hasil simulasi: +USD 7 sebelum biaya tambahan yang belum dimasukkan.</li>
    </ul>

    <p>Angka tersebut hanya contoh kecil. Empat transaksi belum cukup untuk membuktikan bahwa strategi memiliki keunggulan yang konsisten.</p>

    <h3>Contoh Evaluasi Bulanan</h3>

    <ul>
      <li>Total transaksi selesai: 16.</li>
      <li>Profit: 10 transaksi.</li>
      <li>Loss: 6 transaksi.</li>
      <li>Win Rate: 62,5%.</li>
      <li>Hasil simulasi: +USD 18 sebelum biaya tambahan yang belum dimasukkan.</li>
    </ul>

    <p>Hasil bulanan perlu diperiksa bersama rata-rata profit, rata-rata loss, biaya transaksi, Drawdown, dan kepatuhan terhadap sistem.</p>

    <h2>6. PENERAPAN</h2>

    <p>Mulai sekarang, biasakan membuat jurnal setiap kali melakukan transaksi.</p>

    <p><strong>Langkah 1: Catat Sebelum Entry.</strong></p>
    <p>Tuliskan alasan entry, kondisi market, harga, Stop Loss, Take Profit, lot, dan risiko yang direncanakan.</p>

    <p><strong>Langkah 2: Simpan Screenshot.</strong></p>
    <p>Ambil gambar chart sebelum entry agar kamu bisa memeriksa kembali kondisi market ketika keputusan dibuat.</p>

    <p><strong>Langkah 3: Catat Setelah Posisi Ditutup.</strong></p>
    <p>Masukkan hasil transaksi, biaya, serta alasan posisi ditutup.</p>

    <p><strong>Langkah 4: Evaluasi Proses.</strong></p>
    <p>Periksa apakah semua aturan sudah dijalankan. Jangan hanya fokus pada profit atau loss.</p>

    <p><strong>Langkah 5: Buat Rekap Mingguan.</strong></p>
    <p>Hitung hasil transaksi, Win Rate, rata-rata profit dan loss, biaya, serta kesalahan yang sering muncul.</p>

    <p><strong>Langkah 6: Buat Evaluasi Bulanan.</strong></p>
    <p>Periksa perkembangan strategi berdasarkan data yang tersedia. Jika sampel masih sedikit, lanjutkan pengamatan tanpa membuat kesimpulan berlebihan.</p>

    <h2>7. KESALAHAN UMUM</h2>

    <p><strong>1. Hanya Mencatat Profit dan Loss.</strong></p>
    <p>Jurnal perlu mencatat alasan entry, risiko, kondisi market, biaya, dan kepatuhan terhadap aturan.</p>

    <p><strong>2. Tidak Mencatat Transaksi yang Loss.</strong></p>
    <p>Semua transaksi perlu dicatat, termasuk transaksi yang berakhir rugi atau transaksi yang dilakukan di luar rencana.</p>

    <p><strong>3. Mengubah Strategi Setelah Beberapa Kali Loss.</strong></p>
    <p>Beberapa kerugian belum tentu membuktikan strategi tidak bekerja. Evaluasi berdasarkan sampel dan aturan yang telah ditentukan.</p>

    <p><strong>4. Menganggap Win Rate Tinggi Pasti Menguntungkan.</strong></p>
    <p>Win Rate harus dilihat bersama rata-rata keuntungan, rata-rata kerugian, biaya transaksi, dan Drawdown.</p>

    <p><strong>5. Tidak Memasukkan Biaya Transaksi.</strong></p>
    <p>Spread, komisi, swap, dan Slippage dapat mengubah hasil bersih. Masukkan biaya yang relevan dalam evaluasi.</p>

    <p><strong>6. Menarik Kesimpulan dari Sampel Terlalu Kecil.</strong></p>
    <p>Hasil beberapa transaksi atau satu minggu belum tentu mewakili kemampuan strategi dalam kondisi market yang berbeda.</p>

    <p><strong>7. Tidak Pernah Membaca Ulang Jurnal.</strong></p>
    <p>Mencatat saja tidak otomatis membuat kemampuan meningkat. Jurnal perlu dibaca, dianalisis, dan digunakan untuk memperbaiki proses.</p>

    <h2>8. TIPS CHOKY PINKY</h2>

    <p><strong>Prinsip 1: Catat Semua Transaksi dengan Jujur.</strong></p>
    <p>Jangan mengubah catatan hanya agar hasil terlihat bagus. Jurnal dibuat untuk membantu diri sendiri memahami kenyataan.</p>

    <p><strong>Prinsip 2: Nilai Proses, Bukan Hanya Hasil.</strong></p>
    <p>Profit tidak selalu berarti keputusan sudah benar. Loss juga tidak selalu berarti keputusan sudah salah.</p>

    <p><strong>Prinsip 3: Evaluasi Secara Berkala.</strong></p>
    <p>Gunakan evaluasi harian untuk memeriksa pelaksanaan aturan, evaluasi mingguan untuk melihat pola awal, dan evaluasi bulanan untuk menilai data yang lebih luas.</p>

    <p><strong>Prinsip 4: Jangan Terburu-buru Mengubah Sistem.</strong></p>
    <p>Jika ingin mengubah aturan, tuliskan alasan perubahan dan uji kembali. Jangan mengubah sistem hanya karena tidak menyukai hasil beberapa transaksi.</p>

    <p><strong>Prinsip 5: Terus Belajar dari Data.</strong></p>
    <p>Jurnal yang baik bukan yang paling panjang, tetapi yang berisi informasi penting dan benar-benar digunakan untuk evaluasi.</p>

    <h2>9. RANGKUMAN DAN PERSIAPAN MENUJU LEVEL 3</h2>

    <p>Jurnal Trading merupakan alat penting untuk memahami proses dan hasil trading.</p>

    <ul>
      <li>Catat alasan entry, risiko, lot, Stop Loss, dan Take Profit.</li>
      <li>Simpan screenshot sebelum dan sesudah transaksi jika memungkinkan.</li>
      <li>Evaluasi apakah keputusan sesuai Trading Plan.</li>
      <li>Periksa hasil bersih setelah biaya transaksi.</li>
      <li>Gunakan Win Rate, rata-rata profit/loss, Expectancy, dan Drawdown secara bersama-sama.</li>
      <li>Jangan menarik kesimpulan dari sampel yang terlalu kecil.</li>
      <li>Jangan mengubah strategi hanya karena beberapa kali mengalami loss.</li>
      <li>Gunakan catatan untuk memperbaiki proses dan menguji sistem.</li>
    </ul>

    <h3>Persiapan Sebelum Masuk Level 3</h3>

    <p>Sebelum melanjutkan ke Level 3, pastikan kamu sudah memahami dasar-dasar berikut:</p>

    <ul>
      <li>Memahami Support dan Resistance.</li>
      <li>Mampu mengenali trend dan kondisi sideways.</li>
      <li>Memahami Candle konfirmasi dan keterbatasannya.</li>
      <li>Memahami Pending Order.</li>
      <li>Mampu menghitung risiko berdasarkan spesifikasi kontrak yang digunakan.</li>
      <li>Memahami pengaruh berita ekonomi dan kondisi Spread.</li>
      <li>Mulai terbiasa membuat Jurnal Trading.</li>
      <li>Mampu mengevaluasi keputusan tanpa hanya berpatokan pada profit dan loss.</li>
    </ul>

    <p>Jika masih ada bagian yang belum dipahami, tidak perlu terburu-buru. Ulangi materi dan lakukan latihan menggunakan akun Demo atau simulasi.</p>

    <p>Level 3 akan membawa pembelajaran ke tahap berikutnya, yaitu memahami struktur market, breakout, retest, liquidity, dan pengembangan strategi trading.</p>

    <p>Perlu diingat, menyelesaikan materi bukan berarti sudah terbukti mampu menghasilkan profit. Kemampuan trading perlu dibangun melalui latihan, pengujian, evaluasi, dan pengelolaan risiko secara berkelanjutan.</p>

    <p><strong>Pesan Choky Pinky:</strong></p>
    <p>Jangan hanya mengingat berapa banyak uang yang kamu hasilkan atau hilangkan. Ingat juga alasan mengapa kamu mengambil keputusan tersebut. Trader yang mau mengevaluasi dirinya memiliki kesempatan untuk memahami kesalahan dan memperbaiki proses belajar.</p>

    <p><strong>Selamat! Kamu telah menyelesaikan seluruh materi Level 2.</strong></p>
  `
}
        ]
};


    

const ex = (q, a) => `<details><summary>${q}</summary><p>${a}</p></details>`;
const pendalaman = [
  `${chart("Support diuji, resistance ditembus lalu diretest", [3612,3600,3624,3601,3625,3643,3626,3648], { mark: [[8,"Support"],[24,"Support"],[47,"Retest"]] })}
<p><strong>Gambar zona, bukan satu garis.</strong> Ambil rentang dari ujung sumbu sampai body penutupan di titik pantulan.</p>
<ul><li>Zona lebih layak diperhatikan bila reaksinya cepat dan jauh.</li><li>Sentuhan berulang tidak otomatis menguatkan zona. Order di sana bisa makin terkuras.</li><li>Tembus sumbu saja berbeda dengan candle yang ditutup di luar zona.</li></ul>
${ex("Harga menembus resistance dengan sumbu, lalu ditutup di bawahnya. Sudah breakout?","Belum. Penutupan masih di bawah zona, jadi perlu konfirmasi lanjutan.")}`,
  `${chart("Uptrend: Higher High dan Higher Low", [3600,3624,3612,3638,3626,3652], { mark: [[11,"HH"],[22,"HL"],[33,"HH"],[44,"HL"]] })}
<ul><li>Tandai swing yang jelas dulu, baru tentukan arah.</li><li>Penutupan di bawah HL terakhir adalah peringatan bahwa struktur naik melemah, belum pasti berbalik.</li><li>Bila H4 naik tetapi H1 turun, H1 bisa jadi hanya koreksi.</li></ul>
${ex("High: 3620, 3635. Low: 3605, 3615. Trend apa?","Uptrend, karena high dan low sama-sama naik.")}`,
  `<table><tr><th>Pertanyaan sebelum entry</th><th>Lanjut bila</th></tr><tr><td>Lokasi candle</td><td>Di zona yang sudah ditandai</td></tr><tr><td>Candle</td><td>Sudah ditutup</td></tr><tr><td>Arah besar</td><td>Searah, atau risikonya dikecilkan</td></tr><tr><td>Ruang ke target</td><td>Minimal 1,5 kali jarak SL</td></tr></table>
${ex("Hammer muncul di tengah range, jauh dari zona. Layak entry?","Tidak menurut checklist ini, karena lokasinya tidak mendukung.")}`,
  `<p>Misal harga sekarang 3.620:</p><table><tr><th>Order</th><th>Contoh harga</th><th>Skenario</th></tr><tr><td>Buy Limit</td><td>3.605</td><td>Turun dulu, lalu diharapkan naik</td></tr><tr><td>Sell Limit</td><td>3.635</td><td>Naik dulu, lalu diharapkan turun</td></tr><tr><td>Buy Stop</td><td>3.635</td><td>Naik menembus, lalu lanjut</td></tr><tr><td>Sell Stop</td><td>3.605</td><td>Turun menembus, lalu lanjut</td></tr></table>
<div class="warning-note">Saat gap atau berita, harga eksekusi bisa berbeda dari harga yang dipasang.</div>
${ex("Harga 3.620, ingin SELL bila turun menembus 3.610. Order apa?","Sell Stop.")}`,
  `<p>Rumus dengan 1 pip = $0,10 dan 1 lot = 100 oz:</p><div class="example-box"><strong>Lot = risiko ($) ÷ (SL dalam pips × $10)</strong></div>
<table><tr><th>Modal</th><th>Risiko 1%</th><th>SL</th><th>Hasil hitung</th><th>Lot dipakai</th></tr><tr><td>$500</td><td>$5</td><td>50 pips</td><td>0,010</td><td>0,01</td></tr><tr><td>$1.000</td><td>$10</td><td>40 pips</td><td>0,025</td><td>0,02</td></tr><tr><td>$300</td><td>$3</td><td>50 pips</td><td>0,006</td><td>Lewati</td></tr></table>
<p>Lot selalu dibulatkan ke bawah. Bila hasilnya di bawah lot minimum, lewati transaksi.</p>
${ex("Modal $2.000, risiko 1%, SL 80 pips. Lot?","20 ÷ 800 = 0,025, dibulatkan menjadi 0,02.")}`,
  `<p>Rutinitas sebelum sesi:</p><ol><li>Buka kalender ekonomi dan catat berita USD berdampak tinggi dalam WIB.</li><li>Tentukan jeda tanpa entry, misalnya 30 menit sebelum dan sesudah rilis (aturan contoh, uji sendiri).</li><li>Periksa posisi terbuka dan pending order.</li><li>Cek spread. Spread 5 pips pada SL 30 pips sudah setara seperenam risiko.</li></ol>
${ex("NFP 10 menit lagi dan ada pending order. Apa yang dilakukan?","Ikuti aturan jeda: batalkan pending order, jangan menunggu untuk menebak arah.")}`,
  `<p>Contoh 20 transaksi: 9 profit rata-rata 1,8R dan 11 loss rata-rata 1R.</p><div class="example-box">Total = (9 × 1,8R) − (11 × 1R) = +5,2R. Expectancy = +0,26R per transaksi.</div>
<p>Win rate hanya 45% tetapi hasilnya positif. Sampel 20 transaksi masih terlalu kecil untuk menyimpulkan sistemnya bagus.</p>
<table><tr><th>Kolom jurnal tambahan</th><th>Contoh isi</th></tr><tr><td>Hasil dalam R</td><td>+1,8</td></tr><tr><td>Sesuai aturan?</td><td>Ya / Tidak</td></tr><tr><td>Screenshot</td><td>Sebelum dan sesudah</td></tr></table>`
];
level2.lessons.forEach((l, i) => { if (pendalaman[i]) l.content += `<h2>10. PENDALAMAN</h2>${pendalaman[i]}`; });
export default level2;
