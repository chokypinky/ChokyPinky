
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
    },
    
{
  title: "Drawdown, Losing Streak, dan Mengukur Risiko Kerusakan Modal",
  content: `
    <h2>1. APA ITU DRAWDOWN?</h2>

    <p>
      Drawdown adalah penurunan nilai modal trading dari titik tertinggi
      sebelumnya menuju titik yang lebih rendah.
    </p>

    <p>
      Dalam trading, drawdown digunakan untuk mengukur seberapa besar
      penurunan modal yang dialami akun selama menjalankan suatu sistem.
    </p>

    <p>
      Contohnya, modal akun meningkat dari $1.000 menjadi $1.200.
      Setelah itu, akun mengalami kerugian dan turun menjadi $1.080.
    </p>

    <p>Berarti penurunan modal dari titik tertinggi adalah:</p>

    <div class="formula-box">
      Drawdown = Modal Tertinggi - Modal Saat Ini<br>
      Drawdown = $1.200 - $1.080<br>
      <strong>Drawdown = $120</strong>
    </div>

    <p>
      Drawdown tersebut menunjukkan bahwa akun mengalami penurunan
      sebesar $120 dari titik tertinggi sebelumnya.
    </p>

    <h2>2. CARA MENGHITUNG DRAWDOWN DALAM PERSENTASE</h2>

    <p>
      Selain menghitung nilai uang, drawdown juga perlu dihitung dalam
      bentuk persentase agar kita bisa membandingkan penurunan modal
      pada akun dengan ukuran yang berbeda.
    </p>

    <div class="formula-box">
      Drawdown (%) = (Penurunan Modal / Modal Tertinggi) × 100%
    </div>

    <p>Contoh:</p>

    <ul>
      <li>Modal tertinggi: $1.200.</li>
      <li>Modal saat ini: $1.080.</li>
      <li>Penurunan modal: $120.</li>
    </ul>

    <div class="formula-box">
      Drawdown = ($120 / $1.200) × 100%<br>
      <strong>Drawdown = 10%</strong>
    </div>

    <p>
      Artinya, akun mengalami penurunan sebesar 10% dari titik modal
      tertinggi sebelumnya.
    </p>

    <h2>3. MEMAHAMI PEAK EQUITY DAN EQUITY</h2>

    <p>
      Untuk memahami drawdown dengan benar, kita perlu mengenal dua istilah:
    </p>

    <ul>
      <li>
        <strong>Peak Equity:</strong> Nilai equity tertinggi yang pernah
        dicapai akun sebelum mengalami penurunan.
      </li>
      <li>
        <strong>Current Equity:</strong> Nilai equity akun saat ini.
      </li>
    </ul>

    <p>
      Equity berbeda dengan balance. Balance adalah saldo setelah posisi
      yang sudah ditutup diperhitungkan. Equity juga memperhitungkan
      keuntungan atau kerugian dari posisi yang masih terbuka.
    </p>

    <p>
      Karena itu, kita perlu membedakan:
    </p>

    <ul>
      <li>
        <strong>Balance Drawdown:</strong> Penurunan yang dihitung
        berdasarkan balance akun.
      </li>
      <li>
        <strong>Equity Drawdown:</strong> Penurunan yang dihitung
        berdasarkan equity akun, termasuk floating profit atau loss.
      </li>
    </ul>

    <div class="note-box">
      <strong>Catatan:</strong>
      Equity drawdown dapat menunjukkan tekanan risiko yang sedang
      terjadi ketika posisi masih terbuka, meskipun transaksi tersebut
      belum ditutup.
    </div>

    <h2>4. APA ITU MAXIMUM DRAWDOWN?</h2>

    <p>
      Maximum Drawdown atau Max Drawdown adalah penurunan terbesar
      dari titik tertinggi ke titik terendah berikutnya dalam periode
      pengamatan tertentu.
    </p>

    <p>Contoh perjalanan modal:</p>

    <ul>
      <li>Modal awal: $1.000.</li>
      <li>Modal naik menjadi $1.300.</li>
      <li>Modal turun menjadi $1.100.</li>
      <li>Modal naik kembali menjadi $1.400.</li>
      <li>Modal turun menjadi $1.200.</li>
    </ul>

    <p>
      Penurunan pertama adalah $200 dari puncak $1.300.
      Persentasenya sekitar 15,38%.
    </p>

    <p>
      Penurunan kedua adalah $200 dari puncak $1.400.
      Persentasenya sekitar 14,29%.
    </p>

    <p>
      Jadi, Maximum Drawdown pada rangkaian data tersebut adalah
      sekitar 15,38%.
    </p>

    <div class="note-box">
      Maximum Drawdown harus dihitung dari puncak sebelumnya menuju
      titik terendah sesudahnya. Jangan hanya mengambil selisih
      modal awal dan modal akhir.
    </div>

    <h2>5. APA ITU LOSING STREAK?</h2>

    <p>
      Losing Streak adalah kondisi ketika trader mengalami beberapa
      transaksi loss secara berurutan.
    </p>

    <p>Contoh:</p>

    <ul>
      <li>Transaksi pertama: Loss.</li>
      <li>Transaksi kedua: Loss.</li>
      <li>Transaksi ketiga: Loss.</li>
      <li>Transaksi keempat: Loss.</li>
      <li>Transaksi kelima: Win.</li>
    </ul>

    <p>
      Pada contoh tersebut, trader mengalami empat kali loss berturut-turut
      sebelum mendapatkan profit.
    </p>

    <p>
      Losing Streak merupakan bagian yang mungkin terjadi dalam sistem
      trading. Bahkan sistem yang memiliki expectancy positif tetap bisa
      mengalami beberapa kerugian secara berurutan.
    </p>

    <h2>6. MENGAPA LOSING STREAK HARUS DIPERHATIKAN?</h2>

    <p>
      Losing Streak penting karena dapat memberikan tekanan terhadap
      modal dan psikologi trader.
    </p>

    <p>Beberapa dampaknya antara lain:</p>

    <ul>
      <li>Modal mengalami penurunan secara berturut-turut.</li>
      <li>Trader mulai meragukan sistem yang digunakan.</li>
      <li>Muncul keinginan menaikkan lot untuk mengejar kerugian.</li>
      <li>Trader berpotensi melakukan revenge trading.</li>
      <li>Disiplin terhadap trading plan mulai terganggu.</li>
    </ul>

    <p>
      Hal yang perlu dipahami adalah losing streak tidak selalu berarti
      sistem trading sudah rusak. Namun, rangkaian kerugian yang lebih
      buruk dari perkiraan dapat menjadi alasan untuk melakukan evaluasi.
    </p>

    <h2>7. BAGAIMANA RISIKO PER TRANSAKSI MEMENGARUHI DRAWDOWN?</h2>

    <p>
      Besarnya risiko setiap transaksi memiliki pengaruh langsung
      terhadap penurunan modal ketika trader mengalami kerugian berulang.
    </p>

    <p>
      Misalnya, trader memiliki modal $1.000 dan menggunakan risiko
      sebesar 1% dari modal awal untuk setiap transaksi.
    </p>

    <p>
      Jika terjadi lima kali loss berturut-turut dengan risiko tetap
      $10 setiap transaksi, total kerugian sebelum biaya adalah:
    </p>

    <div class="formula-box">
      Total Kerugian = 5 × $10<br>
      <strong>Total Kerugian = $50</strong><br><br>
      Drawdown = ($50 / $1.000) × 100%<br>
      <strong>Drawdown = 5%</strong>
    </div>

    <p>
      Jika risiko dihitung berdasarkan equity terbaru dan selalu sebesar
      1% dari modal yang tersisa, hasilnya sedikit berbeda karena nilai
      risiko setiap transaksi ikut menyesuaikan.
    </p>

    <h2>8. MENGAPA PEMULIHAN MODAL MEMBUTUHKAN PERSENTASE LEBIH BESAR?</h2>

    <p>
      Salah satu hal penting dalam manajemen risiko adalah memahami
      bahwa persentase kerugian dan persentase pemulihan modal
      tidak memiliki nilai yang sama.
    </p>

    <p>Perhatikan contoh berikut:</p>

    <ul>
      <li>Modal awal: $1.000.</li>
      <li>Modal turun 10% menjadi $900.</li>
      <li>Untuk kembali ke $1.000, modal harus naik $100.</li>
    </ul>

    <div class="formula-box">
      Persentase Pemulihan = ($100 / $900) × 100%<br>
      <strong>Persentase Pemulihan = 11,11%</strong>
    </div>

    <p>
      Jadi, setelah mengalami kerugian 10%, trader membutuhkan
      keuntungan sebesar 11,11% dari modal yang tersisa untuk
      kembali ke modal awal.
    </p>

    <p>Berikut gambaran hubungan drawdown dan pemulihan modal:</p>

    <table>
      <thead>
        <tr>
          <th>Drawdown</th>
          <th>Keuntungan untuk Pulih</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>5%</td><td>5,26%</td></tr>
        <tr><td>10%</td><td>11,11%</td></tr>
        <tr><td>20%</td><td>25%</td></tr>
        <tr><td>30%</td><td>42,86%</td></tr>
        <tr><td>40%</td><td>66,67%</td></tr>
        <tr><td>50%</td><td>100%</td></tr>
      </tbody>
    </table>

    <p>
      Semakin besar drawdown, semakin besar pula persentase keuntungan
      yang dibutuhkan untuk memulihkan modal.
    </p>

    <h2>9. CARA MENGENDALIKAN DRAWDOWN</h2>

    <p>
      Trader perlu memiliki aturan untuk mengendalikan risiko ketika
      sistem sedang mengalami periode kerugian.
    </p>

    <ul>
      <li>
        <strong>Gunakan risiko yang terukur.</strong>
        Tentukan risiko sebelum membuka posisi berdasarkan jarak Stop Loss
        dan spesifikasi kontrak broker.
      </li>
      <li>
        <strong>Hindari menaikkan lot karena emosi.</strong>
        Jangan memperbesar risiko hanya untuk mengejar kerugian sebelumnya.
      </li>
      <li>
        <strong>Tetapkan batas kerugian.</strong>
        Tentukan batas kerugian harian atau mingguan sesuai trading plan.
      </li>
      <li>
        <strong>Evaluasi transaksi.</strong>
        Periksa apakah kerugian terjadi karena variasi normal sistem
        atau karena pelanggaran aturan.
      </li>
      <li>
        <strong>Periksa kondisi market.</strong>
        Pastikan strategi masih sesuai dengan kondisi market yang sedang terjadi.
      </li>
    </ul>

    <div class="note-box">
      <strong>Catatan penting:</strong>
      Batas drawdown bukan jaminan modal tidak akan mengalami kerugian
      lebih besar. Eksekusi, slippage, gap harga, dan kondisi broker
      dapat memengaruhi hasil aktual.
    </div>

    <h2>10. KESIMPULAN</h2>

    <p>
      Pada materi ini, kita sudah mempelajari bagaimana mengukur
      penurunan modal dan memahami risiko kerugian beruntun.
    </p>

    <ul>
      <li>Drawdown mengukur penurunan modal dari titik tertinggi.</li>
      <li>Maximum Drawdown menunjukkan penurunan terbesar dalam periode pengamatan.</li>
      <li>Losing Streak adalah rangkaian transaksi loss secara berurutan.</li>
      <li>Risiko per transaksi memengaruhi besarnya penurunan modal.</li>
      <li>Semakin besar drawdown, semakin besar keuntungan yang dibutuhkan untuk pulih.</li>
    </ul>

    <p>
      <strong>
        Trader profesional tidak hanya memikirkan berapa banyak keuntungan
        yang bisa didapatkan, tetapi juga memahami seberapa besar penurunan
        modal yang sanggup dikelola oleh sistem tradingnya.
      </strong>
    </p>
  `
}

  ]
};
