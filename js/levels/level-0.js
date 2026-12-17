
export default {
  id: 0,
  title: "Fondasi Dasar Trading",
  desc: "Memahami pengertian trading, Forex, dan cara kerja pasar sebelum mempelajari analisis lebih lanjut.",

  lessons: [
    {
      title: "Pengertian Trading dan Cara Kerja Trading XAUUSD",
      body: `
        <h3>1. Pengertian Trading</h3>
        <p>Trading adalah aktivitas membeli dan menjual suatu instrumen keuangan dengan tujuan memperoleh keuntungan dari perubahan harga.</p>
        <p>Seorang trader berusaha memahami pergerakan harga, menentukan peluang, mengatur risiko, dan mengambil keputusan berdasarkan rencana.</p>

        <h3>2. Apa Itu XAUUSD?</h3>
        <p>XAUUSD merupakan simbol yang digunakan untuk menunjukkan harga emas terhadap dolar Amerika Serikat.</p>
        <ul>
          <li><strong>XAU:</strong> kode untuk emas.</li>
          <li><strong>USD:</strong> dolar Amerika Serikat.</li>
        </ul>
        <p>Ketika harga XAUUSD naik, artinya harga emas dalam denominasi USD meningkat. Ketika turun, artinya harga emas dalam denominasi USD menurun.</p>

        <h3>3. Bagaimana Cara Kerja Trading XAUUSD?</h3>
        <p>Trader menganalisis pergerakan harga kemudian mengambil posisi berdasarkan perkiraan arah pergerakan selanjutnya.</p>
        <ul>
          <li><strong>BUY:</strong> posisi ketika trader memperkirakan harga akan naik.</li>
          <li><strong>SELL:</strong> posisi ketika trader memperkirakan harga akan turun.</li>
        </ul>

        <div class="material-highlight">
          Contoh sederhana: jika seorang trader membuka posisi BUY pada harga 2.000 dan menutupnya pada harga 2.010, pergerakan harga menguntungkan sebesar 10 satuan harga sebelum memperhitungkan biaya transaksi.
        </div>

        <h3>4. Peran Broker</h3>
        <p>Trader retail biasanya menggunakan broker atau platform trading untuk mengakses instrumen XAUUSD. Produk yang ditawarkan dapat berupa CFD atau instrumen derivatif lainnya, bukan kepemilikan emas fisik.</p>

        <h3>5. Hal yang Harus Dipahami</h3>
        <ul>
          <li>Harga dapat bergerak naik dan turun.</li>
          <li>Trading memiliki risiko kehilangan modal.</li>
          <li>Leverage dapat memperbesar keuntungan maupun kerugian.</li>
          <li>Keputusan trading membutuhkan perencanaan.</li>
          <li>Manajemen risiko sama pentingnya dengan analisis.</li>
        </ul>

        <h3>6. Kesalahan Umum Pemula</h3>
        <ul>
          <li>Masuk pasar tanpa alasan yang jelas.</li>
          <li>Menggunakan lot terlalu besar.</li>
          <li>Tidak menggunakan batas kerugian.</li>
          <li>Mengejar pergerakan harga karena takut tertinggal.</li>
          <li>Terlalu sering membuka posisi.</li>
        </ul>

        <h3>7. Catatan dari Choky Pinky</h3>
        <p>Jangan terburu-buru mencari keuntungan sebelum memahami cara kerja pasar. Bangun dasar pemahaman terlebih dahulu. Belajar, mencatat, melakukan backtesting, dan mengevaluasi kesalahan adalah bagian dari proses.</p>

        <div class="material-highlight">
          <strong>Ingat:</strong> tujuan awal belajar bukan menjadi trader yang selalu benar, tetapi menjadi trader yang memahami alasan di balik setiap keputusan.
        </div>

        <h3>8. Rangkuman</h3>
        <p>Trading XAUUSD merupakan aktivitas memperdagangkan perubahan harga emas terhadap dolar AS. Untuk mempelajarinya, pahami instrumen, mekanisme broker, BUY dan SELL, serta risiko yang terlibat.</p>
      `
    },

    {
      title: "Apa Itu Forex dan Bagaimana Cara Kerja Pasar Forex?",
      body: `
        <h3>1. Pengertian Forex</h3>
        <p>Forex adalah singkatan dari Foreign Exchange, yaitu pasar pertukaran mata uang dari berbagai negara.</p>
        <p>Di pasar Forex, mata uang diperdagangkan secara berpasangan. Contohnya EURUSD, GBPUSD, dan USDJPY.</p>

        <h3>2. Fungsi Pasar Forex</h3>
        <ul>
          <li>Memfasilitasi pertukaran mata uang antarnegara.</li>
          <li>Mendukung perdagangan internasional.</li>
          <li>Mendukung kebutuhan perjalanan dan pembayaran lintas negara.</li>
          <li>Menjadi tempat perusahaan dan institusi mengelola risiko nilai tukar.</li>
          <li>Menyediakan pasar bagi aktivitas spekulasi dan investasi tertentu.</li>
        </ul>

        <h3>3. Cara Kerja Pasar Forex</h3>
        <p>Forex merupakan pasar global yang sebagian besar berjalan melalui jaringan elektronik OTC (Over The Counter). Artinya, perdagangan tidak terpusat pada satu bursa fisik saja.</p>
        <p>Pasar Forex umumnya aktif hampir 24 jam sehari selama lima hari kerja, dengan jam operasional yang mengikuti pusat-pusat keuangan dunia.</p>

        <h3>4. Memahami Currency Pair</h3>
        <p>Contoh EURUSD terdiri dari dua mata uang:</p>
        <ul>
          <li><strong>EUR:</strong> base currency atau mata uang dasar.</li>
          <li><strong>USD:</strong> quote currency atau mata uang pembanding.</li>
        </ul>
        <p>Harga EURUSD menunjukkan berapa USD yang diperlukan untuk membeli satu EUR.</p>

        <h3>5. Sesi Perdagangan</h3>
        <p>Aktivitas pasar sering dibagi berdasarkan pusat keuangan:</p>
        <ul>
          <li>Sesi Sydney.</li>
          <li>Sesi Tokyo atau Asia.</li>
          <li>Sesi London atau Eropa.</li>
          <li>Sesi New York atau Amerika.</li>
        </ul>
        <p>Jam sesi dalam WIB dapat berubah karena daylight saving time di beberapa negara. Pergerakan yang ramai tidak otomatis berarti peluang lebih aman.</p>

        <h3>6. Contoh Nyata</h3>
        <p>Jika EURUSD bergerak dari 1.0800 menjadi 1.0900, berarti nilai EUR meningkat terhadap USD dalam periode tersebut.</p>
        <p>XAUUSD berbeda dari pasangan mata uang Forex karena XAU mewakili emas. Namun, banyak platform broker menawarkan XAUUSD bersama instrumen Forex.</p>

        <h3>7. Hubungan Forex dengan XAUUSD</h3>
        <p>USD merupakan salah satu faktor yang dapat memengaruhi harga emas. Namun, hubungan keduanya tidak selalu bergerak berlawanan arah. Harga emas juga dapat dipengaruhi suku bunga, ekspektasi inflasi, permintaan, risiko geopolitik, dan faktor lainnya.</p>

        <h3>8. Kesalahan Umum</h3>
        <ul>
          <li>Menganggap semua instrumen bergerak dengan pola yang sama.</li>
          <li>Menganggap USD selalu berlawanan arah dengan emas.</li>
          <li>Menganggap sesi ramai selalu menjadi waktu terbaik untuk entry.</li>
          <li>Membuka posisi tanpa memahami risiko.</li>
        </ul>

        <h3>9. Catatan dari Choky Pinky</h3>
        <p>Jangan hanya menghafal nama instrumen. Pahami apa yang sedang diperdagangkan, bagaimana harga terbentuk, dan faktor apa saja yang dapat memengaruhinya.</p>

        <div class="material-highlight">
          <strong>Rangkuman:</strong> Forex adalah pasar pertukaran mata uang global. XAUUSD bukan pasangan mata uang, tetapi instrumen yang menunjukkan harga emas terhadap dolar AS.
        </div>
      `
    }
  ]
};
