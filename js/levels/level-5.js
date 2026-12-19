
export const level5 = {
  title: "Level 5 - Statistik Trading dan Analisis Performa",

  description:
    "Mempelajari cara mengukur kualitas sistem trading melalui statistik, Win Rate, Risk Reward Ratio, Expectancy, Drawdown, dan Losing Streak agar performa trading dapat dievaluasi berdasarkan data.",

  lessons: [

    // ==========================================
    // MATERI 1
    // ==========================================

    {
      title: "Memahami Win Rate, Risk Reward Ratio, dan Expectancy",

      content: `
        <h2>1. MENGAPA TRADER HARUS MEMAHAMI STATISTIK?</h2>

        <p>
          Pada level sebelumnya, kita sudah mempelajari dasar trading,
          analisis market, manajemen risiko, struktur market, hingga
          membangun sistem trading pribadi.
        </p>

        <p>
          Sekarang kita masuk ke tahap berikutnya, yaitu belajar mengukur
          performa sistem trading menggunakan data statistik.
        </p>

        <p>
          Seorang trader tidak cukup hanya mengetahui apakah transaksi
          terakhir menghasilkan profit atau loss. Trader juga harus
          memahami apakah sistem yang digunakan memiliki hasil yang
          baik apabila dijalankan secara konsisten dalam jangka panjang.
        </p>

        <p>Ada tiga dasar statistik yang perlu dipahami terlebih dahulu:</p>

        <ul>
          <li><strong>Win Rate:</strong> Persentase transaksi yang menghasilkan profit.</li>
          <li><strong>Risk Reward Ratio:</strong> Perbandingan risiko dengan target keuntungan.</li>
          <li><strong>Expectancy:</strong> Perkiraan rata-rata hasil dari setiap transaksi berdasarkan data.</li>
        </ul>

        <h2>2. MEMAHAMI WIN RATE</h2>

        <p>
          Win Rate adalah persentase jumlah transaksi yang menghasilkan
          profit dibandingkan dengan seluruh transaksi yang sudah selesai.
        </p>

        <p>Rumus menghitung Win Rate:</p>

        <div class="formula-box">
          Win Rate = (Jumlah Win / Total Transaksi) × 100%
        </div>

        <p>Contoh:</p>

        <ul>
          <li>Total transaksi: 20 kali.</li>
          <li>Transaksi profit: 12 kali.</li>
          <li>Transaksi loss: 8 kali.</li>
        </ul>

        <div class="formula-box">
          Win Rate = (12 / 20) × 100%<br>
          <strong>Win Rate = 60%</strong>
        </div>

        <p>
          Artinya, dari 20 transaksi yang dilakukan, 60% menghasilkan
          profit dan 40% menghasilkan loss.
        </p>

        <p>
          Namun, Win Rate tidak menjelaskan berapa besar keuntungan
          yang diperoleh ketika menang dan berapa besar kerugian
          ketika mengalami loss.
        </p>

        <p>
          Karena itu, kita perlu memahami Risk Reward Ratio.
        </p>

        <h2>3. MEMAHAMI RISK REWARD RATIO</h2>

        <p>
          Risk Reward Ratio atau RR adalah perbandingan antara risiko
          yang direncanakan dengan target keuntungan dalam sebuah transaksi.
        </p>

        <p>Contoh:</p>

        <ul>
          <li>Risiko yang direncanakan: $10.</li>
          <li>Target keuntungan: $20.</li>
        </ul>

        <div class="formula-box">
          Risk Reward Ratio = 10 : 20<br>
          <strong>RR = 1 : 2</strong>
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
          Posisi bisa ditutup lebih awal, terkena slippage, atau
          mengalami biaya transaksi. Karena itu, evaluasi sistem
          juga harus melihat hasil transaksi yang benar-benar terjadi.
        </div>

        <h2>4. MEMAHAMI EXPECTANCY</h2>

        <p>
          Setelah memahami Win Rate dan Risk Reward Ratio, sekarang
          kita masuk ke salah satu ukuran terpenting dalam evaluasi
          sistem trading, yaitu Expectancy.
        </p>

        <p>
          Expectancy adalah perkiraan rata-rata hasil yang dihasilkan
          oleh sebuah sistem trading untuk setiap transaksi berdasarkan
          data historis.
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
          <li>Average Win: Rata-rata keuntungan transaksi yang profit.</li>
          <li>Average Loss: Rata-rata kerugian transaksi yang loss.</li>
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
          Berdasarkan data tersebut, sistem memiliki estimasi hasil
          rata-rata positif sebesar $8 untuk setiap transaksi sebelum
          biaya transaksi diperhitungkan.
        </p>

        <p>
          Angka tersebut bukan berarti setiap transaksi akan menghasilkan
          $8. Ada transaksi yang profit lebih besar, ada yang profit lebih
          kecil, dan ada juga transaksi yang mengalami kerugian.
        </p>

        <p>
          Expectancy menggambarkan rata-rata hasil dari sekumpulan
          transaksi, bukan hasil yang dijamin pada transaksi berikutnya.
        </p>

        <h2>5. WIN RATE TINGGI BELUM TENTU MENGUNTUNGKAN</h2>

        <p>
          Banyak trader terlalu fokus mengejar Win Rate tinggi.
          Padahal, sistem dengan Win Rate tinggi tetap bisa mengalami
          kerugian apabila rata-rata kerugiannya jauh lebih besar
          daripada rata-rata keuntungannya.
        </p>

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
          Walaupun Win Rate mencapai 80%, sistem A memiliki
          expectancy negatif.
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
          Dari contoh tersebut kita bisa memahami bahwa Win Rate
          tidak boleh dinilai sendirian. Kita harus melihat hubungan
          antara tingkat kemenangan, rata-rata keuntungan, dan
          rata-rata kerugian.
        </p>

        <h2>6. EXPECTANCY DAN BIAYA TRANSAKSI</h2>

        <p>
          Hasil perhitungan expectancy akan lebih berguna apabila
          menggunakan data hasil bersih transaksi.
        </p>

        <p>
          Dalam trading XAUUSD, hasil transaksi dapat dipengaruhi oleh:
        </p>

        <ul>
          <li>Spread.</li>
          <li>Komisi broker jika berlaku.</li>
          <li>Swap atau biaya menginap jika berlaku.</li>
          <li>Slippage saat eksekusi.</li>
        </ul>

        <p>
          Oleh karena itu, Average Win dan Average Loss sebaiknya
          dihitung dari hasil bersih setelah biaya transaksi yang
          relevan diperhitungkan.
        </p>

        <div class="note-box">
          <strong>Ingat:</strong>
          Sistem yang terlihat menguntungkan sebelum biaya transaksi
          belum tentu tetap menguntungkan setelah seluruh biaya dihitung.
        </div>

        <h2>7. HUBUNGAN WIN RATE, RR, DAN EXPECTANCY</h2>

        <p>
          Ketiga ukuran ini saling berhubungan dan harus dibaca
          secara bersamaan.
        </p>

        <ul>
          <li>Win Rate menunjukkan seberapa sering sistem menghasilkan profit.</li>
          <li>RR menunjukkan perbandingan risiko dan target keuntungan yang direncanakan.</li>
          <li>Expectancy menunjukkan rata-rata hasil sistem berdasarkan transaksi aktual.</li>
        </ul>

        <p>
          Contohnya, seorang trader memiliki Win Rate 50%.
          Apabila rata-rata keuntungan bersihnya $20 dan rata-rata
          kerugiannya $10, expectancy-nya adalah:
        </p>

        <div class="formula-box">
          Expectancy = (0,50 × 20) - (0,50 × 10)<br>
          Expectancy = 10 - 5<br>
          <strong>Expectancy = +$5</strong>
        </div>

        <p>
          Dengan demikian, sistem tersebut memiliki estimasi
          hasil rata-rata positif sebesar $5 per transaksi.
        </p>

        <h2>8. KESALAHAN UMUM DALAM MEMBACA STATISTIK</h2>

        <ul>
          <li>
            <strong>Hanya mengejar Win Rate tinggi.</strong>
            Padahal besar keuntungan dan kerugian juga menentukan hasil akhir.
          </li>
          <li>
            <strong>Mengabaikan biaya transaksi.</strong>
            Biaya dapat mengurangi hasil bersih sistem.
          </li>
          <li>
            <strong>Mengambil kesimpulan dari terlalu sedikit transaksi.</strong>
            Sampel kecil belum tentu mewakili performa sistem.
          </li>
          <li>
            <strong>Mengubah sistem karena beberapa kali loss.</strong>
            Evaluasi harus berdasarkan data yang cukup, bukan emosi.
          </li>
          <li>
            <strong>Menganggap expectancy positif sebagai jaminan profit.</strong>
            Hasil historis tidak menjamin hasil berikutnya.
          </li>
        </ul>

        <h2>9. KESIMPULAN</h2>

        <p>
          Pada materi pertama Level 5, kita sudah mempelajari tiga
          dasar statistik untuk mengevaluasi kualitas sistem trading.
        </p>

        <ul>
          <li>Win Rate mengukur persentase transaksi yang profit.</li>
          <li>Risk Reward Ratio membandingkan risiko dengan target keuntungan.</li>
          <li>Expectancy memperkirakan rata-rata hasil setiap transaksi berdasarkan data.</li>
        </ul>

        <p>
          Namun, mengetahui bahwa sistem memiliki expectancy positif
          belum cukup. Kita juga harus mengetahui seberapa besar
          penurunan modal yang mungkin terjadi ketika sistem mengalami
          serangkaian kerugian.
        </p>

        <p>
          Inilah alasan kita perlu melanjutkan pembelajaran ke materi
          berikutnya, yaitu Drawdown dan Losing Streak.
        </p>

        <p>
          <strong>
            Trader yang baik tidak hanya mengukur seberapa sering
            mendapatkan profit, tetapi juga memahami seberapa besar
            risiko yang harus dihadapi untuk mendapatkan profit tersebut.
          </strong>
        </p>
      `
    },

    // ==========================================
    // MATERI 2
    // ==========================================

    {
      title: "Drawdown, Losing Streak, dan Mengukur Risiko Kerusakan Modal",

      content: `
        <h2>1. HUBUNGAN EXPECTANCY DENGAN DRAWDOWN</h2>

        <p>
          Pada materi sebelumnya, kita sudah mempelajari Win Rate,
          Risk Reward Ratio, dan Expectancy untuk mengetahui apakah
          sebuah sistem memiliki kecenderungan menghasilkan keuntungan
          berdasarkan data historis.
        </p>

        <p>
          Namun, ada satu hal penting yang belum kita bahas:
          bagaimana kondisi modal ketika sistem mengalami kerugian
          secara berurutan?
        </p>

        <p>
          Sebuah sistem bisa memiliki expectancy positif, tetapi
          tetap mengalami periode kerugian sebelum kembali menghasilkan
          keuntungan.
        </p>

        <p>
          Oleh karena itu, trader perlu memahami Drawdown dan
          Losing Streak agar bisa mengukur risiko penurunan modal.
        </p>

        <h2>2. APA ITU DRAWDOWN?</h2>

        <p>
          Drawdown adalah penurunan nilai modal trading dari titik
          tertinggi sebelumnya menuju nilai yang lebih rendah.
        </p>

        <p>Contoh:</p>

        <ul>
          <li>Modal akun naik dari $1.000 menjadi $1.200.</li>
          <li>Setelah itu akun mengalami kerugian.</li>
          <li>Modal turun menjadi $1.080.</li>
        </ul>

        <div class="formula-box">
          Drawdown = Modal Tertinggi - Modal Saat Ini<br>
          Drawdown = $1.200 - $1.080<br>
          <strong>Drawdown = $120</strong>
        </div>

        <p>
          Artinya, akun mengalami penurunan sebesar $120 dari
          titik tertinggi sebelumnya.
        </p>

        <h2>3. CARA MENGHITUNG DRAWDOWN DALAM PERSENTASE</h2>

        <p>
          Selain menghitung nilai uang, drawdown juga perlu dihitung
          dalam bentuk persentase agar bisa dibandingkan pada akun
          dengan ukuran modal berbeda.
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
          Artinya, akun mengalami penurunan sebesar 10% dari
          titik modal tertinggi sebelumnya.
        </p>

        <h2>4. MEMAHAMI BALANCE DAN EQUITY</h2>

        <p>
          Untuk memahami drawdown dengan benar, kita perlu
          membedakan Balance dan Equity.
        </p>

        <ul>
          <li>
            <strong>Balance:</strong> Saldo akun berdasarkan transaksi
            yang sudah ditutup.
          </li>
          <li>
            <strong>Equity:</strong> Nilai akun saat ini setelah
            memperhitungkan keuntungan atau kerugian dari posisi
            yang masih terbuka.
          </li>
        </ul>

        <p>
          Contohnya, balance akun sebesar $1.000.
          Trader sedang memiliki posisi terbuka dengan floating loss $50.
        </p>

        <div class="formula-box">
          Equity = Balance + Floating Profit/Loss<br>
          Equity = $1.000 - $50<br>
          <strong>Equity = $950</strong>
        </div>

        <p>
          Dari contoh tersebut, balance masih $1.000, tetapi
          equity sudah turun menjadi $950.
        </p>

        <p>
          Karena itu, kita mengenal dua pengukuran:
        </p>

        <ul>
          <li>
            <strong>Balance Drawdown:</strong> Penurunan yang dihitung
            berdasarkan balance akun.
          </li>
          <li>
            <strong>Equity Drawdown:</strong> Penurunan yang dihitung
            berdasarkan equity akun.
          </li>
        </ul>

        <div class="note-box">
          <strong>Catatan:</strong>
          Equity drawdown dapat menunjukkan tekanan risiko yang sedang
          terjadi meskipun posisi trading belum ditutup.
        </div>

        <h2>5. APA ITU MAXIMUM DRAWDOWN?</h2>

        <p>
          Maximum Drawdown atau Max Drawdown adalah penurunan terbesar
          dari titik tertinggi menuju titik terendah berikutnya
          dalam periode pengamatan.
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

        <div class="formula-box">
          Max Drawdown = 15,38%
        </div>

        <p>
          Jadi, Maximum Drawdown pada rangkaian data tersebut
          adalah sekitar 15,38%.
        </p>

        <p>
          Max Drawdown membantu trader memahami penurunan terburuk
          yang pernah dialami sistem selama periode pengujian.
        </p>

        <h2>6. APA ITU LOSING STREAK?</h2>

        <p>
          Losing Streak adalah kondisi ketika trader mengalami
          beberapa transaksi loss secara berurutan.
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
          Pada contoh tersebut, trader mengalami empat kali loss
          berturut-turut sebelum mendapatkan profit.
        </p>

        <p>
          Losing Streak merupakan bagian yang mungkin terjadi
          dalam sistem trading. Bahkan sistem yang memiliki
          expectancy positif tetap bisa mengalami beberapa
          kerugian secara berurutan.
        </p>

        <h2>7. MENGAPA LOSING STREAK HARUS DIPERHATIKAN?</h2>

        <p>
          Losing Streak penting karena dapat memberikan tekanan
          terhadap modal dan psikologi trader.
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
          Hal yang perlu dipahami adalah losing streak tidak selalu
          berarti sistem trading sudah rusak.
        </p>

        <p>
          Namun, apabila rangkaian kerugian jauh lebih buruk daripada
          hasil pengujian sebelumnya, trader perlu melakukan evaluasi
          terhadap sistem dan kondisi market.
        </p>

        <h2>8. HUBUNGAN RISIKO PER TRANSAKSI DENGAN DRAWDOWN</h2>

        <p>
          Besarnya risiko setiap transaksi memiliki pengaruh langsung
          terhadap penurunan modal ketika trader mengalami kerugian
          berulang.
        </p>

        <p>
          Misalnya, trader memiliki modal $1.000 dan menetapkan
          risiko sebesar 1% dari modal awal untuk setiap transaksi.
        </p>

        <p>
          Apabila terjadi lima kali loss berturut-turut dengan
          risiko tetap $10 setiap transaksi, total kerugian
          sebelum biaya adalah:
        </p>

        <div class="formula-box">
          Total Kerugian = 5 × $10<br>
          <strong>Total Kerugian = $50</strong><br><br>
          Drawdown = ($50 / $1.000) × 100%<br>
          <strong>Drawdown = 5%</strong>
        </div>

        <p>
          Jika risiko dihitung ulang sebesar 1% dari equity
          terbaru pada setiap transaksi, nilai kerugian akan
          sedikit berbeda karena ukuran risiko terus menyesuaikan.
        </p>

        <p>
          Contoh tersebut menunjukkan bahwa ukuran risiko
          per transaksi berpengaruh terhadap besarnya drawdown.
        </p>

        <h2>9. MENGAPA PEMULIHAN MODAL MEMBUTUHKAN PERSENTASE LEBIH BESAR?</h2>

        <p>
          Salah satu hal penting dalam manajemen risiko adalah
          memahami bahwa persentase kerugian dan persentase
          pemulihan modal tidak memiliki nilai yang sama.
        </p>

        <p>Contoh:</p>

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
          Artinya, setelah mengalami kerugian 10%, trader
          membutuhkan keuntungan sebesar 11,11% dari modal
          yang tersisa untuk kembali ke modal awal.
        </p>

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
          Semakin besar drawdown, semakin besar pula persentase
          keuntungan yang dibutuhkan untuk memulihkan modal.
        </p>

        <h2>10. CARA MENGENDALIKAN DRAWDOWN</h2>

        <p>
          Setelah memahami hubungan antara risiko, losing streak,
          dan drawdown, sekarang kita perlu mengetahui cara
          mengelolanya.
        </p>

        <ul>
          <li>
            <strong>Gunakan risiko yang terukur.</strong>
            Tentukan risiko sebelum membuka posisi berdasarkan
            jarak Stop Loss dan spesifikasi kontrak broker.
          </li>
          <li>
            <strong>Hindari menaikkan lot karena emosi.</strong>
            Jangan memperbesar risiko hanya untuk mengejar
            kerugian sebelumnya.
          </li>
          <li>
            <strong>Tetapkan batas kerugian.</strong>
            Tentukan batas kerugian harian atau mingguan
            sesuai trading plan.
          </li>
          <li>
            <strong>Evaluasi transaksi.</strong>
            Periksa apakah kerugian terjadi karena variasi
            normal sistem atau karena pelanggaran aturan.
          </li>
          <li>
            <strong>Periksa kondisi market.</strong>
            Pastikan strategi masih sesuai dengan kondisi
            market yang sedang terjadi.
          </li>
        </ul>

        <div class="note-box">
          <strong>Catatan penting:</strong>
          Batas drawdown bukan jaminan modal tidak akan mengalami
          kerugian lebih besar. Slippage, gap harga, volatilitas,
          dan kondisi eksekusi broker dapat memengaruhi hasil aktual.
        </div>

        <h2>11. MENGHUBUNGKAN DRAWDOWN DENGAN EVALUASI SISTEM</h2>

        <p>
          Pada materi pertama kita belajar mengukur kualitas
          sistem melalui expectancy. Pada materi kedua kita
          belajar mengukur penurunan modal melalui drawdown.
        </p>

        <p>
          Kedua ukuran tersebut harus dibaca secara bersamaan.
        </p>

        <p>Contoh:</p>

        <ul>
          <li>Sistem A memiliki expectancy positif, tetapi Max Drawdown sangat besar.</li>
          <li>Sistem B memiliki expectancy positif dengan Max Drawdown lebih kecil.</li>
        </ul>

        <p>
          Sistem B mungkin lebih mudah dikelola dari sisi
          penurunan modal, tetapi kita tetap perlu memeriksa
          jumlah transaksi, konsistensi hasil, biaya, dan
          kondisi pengujian sebelum mengambil kesimpulan.
        </p>

        <p>
          Dengan kata lain, sistem trading yang baik tidak
          hanya dinilai dari potensi keuntungan, tetapi juga
          dari risiko penurunan modal yang menyertainya.
        </p>

        <h2>12. KESIMPULAN</h2>

        <p>
          Pada materi kedua Level 5, kita sudah mempelajari
          cara mengukur penurunan modal dan memahami risiko
          kerugian beruntun.
        </p>

        <ul>
          <li>Drawdown mengukur penurunan modal dari titik tertinggi.</li>
          <li>Maximum Drawdown menunjukkan penurunan terbesar dalam periode pengamatan.</li>
          <li>Balance dan Equity memiliki perbedaan dalam pengukuran modal.</li>
          <li>Losing Streak adalah rangkaian transaksi loss secara berurutan.</li>
          <li>Risiko per transaksi memengaruhi besarnya penurunan modal.</li>
          <li>Semakin besar drawdown, semakin besar keuntungan yang dibutuhkan untuk pulih.</li>
        </ul>

        <p>
          Sekarang kita sudah memiliki dua kelompok informasi penting:
          kualitas hasil sistem melalui Expectancy dan tingkat
          penurunan modal melalui Drawdown.
        </p>

        <p>
          Selanjutnya, kita akan mempelajari Profit Factor untuk
          mengetahui perbandingan antara total keuntungan dan
          total kerugian yang dihasilkan oleh sistem trading.
        </p>

        <p>
          <strong>
            Trader profesional tidak hanya memikirkan berapa banyak
            keuntungan yang bisa didapatkan. Mereka juga memahami
            seberapa besar penurunan modal yang harus dikelola
            untuk menjalankan sistem tersebut.
          </strong>
        </p>
      `
    }

  ]
};
