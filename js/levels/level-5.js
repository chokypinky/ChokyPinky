
export const level5 = {
  title: "Level 5 - Statistik Trading dan Analisis Performa",
  description:
    "Mempelajari cara mengukur performa trading menggunakan data statistik, Win Rate, Risk Reward Ratio, Expectancy, dan evaluasi sistem secara objektif.",

  lessons: [
    {
      title: "Memahami Win Rate, Risk Reward Ratio, dan Expectancy",
      content: `
        <h2>1. MENGAPA TRADER HARUS MEMAHAMI STATISTIK?</h2>

        <p>
          Setelah mempelajari dasar trading, analisis market, manajemen risiko,
          dan membangun sistem trading pada level sebelumnya, sekarang kita
          mulai masuk ke tahap evaluasi performa.
        </p>

        <p>
          Seorang trader tidak cukup hanya mengetahui apakah transaksinya
          menghasilkan profit atau loss. Trader juga harus memahami bagaimana
          performa sistemnya dalam jangka panjang.
        </p>

        <p>Untuk itu, ada tiga hal penting yang harus dipahami:</p>

        <ul>
          <li><strong>Win Rate:</strong> Seberapa sering transaksi menghasilkan profit.</li>
          <li><strong>Risk Reward Ratio:</strong> Perbandingan risiko dengan potensi keuntungan.</li>
          <li><strong>Expectancy:</strong> Perkiraan rata-rata hasil yang diharapkan dari setiap transaksi.</li>
        </ul>

        <h2>2. MEMAHAMI WIN RATE</h2>

        <p>
          Win Rate adalah persentase jumlah transaksi yang menghasilkan profit
          dibandingkan dengan seluruh transaksi yang sudah selesai.
        </p>

        <p>Rumus menghitung Win Rate:</p>

        <div class="formula-box">
          <strong>Win Rate = (Jumlah Win / Total Transaksi) × 100%</strong>
        </div>

        <p>Contoh:</p>

        <ul>
          <li>Total transaksi: 20 kali.</li>
          <li>Transaksi profit: 12 kali.</li>
          <li>Transaksi loss: 8 kali.</li>
        </ul>

        <p>Perhitungannya:</p>

        <div class="formula-box">
          Win Rate = (12 / 20) × 100%<br>
          Win Rate = 60%
        </div>

        <p>
          Artinya, dari 20 transaksi yang dilakukan, sebanyak 60% menghasilkan
          profit dan 40% menghasilkan loss.
        </p>

        <p>
          Namun, Win Rate yang tinggi tidak otomatis membuat sistem trading
          menguntungkan. Kita juga harus melihat berapa besar keuntungan
          rata-rata dan kerugian rata-rata.
        </p>

        <h2>3. MEMAHAMI RISK REWARD RATIO</h2>

        <p>
          Risk Reward Ratio atau RR adalah perbandingan antara risiko yang
          direncanakan dengan target keuntungan dalam sebuah transaksi.
        </p>

        <p>Contoh:</p>

        <ul>
          <li>Risiko yang direncanakan: $10.</li>
          <li>Target keuntungan: $20.</li>
        </ul>

        <div class="formula-box">
          Risk Reward Ratio = 10 : 20 = 1 : 2
        </div>

        <p>
          Artinya, trader merencanakan risiko sebesar 1 bagian untuk
          mendapatkan potensi keuntungan sebesar 2 bagian.
        </p>

        <p>Contoh perbandingan lainnya:</p>

        <ul>
          <li>RR 1:1 berarti risiko $10 untuk target $10.</li>
          <li>RR 1:2 berarti risiko $10 untuk target $20.</li>
          <li>RR 1:3 berarti risiko $10 untuk target $30.</li>
        </ul>

        <div class="note-box">
          <strong>Catatan penting:</strong>
          RR yang direncanakan tidak selalu sama dengan hasil aktual.
          Posisi bisa ditutup lebih awal, mengalami slippage, atau terkena
          biaya transaksi. Karena itu, evaluasi juga harus menggunakan
          rata-rata hasil transaksi yang benar-benar terjadi.
        </div>

        <h2>4. MEMAHAMI EXPECTANCY</h2>

        <p>
          Expectancy adalah perkiraan rata-rata hasil yang dihasilkan oleh
          sebuah sistem trading untuk setiap transaksi berdasarkan data
          historis.
        </p>

        <p>
          Expectancy membantu kita mengetahui apakah suatu sistem memiliki
          kecenderungan menghasilkan keuntungan atau kerugian dalam
          serangkaian transaksi.
        </p>

        <p>Rumus Expectancy:</p>

        <div class="formula-box">
          Expectancy = (Win Rate × Average Win) -
          (Loss Rate × Average Loss)
        </div>

        <p>Keterangan:</p>

        <ul>
          <li>Win Rate: Persentase transaksi profit dalam bentuk desimal.</li>
          <li>Loss Rate: Persentase transaksi loss dalam bentuk desimal.</li>
          <li>Average Win: Rata-rata keuntungan dari transaksi yang profit.</li>
          <li>Average Loss: Rata-rata kerugian dari transaksi yang loss.</li>
        </ul>

        <p>Contoh perhitungan:</p>

        <ul>
          <li>Win Rate: 60% atau 0,60.</li>
          <li>Loss Rate: 40% atau 0,40.</li>
          <li>Average Win: $20.</li>
          <li>Average Loss: $10.</li>
        </ul>

        <div class="formula-box">
          Expectancy = (0,60 × 20) - (0,40 × 10)<br>
          Expectancy = 12 - 4<br>
          <strong>Expectancy = +$8 per transaksi</strong>
        </div>

        <p>
          Berdasarkan data tersebut, sistem memiliki estimasi hasil rata-rata
          positif sebesar $8 untuk setiap transaksi sebelum memperhitungkan
          biaya transaksi.
        </p>

        <p>
          Angka ini merupakan estimasi berdasarkan sampel historis,
          bukan jaminan bahwa transaksi berikutnya akan menghasilkan $8.
        </p>

        <h2>5. WIN RATE TINGGI BELUM TENTU MENGUNTUNGKAN</h2>

        <p>
          Banyak trader terlalu fokus mengejar Win Rate tinggi. Padahal,
          sistem dengan Win Rate tinggi tetap bisa mengalami kerugian
          apabila rata-rata kerugiannya jauh lebih besar daripada
          rata-rata keuntungannya.
        </p>

        <p>Perhatikan dua contoh sistem berikut:</p>

        <p><strong>Sistem A:</strong></p>

        <ul>
          <li>Win Rate: 80%.</li>
          <li>Loss Rate: 20%.</li>
          <li>Average Win: $5.</li>
          <li>Average Loss: $25.</li>
        </ul>

        <div class="formula-box">
          Expectancy = (0,80 × 5) - (0,20 × 25)<br>
          Expectancy = 4 - 5<br>
          <strong>Expectancy = -$1</strong>
        </div>

        <p>
          Walaupun Win Rate mencapai 80%, sistem A memiliki expectancy negatif.
        </p>

        <p><strong>Sistem B:</strong></p>

        <ul>
          <li>Win Rate: 40%.</li>
          <li>Loss Rate: 60%.</li>
          <li>Average Win: $30.</li>
          <li>Average Loss: $10.</li>
        </ul>

        <div class="formula-box">
          Expectancy = (0,40 × 30) - (0,60 × 10)<br>
          Expectancy = 12 - 6<br>
          <strong>Expectancy = +$6</strong>
        </div>

        <p>
          Walaupun Win Rate hanya 40%, sistem B memiliki expectancy positif.
        </p>

        <p>
          Dari dua contoh tersebut, kita bisa memahami bahwa Win Rate
          tidak boleh dinilai sendirian. Trader harus melihat hubungan
          antara tingkat kemenangan, rata-rata keuntungan, dan
          rata-rata kerugian.
        </p>

        <h2>6. EXPECTANCY HARUS MEMPERHITUNGKAN BIAYA TRANSAKSI</h2>

        <p>
          Hasil perhitungan expectancy di atas masih menggunakan nilai
          keuntungan dan kerugian sebelum biaya transaksi.
        </p>

        <p>
          Dalam trading XAUUSD, hasil bersih dapat dipengaruhi oleh:
        </p>

        <ul>
          <li>Spread.</li>
          <li>Komisi broker jika berlaku.</li>
          <li>Swap atau biaya menginap jika berlaku.</li>
          <li>Slippage saat eksekusi.</li>
        </ul>

        <p>
          Karena itu, perhitungan yang lebih baik menggunakan Average Win
          dan Average Loss berdasarkan hasil bersih transaksi setelah
          biaya yang relevan diperhitungkan.
        </p>

        <div class="note-box">
          <strong>Ingat:</strong>
          Sistem yang terlihat menguntungkan sebelum biaya transaksi
          belum tentu tetap menguntungkan setelah seluruh biaya dihitung.
        </div>

        <h2>7. KESALAHAN UMUM DALAM MEMBACA STATISTIK</h2>

        <ul>
          <li>
            <strong>Hanya mengejar Win Rate tinggi.</strong>
            Padahal, besar keuntungan dan kerugian juga menentukan hasil akhir.
          </li>
          <li>
            <strong>Mengabaikan biaya transaksi.</strong>
            Biaya dapat mengurangi hasil bersih sistem.
          </li>
          <li>
            <strong>Mengambil kesimpulan dari terlalu sedikit transaksi.</strong>
            Sampel kecil belum tentu mewakili performa sistem dalam jangka panjang.
          </li>
          <li>
            <strong>Mengubah aturan sistem karena beberapa kali loss.</strong>
            Evaluasi harus dilakukan berdasarkan data yang cukup, bukan
            hanya berdasarkan emosi.
          </li>
          <li>
            <strong>Menganggap expectancy positif sebagai jaminan profit.</strong>
            Hasil historis tidak menjamin hasil transaksi berikutnya.
          </li>
        </ul>

        <h2>8. KESIMPULAN</h2>

        <p>
          Pada materi pertama Level 5 ini, kita sudah mempelajari tiga
          dasar statistik yang penting untuk mengevaluasi sistem trading.
        </p>

        <ul>
          <li>Win Rate mengukur persentase transaksi yang menghasilkan profit.</li>
          <li>Risk Reward Ratio membandingkan risiko dengan target keuntungan.</li>
          <li>Expectancy memperkirakan rata-rata hasil setiap transaksi berdasarkan data.</li>
        </ul>

        <p>
          Mulai sekarang, jangan hanya menilai kemampuan trading dari
          berapa kali berhasil mendapatkan profit. Belajarlah membaca
          keseluruhan data agar kita bisa mengetahui kualitas sistem
          trading secara lebih objektif.
        </p>

        <p>
          <strong>
            Trader yang berkembang bukan hanya belajar mencari entry,
            tetapi juga belajar mengukur, mengevaluasi, dan memperbaiki
            sistem berdasarkan data.
          </strong>
        </p>
      `
    }
  ]
};
