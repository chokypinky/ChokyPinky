
/*
====================================================
 CHOKY PINKY
 LEVEL 12 - WEEKLY & DAILY CANDLE READING
====================================================

Fokus:
1. Membaca candle Weekly (W1).
2. Membaca candle Daily (D1).
3. Memahami arah, kekuatan, dan kelemahan market.
4. Membaca breakout, rejection, dan false breakout.
5. Menghubungkan Weekly, Daily, dan timeframe kecil.

Catatan:
Semua ilustrasi candle adalah contoh pembelajaran,
bukan data harga XAUUSD secara langsung.
====================================================
*/

// ================================================
// FUNGSI PEMBANTU
// ================================================

function section(title, content) {
  return `
    <div class="cp-section">
      <h3>${title}</h3>
      ${content}
    </div>
  `;
}

function tip(content) {
  return `
    <div class="cp-tip">
      <strong>💡 TIPS CHOKY PINKY</strong>
      <p>${content}</p>
    </div>
  `;
}

function note(content) {
  return `
    <div class="cp-note">
      <strong>Catatan penting:</strong>
      <p>${content}</p>
    </div>
  `;
}

function chart(title, candles, caption) {
  const width = 620;
  const height = 270;
  const chartTop = 35;
  const chartBottom = 210;
  const candleWidth = 24;
  const gap = 42;
  const startX = 75;

  const allPrices = candles.flatMap(c => [c.high, c.low]);
  const maxPrice = Math.max(...allPrices);
  const minPrice = Math.min(...allPrices);
  const range = maxPrice - minPrice || 1;

  const y = price =>
    chartBottom - ((price - minPrice) / range) * (chartBottom - chartTop);

  const candleElements = candles.map((c, i) => {
    const x = startX + i * gap;
    const isUp = c.close >= c.open;
    const color = isUp ? "#54c99a" : "#e47d82";
    const bodyTop = Math.min(y(c.open), y(c.close));
    const bodyHeight = Math.max(
      Math.abs(y(c.open) - y(c.close)),
      3
    );

    return `
      <line
        x1="${x}"
        y1="${y(c.high)}"
        x2="${x}"
        y2="${y(c.low)}"
        stroke="${color}"
        stroke-width="2"
      />
      <rect
        x="${x - candleWidth / 2}"
        y="${bodyTop}"
        width="${candleWidth}"
        height="${bodyHeight}"
        rx="2"
        fill="${color}"
      />
      <text
        x="${x}"
        y="235"
        text-anchor="middle"
        fill="#c5c8d0"
        font-size="11"
      >${c.label}</text>
    `;
  }).join("");

  const gridLines = [0, 1, 2, 3].map(i => {
    const lineY = chartTop + i * ((chartBottom - chartTop) / 3);

    return `
      <line
        x1="35"
        y1="${lineY}"
        x2="590"
        y2="${lineY}"
        stroke="#292e3a"
        stroke-dasharray="4 5"
      />
    `;
  }).join("");

  return `
    <div class="cp-chart-box">
      <h4>${title}</h4>
      <svg
        viewBox="0 0 ${width} ${height}"
        role="img"
        aria-label="${title}"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          width="${width}"
          height="${height}"
          rx="10"
          fill="#0e1118"
        />
        ${gridLines}
        ${candleElements}
        <text
          x="35"
          y="20"
          fill="#d7ad62"
          font-size="11"
        >ILUSTRASI CANDLE</text>
      </svg>
      <p class="cp-caption">${caption}</p>
      <div class="cp-legend">
        <span><i class="cp-green"></i> Candle naik</span>
        <span><i class="cp-red"></i> Candle turun</span>
      </div>
    </div>
  `;
}

function lessonContent(intro, sections, takeaway) {
  return `
    <div class="cp-lesson">
      <p class="cp-intro">${intro}</p>

      ${sections.join("")}

      <div class="cp-summary">
        <strong>RANGKUMAN CHOKY PINKY</strong>
        <p>${takeaway}</p>
      </div>
    </div>
  `;
}

// ================================================
// ILUSTRASI CANDLE
// ================================================

const weeklyExample = chart(
  "Contoh Pergerakan Candle Weekly",
  [
    { label: "M1", open: 100, high: 110, low: 95, close: 106 },
    { label: "M2", open: 106, high: 115, low: 103, close: 112 },
    { label: "M3", open: 112, high: 118, low: 105, close: 108 },
    { label: "M4", open: 108, high: 113, low: 99, close: 102 },
    { label: "M5", open: 102, high: 109, low: 98, close: 107 }
  ],
  "Setiap candle menggambarkan satu minggu. Bentuk candle menunjukkan perjalanan harga dari pembukaan sampai penutupan minggu."
);

const dailyExample = chart(
  "Contoh Pergerakan Candle Daily",
  [
    { label: "Sen", open: 100, high: 108, low: 98, close: 106 },
    { label: "Sel", open: 106, high: 111, low: 103, close: 109 },
    { label: "Rab", open: 109, high: 112, low: 101, close: 103 },
    { label: "Kam", open: 103, high: 107, low: 99, close: 105 },
    { label: "Jum", open: 105, high: 114, low: 104, close: 112 }
  ],
  "Setiap candle menggambarkan satu hari perdagangan. Perhatikan hubungan antara pembukaan, penutupan, dan panjang sumbu."
);

// ================================================
// LEVEL 12
// ================================================

export default {
  title: "Level 12 — Weekly & Daily Candle Reading Masterclass",

  description:
    "Belajar membaca cerita pergerakan XAUUSD melalui candle Weekly dan Daily. Kamu akan memahami arah market, kekuatan buyer dan seller, breakout, rejection, serta hubungan candle besar dan candle kecil.",

  lessons: [

    // ============================================
    // BAGIAN 1 - WEEKLY CANDLE
    // ============================================

    {
      title: "1. Mengenal Candle Weekly (W1)",

      content: lessonContent(
        "Sekarang kita naik satu tingkat. Kalau sebelumnya kamu membaca pergerakan harga dari candle kecil, sekarang kita belajar melihat gambaran market yang lebih besar. Inilah fungsi candle Weekly.",

        [
          section("Apa itu candle Weekly?", `
            <p>Candle Weekly atau W1 adalah satu candle yang menggambarkan pergerakan harga selama satu minggu perdagangan.</p>
            <p>Di dalam satu candle Weekly terdapat empat informasi:</p>
            <ul>
              <li><strong>Open:</strong> harga pembukaan minggu.</li>
              <li><strong>High:</strong> harga tertinggi minggu tersebut.</li>
              <li><strong>Low:</strong> harga terendah minggu tersebut.</li>
              <li><strong>Close:</strong> harga penutupan minggu.</li>
            </ul>
            <p>Jadi, satu candle Weekly sebenarnya merangkum perjalanan harga selama beberapa hari.</p>
          `),

          section("Kenapa Weekly penting?", `
            <p>Karena Weekly membantu kamu melihat gambaran besar.</p>
            <p>Misalnya, di timeframe kecil XAUUSD terlihat naik turun dengan cepat. Tetapi ketika dilihat di Weekly, ternyata harga masih bergerak di dalam satu area besar.</p>
            <p>Tanpa melihat Weekly, kamu bisa salah mengira gerakan kecil sebagai perubahan arah market yang besar.</p>
          `),

          weeklyExample,

          section("Apa yang harus kamu perhatikan?", `
            <ul>
              <li>Harga pembukaan minggu.</li>
              <li>Harga tertinggi dan terendah minggu.</li>
              <li>Posisi harga penutupan.</li>
              <li>Besar kecilnya badan candle.</li>
              <li>Panjang sumbu atas dan bawah.</li>
            </ul>
          `),

          tip("Jangan buru-buru mencari BUY atau SELL dari satu candle Weekly. Pertama, pahami dulu cerita besar yang sedang dibentuk market.")
        ],

        "Weekly adalah gambaran pergerakan harga selama satu minggu. Gunakan W1 untuk memahami kondisi besar sebelum turun membaca timeframe yang lebih kecil."
      )
    },

    {
      title: "2. Memahami Open, High, Low, dan Close Weekly",

      content: lessonContent(
        "Empat bagian ini adalah dasar membaca candle. Kalau kamu belum memahami OHLC, jangan buru-buru masuk ke pembahasan yang lebih jauh.",

        [
          section("1. Open — harga awal minggu", `
            <p>Open adalah harga ketika candle Weekly mulai terbentuk.</p>
            <p>Open bisa kamu jadikan patokan untuk melihat apakah harga sekarang berada di atas atau di bawah pembukaan minggu.</p>
          `),

          section("2. High — harga tertinggi minggu", `
            <p>High menunjukkan titik tertinggi yang sudah dicapai harga selama minggu berjalan.</p>
            <p>Area ini penting karena bisa menjadi area yang diperhatikan pelaku market.</p>
          `),

          section("3. Low — harga terendah minggu", `
            <p>Low menunjukkan titik terendah yang sudah dicapai harga selama minggu berjalan.</p>
            <p>Area ini juga bisa menjadi perhatian karena harga pernah mencapai titik tersebut.</p>
          `),

          section("4. Close — harga akhir minggu", `
            <p>Close adalah harga ketika candle Weekly selesai.</p>
            <p>Close penting karena menunjukkan posisi akhir harga setelah perjalanan selama satu minggu.</p>
            <p>Harga yang sempat naik tinggi tetapi ditutup jauh di bawah high memiliki cerita berbeda dengan harga yang ditutup dekat high.</p>
          `),

          note("Candle Weekly yang belum selesai masih bisa berubah. High, low, close, bahkan warna candle dapat berubah sebelum minggu berakhir."),

          section("Contoh sederhana", `
            <p>Misalnya XAUUSD membuka minggu di 2.650, naik sampai 2.690, turun sampai 2.635, lalu ditutup di 2.680.</p>
            <p>Artinya harga berakhir di atas Open. Buyer berhasil membawa harga naik secara keseluruhan, tetapi selama perjalanan seller juga sempat menekan harga.</p>
            <p>Jangan hanya melihat warna candle. Lihat juga perjalanan harganya.</p>
          `),

          tip("Warna candle hanya menunjukkan hubungan Open dan Close. Cerita lengkapnya ada pada badan candle, sumbu, dan posisi penutupan.")
        ],

        "OHLC adalah empat informasi utama candle. Open menunjukkan awal, High dan Low menunjukkan batas perjalanan, sedangkan Close menunjukkan posisi akhir."
      )
    },

    {
      title: "3. Cara Membaca Badan Candle Weekly",

      content: lessonContent(
        "Badan candle atau body menunjukkan jarak antara Open dan Close. Dari bagian ini kamu bisa mulai membaca seberapa besar pergerakan bersih harga selama satu minggu.",

        [
          section("Body besar", `
            <p>Body besar berarti jarak Open dan Close cukup jauh.</p>
            <p>Jika candle bullish memiliki body besar, harga berhasil ditutup jauh di atas pembukaan.</p>
            <p>Jika candle bearish memiliki body besar, harga berhasil ditutup jauh di bawah pembukaan.</p>
            <p>Ini menunjukkan dorongan harga yang kuat selama periode tersebut, tetapi bukan jaminan pergerakan akan berlanjut.</p>
          `),

          section("Body kecil", `
            <p>Body kecil menunjukkan jarak Open dan Close tidak terlalu jauh.</p>
            <p>Harga mungkin sudah bergerak naik dan turun, tetapi akhirnya ditutup dekat dengan harga pembukaan.</p>
            <p>Ini bisa menunjukkan keraguan atau keseimbangan sementara antara buyer dan seller.</p>
          `),

          section("Jangan salah membaca body", `
            <p>Body besar bukan berarti market pasti terus naik atau turun.</p>
            <p>Body kecil juga bukan berarti market pasti akan berbalik arah.</p>
            <p>Kamu tetap harus melihat lokasi candle terbentuk. Body besar setelah harga menembus resistance berbeda maknanya dengan body besar yang muncul tepat di area resistance besar.</p>
          `),

          tip("Baca ukuran body bersama lokasi candle. Jangan menilai kekuatan market hanya dari besar kecilnya badan candle.")
        ],

        "Body menunjukkan jarak Open dan Close. Body besar menandakan pergerakan bersih yang lebih jauh, sedangkan body kecil menunjukkan penutupan dekat pembukaan."
      )
    },

    {
      title: "4. Cara Membaca Sumbu Atas dan Bawah Weekly",

      content: lessonContent(
        "Sumbu atau wick sering memberikan petunjuk penting. Dari sini kamu bisa melihat bahwa harga pernah bergerak ke suatu area, tetapi tidak mampu bertahan sampai penutupan.",

        [
          section("Sumbu atas panjang", `
            <p>Sumbu atas panjang berarti harga sempat naik cukup tinggi, tetapi kemudian turun kembali sebelum candle ditutup.</p>
            <p>Hal ini bisa menunjukkan adanya tekanan jual di area atas.</p>
            <p>Namun, satu sumbu saja belum cukup untuk menyimpulkan bahwa market pasti akan turun.</p>
          `),

          section("Sumbu bawah panjang", `
            <p>Sumbu bawah panjang berarti harga sempat turun cukup jauh, tetapi kemudian naik kembali sebelum candle ditutup.</p>
            <p>Hal ini bisa menunjukkan adanya respons beli di area bawah.</p>
            <p>Tetap perhatikan candle berikutnya dan kondisi struktur market.</p>
          `),

          section("Dua sumbu panjang", `
            <p>Jika sumbu atas dan bawah sama-sama panjang, berarti harga mengalami pergerakan naik dan turun yang cukup jauh.</p>
            <p>Namun, posisi Open dan Close tetap perlu diperhatikan untuk memahami hasil akhirnya.</p>
          `),

          note("Sumbu candle tidak membuktikan siapa pelaku transaksi atau alasan pasti di balik pergerakan harga. Sumbu hanya menunjukkan perjalanan harga."),

          tip("Kalau melihat wick panjang, jangan langsung melawan arah candle. Tunggu bukti tambahan dari pergerakan harga berikutnya.")
        ],

        "Wick menunjukkan area yang sempat disentuh harga tetapi tidak dipertahankan sampai penutupan. Gunakan sebagai petunjuk, bukan sinyal pasti."
      )
    },

    {
      title: "5. Mengenal Weekly Open",

      content: lessonContent(
        "Weekly Open adalah salah satu garis yang perlu kamu tandai ketika mulai membaca market setiap minggu.",

        [
          section("Apa itu Weekly Open?", `
            <p>Weekly Open adalah harga pembukaan candle Weekly.</p>
            <p>Garis ini menjadi patokan untuk melihat posisi harga saat ini dibandingkan awal minggu.</p>
          `),

          section("Jika harga berada di atas Weekly Open", `
            <p>Artinya harga sekarang berada lebih tinggi daripada pembukaan minggu.</p>
            <p>Kondisi ini menunjukkan hasil pergerakan sementara berada di atas Open. Tetapi belum otomatis berarti buyer menguasai market sepenuhnya.</p>
          `),

          section("Jika harga berada di bawah Weekly Open", `
            <p>Artinya harga sekarang berada lebih rendah daripada pembukaan minggu.</p>
            <p>Kondisi ini menunjukkan hasil pergerakan sementara berada di bawah Open. Tetapi belum otomatis berarti seller akan terus menang.</p>
          `),

          section("Cara menggunakannya", `
            <ol>
              <li>Buka chart XAUUSD timeframe W1.</li>
              <li>Tandai harga Open minggu berjalan.</li>
              <li>Perhatikan posisi harga sekarang.</li>
              <li>Lihat apakah harga mampu bertahan di atas atau di bawahnya.</li>
              <li>Bandingkan dengan struktur market dan area penting.</li>
            </ol>
          `),

          tip("Weekly Open adalah patokan, bukan garis ajaib. Jangan BUY hanya karena harga di atasnya dan jangan SELL hanya karena harga di bawahnya.")
        ],

        "Weekly Open membantu membaca posisi harga terhadap pembukaan minggu. Gunakan bersama struktur dan area harga lainnya."
      )
    },

    {
      title: "6. Mengenal Previous Week High dan Low",

      content: lessonContent(
        "Sekarang kita belajar menandai batas pergerakan minggu sebelumnya. Dua area ini sering menjadi perhatian ketika harga kembali mendekatinya.",

        [
          section("Apa itu PWH dan PWL?", `
            <ul>
              <li><strong>PWH (Previous Week High):</strong> harga tertinggi minggu sebelumnya.</li>
              <li><strong>PWL (Previous Week Low):</strong> harga terendah minggu sebelumnya.</li>
            </ul>
            <p>Kedua area ini menunjukkan batas atas dan batas bawah pergerakan minggu sebelumnya.</p>
          `),

          section("Kenapa area ini penting?", `
            <p>Karena harga bisa kembali menguji area tersebut.</p>
            <p>Ketika harga mendekati PWH, kamu perlu melihat apakah harga mampu menembus dan bertahan di atasnya atau justru kembali turun.</p>
            <p>Hal yang sama berlaku ketika harga mendekati PWL.</p>
          `),

          section("Cara menandai", `
            <ol>
              <li>Buka chart XAUUSD timeframe W1.</li>
              <li>Lihat candle minggu yang sudah selesai.</li>
              <li>Tarik garis horizontal pada High minggu tersebut.</li>
              <li>Tarik garis horizontal pada Low minggu tersebut.</li>
              <li>Gunakan kedua garis sebagai area pengamatan minggu berikutnya.</li>
            </ol>
          `),

          note("PWH dan PWL bukan jaminan harga akan berbalik. Harga bisa menembus, menolak, atau bergerak bolak-balik di sekitar area tersebut."),

          tip("Tandai High dan Low minggu sebelumnya sebelum sibuk mencari peluang. Dengan begitu kamu tahu harga sedang berada di mana.")
        ],

        "PWH dan PWL adalah High dan Low minggu sebelumnya. Keduanya membantu kamu mengenali batas pergerakan yang perlu diamati."
      )
    },

    {
      title: "7. Membaca Arah Market Weekly",

      content: lessonContent(
        "Setelah memahami bentuk candle, sekarang kita mulai membaca arah market. Tujuannya bukan menebak masa depan, tetapi memahami kondisi yang sedang terjadi.",

        [
          section("Weekly bullish", `
            <p>Market terlihat memiliki kecenderungan naik ketika harga membentuk rangkaian Higher High dan Higher Low.</p>
            <ul>
              <li><strong>Higher High (HH):</strong> puncak baru lebih tinggi dari puncak sebelumnya.</li>
              <li><strong>Higher Low (HL):</strong> lembah baru lebih tinggi dari lembah sebelumnya.</li>
            </ul>
            <p>Jika struktur ini masih terjaga, kecenderungan naik masih terlihat.</p>
          `),

          section("Weekly bearish", `
            <p>Market terlihat memiliki kecenderungan turun ketika harga membentuk rangkaian Lower High dan Lower Low.</p>
            <ul>
              <li><strong>Lower High (LH):</strong> puncak baru lebih rendah dari puncak sebelumnya.</li>
              <li><strong>Lower Low (LL):</strong> lembah baru lebih rendah dari lembah sebelumnya.</li>
            </ul>
            <p>Jika struktur ini masih terjaga, kecenderungan turun masih terlihat.</p>
          `),

          section("Weekly sideways", `
            <p>Market sideways terjadi ketika harga bergerak di antara batas atas dan batas bawah tanpa membentuk arah yang jelas.</p>
            <p>Dalam kondisi ini, jangan memaksakan kesimpulan bahwa market sedang bullish atau bearish.</p>
          `),

          section("Cara membaca dengan benar", `
            <p>Jangan hanya melihat satu candle. Perhatikan beberapa candle sebelumnya dan hubungan antara puncak serta lembah harga.</p>
          `),

          tip("Arah market dibaca dari struktur harga, bukan dari warna satu candle.")
        ],

        "Weekly bullish ditandai struktur HH dan HL. Weekly bearish ditandai LH dan LL. Jika harga bergerak dalam batas yang sama, market bisa sedang sideways."
      )
    },

    {
      title: "8. Membaca Monday Range",

      content: lessonContent(
        "Monday Range adalah area tertinggi dan terendah yang terbentuk pada hari Senin. Area ini bisa digunakan sebagai batas pengamatan untuk hari-hari berikutnya.",

        [
          section("Apa itu Monday Range?", `
            <p>Monday Range adalah jarak antara High dan Low pada hari Senin.</p>
            <p>Contoh: XAUUSD pada hari Senin memiliki High 2.670 dan Low 2.640.</p>
            <p>Berarti area Monday Range berada di antara 2.640 sampai 2.670.</p>
          `),

          section("Apa yang perlu diamati?", `
            <ul>
              <li>Apakah harga masih bergerak di dalam range?</li>
              <li>Apakah harga mencoba menembus High Senin?</li>
              <li>Apakah harga mencoba menembus Low Senin?</li>
              <li>Apakah setelah menembus harga mampu bertahan di luar range?</li>
            </ul>
          `),

          section("Contoh pembacaan", `
            <p>Jika Selasa harga menembus High Senin, jangan langsung menyimpulkan harga akan terus naik.</p>
            <p>Lihat apakah harga mampu bertahan di atas High tersebut atau justru kembali masuk ke dalam range.</p>
          `),

          note("Monday Range adalah alat bantu pengamatan, bukan pola yang wajib menghasilkan breakout setiap minggu."),

          tip("Tandai High dan Low hari Senin. Setelah itu biarkan market menunjukkan apakah area tersebut akan ditembus atau dipertahankan.")
        ],

        "Monday Range adalah High dan Low hari Senin. Gunakan sebagai batas pengamatan, bukan sebagai kepastian arah market."
      )
    },

    {
      title: "9. Membaca Pergerakan Selasa dan Rabu",

      content: lessonContent(
        "Banyak trader memperhatikan pergerakan Selasa dan Rabu untuk melihat apakah range awal minggu mulai berkembang. Tetapi jangan menganggap hari tertentu selalu menghasilkan pola yang sama.",

        [
          section("Apa yang biasanya diamati pada Selasa?", `
            <p>Perhatikan apakah harga mulai bergerak menjauh dari range Senin.</p>
            <p>Harga bisa mencoba menembus High atau Low Senin, atau tetap bergerak di dalam area tersebut.</p>
          `),

          section("Apa yang biasanya diamati pada Rabu?", `
            <p>Perhatikan apakah pergerakan yang sudah terjadi sebelumnya mendapatkan kelanjutan atau justru gagal bertahan.</p>
            <p>Misalnya, harga menembus High Senin pada Selasa. Pada Rabu, lihat apakah harga tetap bertahan di atas area tersebut.</p>
          `),

          section("Jangan hafalkan nama hari", `
            <p>Tidak ada aturan bahwa Selasa harus breakout atau Rabu harus melakukan fakeout.</p>
            <p>Setiap minggu memiliki kondisi berbeda. Berita ekonomi, volatilitas, likuiditas, dan struktur market bisa memengaruhi pergerakan.</p>
          `),

          tip("Jangan trading berdasarkan kalender hari. Trading berdasarkan bukti yang benar-benar terlihat pada chart.")
        ],

        "Selasa dan Rabu bisa menjadi waktu pengamatan perkembangan range awal minggu. Namun, tidak ada pola harian yang pasti berulang."
      )
    },

    {
      title: "10. Memahami Liquidity Sweep Weekly",

      content: lessonContent(
        "Sekarang kita masuk ke istilah yang sering kamu dengar: liquidity sweep. Kita bahas dengan sederhana supaya kamu tidak salah mengartikan setiap wick sebagai manipulasi.",

        [
          section("Apa itu liquidity sweep?", `
            <p>Liquidity sweep adalah istilah yang digunakan trader untuk menggambarkan kondisi ketika harga melewati area penting, seperti High atau Low sebelumnya, lalu kembali masuk ke area tersebut.</p>
            <p>Contohnya, harga melewati PWH tetapi kemudian ditutup kembali di bawah PWH.</p>
          `),

          section("Apa yang perlu diperhatikan?", `
            <ul>
              <li>Area High atau Low mana yang dilewati?</li>
              <li>Apakah harga kembali masuk ke area sebelumnya?</li>
              <li>Apakah ada penolakan harga yang terlihat?</li>
              <li>Apakah struktur timeframe kecil ikut berubah?</li>
            </ul>
          `),

          section("Contoh sederhana", `
            <p>XAUUSD memiliki PWH di 2.700.</p>
            <p>Harga naik sampai 2.710, kemudian turun dan candle kembali ditutup di bawah 2.700.</p>
            <p>Ini bisa menjadi petunjuk bahwa breakout di atas PWH belum berhasil dipertahankan.</p>
          `),

          note("Kita tidak bisa memastikan alasan setiap pergerakan hanya dari candle. Istilah liquidity sweep adalah cara trader membaca perilaku harga, bukan bukti pasti adanya manipulasi."),

          tip("Jangan langsung SELL ketika High sebelumnya ditembus. Tunggu harga menunjukkan apakah area itu benar-benar ditolak.")
        ],

        "Liquidity sweep menggambarkan harga yang melewati area penting lalu kembali masuk. Tetap butuh konfirmasi sebelum mengambil keputusan."
      )
    },

    {
      title: "11. Membedakan Breakout dan False Breakout Weekly",

      content: lessonContent(
        "Tidak semua penembusan area penting akan berlanjut. Ada breakout yang berhasil, ada juga false breakout. Di sini kita belajar membedakannya.",

        [
          section("Breakout yang bertahan", `
            <p>Breakout terlihat lebih meyakinkan ketika harga menembus area penting, mampu bertahan di luar area tersebut, dan menunjukkan kelanjutan pergerakan.</p>
            <p>Perhatikan posisi penutupan candle, reaksi saat harga menguji ulang area, dan struktur setelah penembusan.</p>
          `),

          section("False breakout", `
            <p>False breakout terjadi ketika harga sempat menembus area, tetapi gagal bertahan dan kembali masuk ke area sebelumnya.</p>
            <p>Contohnya, harga menembus PWH tetapi kemudian ditutup kembali di bawah PWH.</p>
          `),

          section("Apa yang perlu diperiksa?", `
            <ol>
              <li>Apakah candle benar-benar ditutup di luar area?</li>
              <li>Apakah harga mampu bertahan di luar area?</li>
              <li>Apakah ada retest yang berhasil?</li>
              <li>Apakah struktur harga mendukung arah breakout?</li>
            </ol>
          `),

          note("Satu candle yang menembus area belum tentu cukup untuk memastikan breakout valid. Kondisi market dan timeframe yang digunakan tetap penting."),

          tip("Jangan mengejar harga hanya karena melihat candle menembus High atau Low. Lihat dulu apakah harga mampu mempertahankan area tersebut.")
        ],

        "Breakout perlu dilihat dari kemampuan harga bertahan di luar area. False breakout terjadi ketika penembusan gagal dipertahankan."
      )
    },

    {
      title: "12. Membaca Penutupan Candle Weekly",

      content: lessonContent(
        "Penutupan candle Weekly sangat penting karena di situlah kita bisa melihat hasil akhir pergerakan selama satu minggu.",

        [
          section("Close dekat High", `
            <p>Jika candle ditutup dekat High, berarti harga berhasil mempertahankan sebagian besar kenaikannya sampai akhir minggu.</p>
            <p>Ini bisa menunjukkan tekanan beli yang kuat selama periode tersebut.</p>
          `),

          section("Close dekat Low", `
            <p>Jika candle ditutup dekat Low, berarti harga berhasil mempertahankan sebagian besar penurunannya sampai akhir minggu.</p>
            <p>Ini bisa menunjukkan tekanan jual yang kuat selama periode tersebut.</p>
          `),

          section("Close di tengah range", `
            <p>Jika harga ditutup di sekitar tengah range, hasil akhir pergerakan tidak terlalu dekat dengan batas atas atau batas bawah.</p>
            <p>Kamu perlu melihat body, wick, dan struktur sebelumnya untuk memahami konteksnya.</p>
          `),

          section("Kenapa tidak boleh terburu-buru?", `
            <p>Candle Weekly yang masih berjalan belum memiliki penutupan final.</p>
            <p>Harga bisa berubah sebelum minggu berakhir. Karena itu, jangan memperlakukan candle yang belum selesai seolah-olah sudah menjadi candle final.</p>
          `),

          tip("Kalau ingin menilai hasil minggu, tunggu candle Weekly selesai. Jangan mengambil kesimpulan final dari candle yang masih berjalan.")
        ],

        "Penutupan Weekly menunjukkan posisi akhir harga selama minggu tersebut. Close dekat High, Low, atau tengah range memberikan informasi yang berbeda."
      )
    },

    {
      title: "13. Menghubungkan Weekly dengan Daily",

      content: lessonContent(
        "Weekly memberikan gambaran besar. Daily membantu kamu memahami bagaimana perjalanan harga berlangsung dari hari ke hari.",

        [
          section("Tugas Weekly", `
            <p>Weekly digunakan untuk melihat arah dan struktur besar.</p>
            <p>Contohnya, apakah XAUUSD sedang membentuk Higher High dan Higher Low, Lower High dan Lower Low, atau sideways.</p>
          `),

          section("Tugas Daily", `
            <p>Daily digunakan untuk melihat pergerakan harian di dalam gambaran Weekly tersebut.</p>
            <p>Daily membantu kamu melihat apakah harga sedang melanjutkan arah Weekly, melakukan koreksi, atau bergerak berlawanan sementara.</p>
          `),

          section("Contoh sederhana", `
            <p>Weekly XAUUSD masih menunjukkan struktur naik.</p>
            <p>Namun, Daily sedang membentuk beberapa candle turun.</p>
            <p>Apakah berarti Weekly langsung berubah bearish? Belum tentu.</p>
            <p>Bisa saja Daily sedang mengalami koreksi di dalam struktur Weekly yang masih naik.</p>
          `),

          tip("Jangan menganggap penurunan Daily otomatis membatalkan arah Weekly. Periksa apakah struktur besar benar-benar berubah.")
        ],

        "Weekly membaca gambaran besar, sedangkan Daily membaca perjalanan harian di dalam gambaran tersebut."
      )
    },

    {
      title: "14. Menghubungkan Weekly, Daily, dan H4",

      content: lessonContent(
        "Sekarang kita susun cara membaca beberapa timeframe supaya kamu tidak bingung ketika melihat arah yang berbeda.",

        [
          section("Weekly — gambaran besar", `
            <p>Lihat struktur utama, area High dan Low penting, serta posisi harga terhadap Weekly Open.</p>
          `),

          section("Daily — kondisi harian", `
            <p>Lihat apakah harga sedang melanjutkan arah Weekly, melakukan koreksi, atau bergerak dalam range.</p>
          `),

          section("H4 — detail pergerakan", `
            <p>H4 membantu kamu melihat perubahan struktur yang lebih kecil dan reaksi harga pada area penting.</p>
          `),

          section("Contoh pembacaan", `
            <p>Misalnya:</p>
            <ul>
              <li>Weekly masih menunjukkan struktur naik.</li>
              <li>Daily sedang turun menuju area support.</li>
              <li>H4 mulai menunjukkan bahwa tekanan jual melemah.</li>
            </ul>
            <p>Ini belum menjadi sinyal BUY otomatis. Tetapi kamu sudah memiliki alasan untuk mengamati apakah buyer mulai merespons area tersebut.</p>
          `),

          note("Timeframe kecil tidak selalu harus searah dengan timeframe besar. Perbedaan arah bisa menunjukkan koreksi, konsolidasi, atau perubahan struktur."),

          tip("Baca dari besar ke kecil. Jangan mulai dari H4 lalu memaksakan kesimpulan untuk Weekly.")
        ],

        "Weekly untuk konteks besar, Daily untuk kondisi harian, dan H4 untuk melihat detail pergerakan. Semua harus dibaca bersama."
      )
    },

    {
      title: "15. Studi Kasus Membaca Satu Minggu XAUUSD",

      content: lessonContent(
        "Sekarang kita gabungkan pelajaran Weekly. Anggap ini contoh simulasi supaya kamu tahu bagaimana membaca market dari awal sampai akhir minggu.",

        [
          section("Kondisi awal", `
            <p>Misalnya minggu sebelumnya XAUUSD memiliki:</p>
            <ul>
              <li>PWH: 2.700.</li>
              <li>PWL: 2.650.</li>
              <li>Weekly Open minggu baru: 2.680.</li>
            </ul>
            <p>Harga saat ini masih berada di antara PWH dan PWL.</p>
          `),

          section("Perjalanan minggu", `
            <p><strong>Senin:</strong> harga bergerak di antara 2.670 sampai 2.690. Terbentuk range awal.</p>
            <p><strong>Selasa:</strong> harga menembus 2.690 dan bergerak naik mendekati 2.700.</p>
            <p><strong>Rabu:</strong> harga sempat melewati 2.700, tetapi kemudian kembali ke bawah area tersebut.</p>
            <p><strong>Kamis:</strong> harga bergerak turun dan mulai membentuk tekanan jual.</p>
            <p><strong>Jumat:</strong> harga menutup minggu di bawah 2.700.</p>
          `),

          section("Bagaimana membacanya?", `
            <p>Harga sempat menembus PWH, tetapi gagal mempertahankan posisi di atasnya.</p>
            <p>Ini membuat breakout perlu dipertanyakan. Kita kemudian melihat apakah Daily dan H4 menunjukkan perubahan struktur yang mendukung penurunan.</p>
            <p>Kita tidak langsung menyimpulkan bahwa minggu berikutnya pasti turun. Kita hanya mencatat bahwa penembusan PWH belum berhasil dipertahankan.</p>
          `),

          tip("Tugas kita bukan menebak candle berikutnya. Tugas kita membaca apa yang sudah terjadi dan menunggu bukti berikutnya.")
        ],

        "Weekly dibaca melalui rangkaian pergerakan, bukan satu candle saja. Catat area penting, amati penembusan, lalu periksa hasil penutupan."
      )
    },

    // ============================================
    // BAGIAN 2 - DAILY CANDLE
    // ============================================

    {
      title: "16. Mengenal Candle Daily (D1)",

      content: lessonContent(
        "Sekarang kita masuk ke Daily. Kalau Weekly menceritakan perjalanan satu minggu, Daily menceritakan perjalanan harga dalam satu hari perdagangan.",

        [
          section("Apa itu candle Daily?", `
            <p>Candle Daily atau D1 adalah satu candle yang menggambarkan pergerakan harga selama satu hari perdagangan.</p>
            <p>Di dalamnya terdapat Open, High, Low, dan Close.</p>
          `),

          section("Kenapa Daily penting?", `
            <p>Daily membantu kamu melihat kondisi market dengan lebih detail dibandingkan Weekly.</p>
            <p>Kamu bisa melihat apakah harga sedang naik, turun, melakukan koreksi, atau bergerak sideways dari hari ke hari.</p>
          `),

          dailyExample,

          section("Apa yang perlu dilihat?", `
            <ul>
              <li>Open harian.</li>
              <li>High dan Low harian.</li>
              <li>Close harian.</li>
              <li>Bentuk body dan wick.</li>
              <li>Hubungan candle sekarang dengan candle sebelumnya.</li>
            </ul>
          `),

          note("Waktu pembukaan dan penutupan candle Daily dapat berbeda antarbroker karena pengaturan waktu server masing-masing."),

          tip("Gunakan Daily untuk memahami cerita hari ini. Jangan hanya melihat candle terakhir tanpa membaca candle sebelumnya.")
        ],

        "Daily menggambarkan perjalanan harga satu hari. Gunakan D1 untuk membaca kondisi harian dengan lebih detail."
      )
    },

    {
      title: "17. Memahami Daily Open",

      content: lessonContent(
        "Daily Open adalah harga pembukaan candle harian. Garis ini bisa membantu kamu memahami posisi harga saat ini dibandingkan awal hari.",

        [
          section("Apa itu Daily Open?", `
            <p>Daily Open adalah harga ketika candle Daily mulai terbentuk.</p>
            <p>Harga di atas Daily Open berarti berada lebih tinggi dari pembukaan hari tersebut. Harga di bawahnya berarti berada lebih rendah.</p>
          `),

          section("Harga di atas Daily Open", `
            <p>Ini menunjukkan harga sedang berada di atas pembukaan harian.</p>
            <p>Tetapi belum tentu buyer menguasai seluruh pergerakan hari itu. Harga masih bisa turun kembali.</p>
          `),

          section("Harga di bawah Daily Open", `
            <p>Ini menunjukkan harga sedang berada di bawah pembukaan harian.</p>
            <p>Tetapi belum tentu seller akan terus menguasai market.</p>
          `),

          section("Cara menggunakannya", `
            <ol>
              <li>Tandai harga pembukaan hari.</li>
              <li>Perhatikan posisi harga sekarang.</li>
              <li>Lihat apakah harga bertahan atau berulang kali menembus Daily Open.</li>
              <li>Bandingkan dengan struktur dan area penting.</li>
            </ol>
          `),

          tip("Daily Open membantu membaca posisi harga, bukan menentukan BUY atau SELL sendirian.")
        ],

        "Daily Open menjadi patokan pembukaan hari. Gunakan untuk membaca posisi harga bersama struktur market."
      )
    },

    {
      title: "18. Membaca High dan Low Harian",

      content: lessonContent(
        "High dan Low harian menunjukkan batas pergerakan yang sudah dicapai harga dalam satu hari.",

        [
          section("Daily High", `
            <p>Daily High adalah harga tertinggi yang sudah dicapai selama hari tersebut.</p>
            <p>Area ini bisa menjadi perhatian ketika harga kembali mendekatinya atau mencoba menembusnya.</p>
          `),

          section("Daily Low", `
            <p>Daily Low adalah harga terendah yang sudah dicapai selama hari tersebut.</p>
            <p>Area ini juga penting untuk diamati ketika harga kembali mengujinya.</p>
          `),

          section("Contoh XAUUSD", `
            <p>Misalnya XAUUSD hari ini memiliki:</p>
            <ul>
              <li>Open: 2.680.</li>
              <li>High: 2.700.</li>
              <li>Low: 2.665.</li>
              <li>Harga sekarang: 2.690.</li>
            </ul>
            <p>Artinya harga sudah bergerak dalam rentang 2.665 sampai 2.700 dan sekarang berada di antara kedua batas tersebut.</p>
          `),

          section("Apa yang harus dilakukan?", `
            <p>Tandai kedua batas tersebut. Setelah itu amati bagaimana harga bereaksi ketika mendekati High atau Low.</p>
          `),

          tip("Jangan menganggap Daily High pasti menjadi resistance dan Daily Low pasti menjadi support. Lihat reaksi harga terlebih dahulu.")
        ],

        "Daily High dan Low menunjukkan batas perjalanan harga harian. Keduanya menjadi area pengamatan, bukan batas yang pasti menahan harga."
      )
    },

    {
      title: "19. Membaca Body Candle Daily",

      content: lessonContent(
        "Body Daily membantu kamu melihat hasil pergerakan harga dalam satu hari. Kita tidak hanya melihat warna candle, tetapi juga ukuran badannya.",

        [
          section("Body bullish besar", `
            <p>Harga ditutup jauh di atas Open.</p>
            <p>Ini menunjukkan dorongan naik yang kuat selama periode tersebut.</p>
          `),

          section("Body bearish besar", `
            <p>Harga ditutup jauh di bawah Open.</p>
            <p>Ini menunjukkan dorongan turun yang kuat selama periode tersebut.</p>
          `),

          section("Body kecil", `
            <p>Harga ditutup dekat dengan Open.</p>
            <p>Market bisa sedang mengalami keraguan atau keseimbangan sementara.</p>
          `),

          section("Bandingkan dengan candle sebelumnya", `
            <p>Body besar akan lebih bermakna jika dibandingkan dengan ukuran candle sebelumnya.</p>
            <p>Misalnya, candle hari ini jauh lebih besar daripada beberapa candle sebelumnya. Ini menunjukkan aktivitas harga yang meningkat, tetapi penyebab dan kelanjutannya tetap perlu diperiksa.</p>
          `),

          tip("Jangan hanya bertanya candle hari ini hijau atau merah. Tanyakan juga: seberapa jauh harga berhasil bergerak?")
        ],

        "Body menunjukkan jarak Open dan Close. Bandingkan ukuran body dengan candle sebelumnya untuk memahami perubahan aktivitas harga."
      )
    },

    {
      title: "20. Membaca Wick Candle Daily",

      content: lessonContent(
        "Wick Daily menunjukkan harga yang sempat dicapai tetapi tidak dipertahankan sampai penutupan hari.",

        [
          section("Wick atas panjang", `
            <p>Harga sempat naik, tetapi kemudian turun kembali.</p>
            <p>Ini bisa menunjukkan penolakan atau tekanan jual di area atas.</p>
          `),

          section("Wick bawah panjang", `
            <p>Harga sempat turun, tetapi kemudian naik kembali.</p>
            <p>Ini bisa menunjukkan respons beli di area bawah.</p>
          `),

          section("Wick dan lokasi harga", `
            <p>Wick panjang di area resistance besar bisa memberikan petunjuk berbeda dibandingkan wick panjang di tengah range.</p>
            <p>Karena itu, lokasi candle sama pentingnya dengan bentuk candle.</p>
          `),

          section("Jangan buru-buru menyimpulkan", `
            <p>Wick panjang bukan jaminan pembalikan arah.</p>
            <p>Perhatikan candle setelahnya. Apakah harga benar-benar bergerak berlawanan atau kembali melanjutkan arah sebelumnya?</p>
          `),

          tip("Wick adalah petunjuk bahwa harga pernah ditolak atau tidak bertahan di suatu area. Tunggu pergerakan berikutnya untuk memperkuat pembacaan.")
        ],

        "Wick menunjukkan perjalanan harga yang tidak dipertahankan sampai penutupan. Baca bersama lokasi dan struktur market."
      )
    },

    {
      title: "21. Mengenal Daily Bullish, Bearish, dan Sideways",

      content: lessonContent(
        "Sekarang kamu akan belajar membedakan tiga kondisi utama market pada timeframe Daily.",

        [
          section("Daily bullish", `
            <p>Daily cenderung bullish ketika harga membentuk Higher High dan Higher Low.</p>
            <p>Artinya puncak dan lembah harga bergerak semakin tinggi.</p>
          `),

          section("Daily bearish", `
            <p>Daily cenderung bearish ketika harga membentuk Lower High dan Lower Low.</p>
            <p>Artinya puncak dan lembah harga bergerak semakin rendah.</p>
          `),

          section("Daily sideways", `
            <p>Daily sideways terjadi ketika harga bergerak bolak-balik dalam batas tertentu.</p>
            <p>Harga belum menunjukkan rangkaian puncak dan lembah yang jelas ke satu arah.</p>
          `),

          section("Cara membedakan", `
            <p>Lihat beberapa puncak dan lembah terakhir. Jangan hanya menggunakan satu candle untuk menentukan kondisi market.</p>
          `),

          tip("Kalau arah market belum jelas, tidak perlu memaksakan analisis. Mengakui market sedang sideways jauh lebih baik daripada memaksakan arah.")
        ],

        "Bullish berarti struktur cenderung naik, bearish berarti cenderung turun, dan sideways berarti harga bergerak dalam batas tertentu."
      )
    },

    {
      title: "22. Memahami Hubungan Candle Hari Ini dan Kemarin",

      content: lessonContent(
        "Candle hari ini tidak boleh dibaca sendirian. Kamu perlu membandingkannya dengan candle sebelumnya untuk memahami perubahan pergerakan.",

        [
          section("Hari ini lebih tinggi dari kemarin", `
            <p>Perhatikan apakah High hari ini melewati High kemarin.</p>
            <p>Jika iya, harga berhasil mencapai area yang lebih tinggi. Namun, lihat juga apakah penutupan mampu bertahan di atas area tersebut.</p>
          `),

          section("Hari ini lebih rendah dari kemarin", `
            <p>Perhatikan apakah Low hari ini melewati Low kemarin.</p>
            <p>Jika iya, harga berhasil mencapai area yang lebih rendah. Tetapi tetap periksa hasil penutupannya.</p>
          `),

          section("Candle hari ini berada di dalam candle kemarin", `
            <p>Jika High hari ini lebih rendah dari High kemarin dan Low hari ini lebih tinggi dari Low kemarin, pergerakan hari ini berada di dalam range kemarin.</p>
            <p>Kondisi ini sering disebut inside bar jika bentuk candle memenuhi syarat tersebut.</p>
          `),

          section("Kenapa perbandingan ini penting?", `
            <p>Karena kamu bisa melihat apakah range harga sedang melebar, mengecil, atau bergerak di area yang sama.</p>
          `),

          tip("Bandingkan High, Low, dan Close hari ini dengan kemarin. Dari situ kamu bisa melihat apakah pergerakan sedang berkembang atau mengecil.")
        ],

        "Membandingkan candle hari ini dengan kemarin membantu membaca perkembangan range dan posisi harga."
      )
    },

    {
      title: "23. Mengenal Previous Day High dan Low",

      content: lessonContent(
        "Previous Day High dan Low adalah batas pergerakan hari sebelumnya. Area ini sering dipakai trader sebagai titik pengamatan.",

        [
          section("Apa itu PDH dan PDL?", `
            <ul>
              <li><strong>PDH:</strong> Previous Day High, yaitu High hari sebelumnya.</li>
              <li><strong>PDL:</strong> Previous Day Low, yaitu Low hari sebelumnya.</li>
            </ul>
          `),

          section("Kenapa perlu ditandai?", `
            <p>Harga bisa kembali menguji area tersebut.</p>
            <p>Ketika harga melewati PDH atau PDL, amati apakah harga mampu bertahan di luar area atau kembali masuk.</p>
          `),

          section("Cara menandai", `
            <ol>
              <li>Buka chart XAUUSD D1.</li>
              <li>Pilih candle hari sebelumnya yang sudah selesai.</li>
              <li>Tarik garis pada High candle.</li>
              <li>Tarik garis pada Low candle.</li>
              <li>Gunakan garis tersebut untuk mengamati pergerakan hari ini.</li>
            </ol>
          `),

          note("PDH dan PDL bukan batas yang pasti menahan harga. Harga bisa menembus dan melanjutkan pergerakan."),

          tip("Tandai PDH dan PDL sebelum mencari peluang. Jangan menunggu harga bergerak baru sibuk mencari area penting.")
        ],

        "PDH dan PDL adalah High dan Low hari sebelumnya. Gunakan keduanya untuk mengenali area yang mungkin diuji kembali."
      )
    },

    {
      title: "24. Membaca Daily Breakout",

      content: lessonContent(
        "Breakout Daily terjadi ketika harga menembus area penting pada chart harian. Namun, menembus saja belum cukup untuk menyatakan breakout berhasil.",

        [
          section("Apa itu breakout Daily?", `
            <p>Breakout Daily adalah kondisi ketika harga bergerak melewati batas area penting, misalnya resistance, support, PDH, atau PDL.</p>
          `),

          section("Breakout ke atas", `
            <p>Harga melewati area atas.</p>
            <p>Perhatikan apakah candle Daily ditutup di atas area tersebut dan apakah harga mampu bertahan setelahnya.</p>
          `),

          section("Breakout ke bawah", `
            <p>Harga melewati area bawah.</p>
            <p>Perhatikan apakah candle Daily ditutup di bawah area tersebut dan apakah harga mampu bertahan setelahnya.</p>
          `),

          section("Apa yang perlu diperiksa?", `
            <ul>
              <li>Apakah penutupan candle berada di luar area?</li>
              <li>Apakah body mendukung pergerakan?</li>
              <li>Apakah harga bertahan setelah breakout?</li>
              <li>Apakah struktur market mendukung arah tersebut?</li>
            </ul>
          `),

          tip("Jangan menganggap setiap tembus level sebagai breakout yang valid. Tunggu penutupan dan lihat apakah harga mampu mempertahankan area.")
        ],

        "Breakout adalah penembusan area penting. Keberhasilannya perlu dinilai dari penutupan dan kemampuan harga bertahan di luar area."
      )
    },

    {
      title: "25. Membaca False Breakout Daily",

      content: lessonContent(
        "False breakout adalah kondisi ketika harga menembus area penting tetapi gagal mempertahankan posisi di luar area tersebut.",

        [
          section("Contoh false breakout ke atas", `
            <p>Misalnya PDH XAUUSD berada di 2.700.</p>
            <p>Harga naik ke 2.710, tetapi kemudian turun kembali dan candle ditutup di bawah 2.700.</p>
            <p>Penembusan tersebut belum berhasil dipertahankan.</p>
          `),

          section("Contoh false breakout ke bawah", `
            <p>Misalnya PDL berada di 2.650.</p>
            <p>Harga turun sampai 2.640, tetapi kemudian naik kembali dan ditutup di atas 2.650.</p>
            <p>Penembusan ke bawah belum berhasil dipertahankan.</p>
          `),

          section("Apa yang perlu dilakukan?", `
            <p>Jangan langsung masuk posisi berlawanan hanya karena harga kembali ke dalam range.</p>
            <p>Perhatikan apakah struktur H4 atau H1 ikut berubah dan apakah ada kelanjutan pergerakan yang mendukung pembacaan tersebut.</p>
          `),

          tip("False breakout adalah sesuatu yang perlu diamati, bukan alasan untuk langsung membuka posisi.")
        ],

        "False breakout terjadi ketika penembusan gagal dipertahankan. Tetap tunggu konfirmasi sebelum mengambil keputusan."
      )
    },

    {
      title: "26. Memahami Daily Rejection",

      content: lessonContent(
        "Rejection adalah istilah untuk menggambarkan penolakan harga pada suatu area. Candle bisa memberikan petunjuk melalui wick dan posisi penutupannya.",

        [
          section("Rejection di area atas", `
            <p>Harga naik menuju area tertentu, tetapi mendapat tekanan dan kembali turun.</p>
            <p>Jika terbentuk wick atas panjang, ini bisa menjadi petunjuk adanya penolakan di area tersebut.</p>
          `),

          section("Rejection di area bawah", `
            <p>Harga turun menuju area tertentu, tetapi kemudian naik kembali.</p>
            <p>Jika terbentuk wick bawah panjang, ini bisa menjadi petunjuk adanya respons beli.</p>
          `),

          section("Cara membaca rejection", `
            <ol>
              <li>Temukan area penting terlebih dahulu.</li>
              <li>Amati apakah harga menunjukkan penolakan.</li>
              <li>Periksa posisi Close candle.</li>
              <li>Lihat candle berikutnya.</li>
              <li>Periksa apakah struktur timeframe kecil mendukung.</li>
            </ol>
          `),

          note("Wick panjang tanpa konteks belum cukup untuk menyatakan rejection yang kuat. Lokasi dan kelanjutan pergerakan tetap harus diperiksa."),

          tip("Jangan mencari rejection di sembarang tempat. Cari dulu area yang memang penting bagi struktur market.")
        ],

        "Rejection menunjukkan harga gagal bertahan di suatu area. Baca melalui wick, penutupan, lokasi, dan pergerakan berikutnya."
      )
    },

    {
      title: "27. Membaca Daily Correction",

      content: lessonContent(
        "Market yang sedang naik tidak selalu naik terus. Begitu juga market yang turun tidak selalu turun terus. Ada kalanya harga bergerak berlawanan sementara. Inilah yang disebut koreksi.",

        [
          section("Apa itu koreksi?", `
            <p>Koreksi adalah pergerakan sementara yang berlawanan dengan arah utama sebelumnya.</p>
            <p>Contohnya, Weekly masih menunjukkan struktur naik, tetapi Daily mengalami penurunan beberapa hari.</p>
          `),

          section("Koreksi dalam market bullish", `
            <p>Harga turun sementara di dalam struktur yang masih cenderung naik.</p>
            <p>Perhatikan apakah lembah penting sebelumnya masih dipertahankan.</p>
          `),

          section("Koreksi dalam market bearish", `
            <p>Harga naik sementara di dalam struktur yang masih cenderung turun.</p>
            <p>Perhatikan apakah puncak penting sebelumnya masih dipertahankan.</p>
          `),

          section("Kapan koreksi dianggap mulai berubah menjadi perubahan arah?", `
            <p>Kamu perlu melihat apakah struktur utama mulai rusak.</p>
            <p>Contohnya, market yang sebelumnya membentuk HH dan HL mulai gagal mempertahankan HL penting dan membentuk struktur turun.</p>
            <p>Perubahan arah harus dinilai dari rangkaian pergerakan, bukan satu candle saja.</p>
          `),

          tip("Jangan menganggap setiap penurunan sebagai awal bearish. Bisa saja harga hanya sedang mengambil napas dalam struktur naik.")
        ],

        "Koreksi adalah pergerakan sementara yang berlawanan dengan arah utama. Periksa struktur sebelum menyebutnya perubahan arah."
      )
    },

    {
      title: "28. Membaca Daily Candle Sebelum dan Sesudah Berita",

      content: lessonContent(
        "XAUUSD bisa bergerak sangat cepat ketika ada berita ekonomi penting. Karena itu, kamu perlu memahami bagaimana berita dapat memengaruhi bentuk candle Daily.",

        [
          section("Sebelum berita", `
            <p>Harga bisa bergerak lebih tenang, membentuk range, atau justru mengalami peningkatan volatilitas menjelang rilis berita.</p>
            <p>Jangan menganggap kondisi sebelum berita selalu tenang.</p>
          `),

          section("Saat berita dirilis", `
            <p>Harga bisa bergerak naik dan turun dengan cepat.</p>
            <p>Wick bisa menjadi panjang, spread bisa melebar, dan eksekusi transaksi bisa mengalami slippage.</p>
          `),

          section("Setelah berita", `
            <p>Amati apakah harga mampu mempertahankan arah pergerakan setelah reaksi awal.</p>
            <p>Jangan hanya melihat lonjakan pertama. Perhatikan penutupan candle dan struktur setelahnya.</p>
          `),

          section("Apa yang harus diingat?", `
            <ul>
              <li>Periksa kalender ekonomi.</li>
              <li>Ketahui jadwal berita berdampak tinggi.</li>
              <li>Hindari membuka posisi hanya karena melihat lonjakan harga.</li>
              <li>Perhatikan spread dan risiko slippage.</li>
              <li>Gunakan ukuran risiko yang sesuai.</li>
            </ul>
          `),

          note("Stop-loss tidak selalu menjamin transaksi ditutup tepat pada harga yang kamu tentukan. Saat volatilitas tinggi, harga eksekusi bisa berbeda."),

          tip("Jangan berlomba dengan candle berita. Lebih baik memahami reaksi market setelah pergerakan mulai terlihat.")
        ],

        "Berita dapat meningkatkan volatilitas XAUUSD. Perhatikan reaksi harga, biaya transaksi, dan risiko eksekusi sebelum mengambil keputusan."
      )
    },

    {
      title: "29. Menghubungkan Daily dengan H4 dan H1",

      content: lessonContent(
        "Daily membantu kamu memahami kondisi harian. H4 dan H1 membantu melihat detail yang lebih kecil. Ketiganya bisa digunakan bersama tanpa harus memaksakan semua timeframe selalu searah.",

        [
          section("Daily untuk menentukan konteks", `
            <p>Lihat arah struktur, area penting, dan kondisi market secara keseluruhan.</p>
            <p>Contohnya, Daily masih bullish tetapi harga sedang mengalami koreksi.</p>
          `),

          section("H4 untuk melihat perkembangan", `
            <p>Amati apakah koreksi mulai melemah, apakah struktur berubah, atau apakah harga masih membentuk tekanan berlawanan.</p>
          `),

          section("H1 untuk melihat detail", `
            <p>H1 bisa membantu melihat perubahan struktur yang lebih kecil dan reaksi harga di sekitar area yang sudah ditandai.</p>
          `),

          section("Contoh pembacaan", `
            <p>Misalnya:</p>
            <ul>
              <li>Daily masih menunjukkan kecenderungan naik.</li>
              <li>H4 sedang mengalami penurunan menuju support.</li>
              <li>H1 mulai membentuk Higher Low.</li>
            </ul>
            <p>Ini bisa menjadi alasan untuk mengamati kemungkinan berakhirnya koreksi. Namun, tetap perlu konfirmasi dan rencana risiko.</p>
          `),

          tip("Gunakan Daily untuk memahami kondisi, H4 untuk membaca perkembangan, dan H1 untuk melihat detail. Jangan menjadikan satu pola sebagai jaminan entry.")
        ],

        "Daily, H4, dan H1 memiliki fungsi yang saling melengkapi. Baca dari konteks besar menuju detail yang lebih kecil."
      )
    },

    {
      title: "30. Studi Kasus Lengkap Membaca Weekly dan Daily XAUUSD",

      content: lessonContent(
        "Ini pelajaran terakhir. Kita gabungkan semua yang sudah dipelajari agar kamu bisa membaca XAUUSD dengan urutan yang jelas dan tidak asal menebak arah.",

        [
          section("Langkah 1 — Baca Weekly", `
            <p>Misalnya struktur Weekly XAUUSD masih membentuk Higher High dan Higher Low.</p>
            <p>Artinya kecenderungan besar masih naik.</p>
            <p>Tandai Weekly Open, PWH, dan PWL.</p>
          `),

          section("Langkah 2 — Turun ke Daily", `
            <p>Daily menunjukkan harga sedang mengalami penurunan beberapa hari.</p>
            <p>Jangan langsung menyimpulkan Weekly sudah berubah bearish.</p>
            <p>Periksa apakah penurunan tersebut hanya koreksi atau sudah merusak struktur Daily.</p>
          `),

          section("Langkah 3 — Tandai area penting", `
            <p>Tandai support, resistance, PDH, dan PDL yang relevan.</p>
            <p>Jangan memenuhi chart dengan terlalu banyak garis. Pilih area yang benar-benar berhubungan dengan pergerakan saat ini.</p>
          `),

          section("Langkah 4 — Amati reaksi harga", `
            <p>Ketika harga mendekati area support, lihat apakah ada rejection, breakout ke bawah, atau pergerakan sideways.</p>
            <p>Jangan menganggap harga pasti naik hanya karena menyentuh support.</p>
          `),

          section("Langkah 5 — Periksa H4 dan H1", `
            <p>Jika kamu ingin mencari peluang entry, turun ke H4 atau H1 untuk melihat perkembangan struktur yang lebih kecil.</p>
            <p>Tunggu bukti yang sesuai dengan rencana trading. Jika bukti belum jelas, tidak perlu memaksakan transaksi.</p>
          `),

          section("Langkah 6 — Tentukan risiko", `
            <p>Sebelum membuka posisi, tentukan:</p>
            <ul>
              <li>Di mana alasan entry dianggap tidak berlaku lagi?</li>
              <li>Di mana stop-loss ditempatkan?</li>
              <li>Berapa jumlah uang yang siap kamu risikokan?</li>
              <li>Apakah ukuran lot sudah sesuai dengan jarak stop-loss?</li>
              <li>Apakah kondisi spread dan volatilitas masih masuk akal?</li>
            </ul>
          `),

          section("Cara berpikir Choky Pinky", `
            <p>Kamu tidak harus selalu punya posisi di market.</p>
            <p>Kamu tidak harus selalu menebak harga akan naik atau turun.</p>
            <p>Kalau market belum memberikan gambaran yang jelas, menunggu juga merupakan keputusan.</p>
            <p>Tujuan belajar candle bukan menghafal bentuk candle untuk mencari sinyal instan. Tujuannya adalah memahami apa yang sedang dilakukan harga.</p>
          `),

          tip("Baca Weekly untuk melihat cerita besar. Baca Daily untuk memahami cerita hari ini. Turun ke H4 dan H1 hanya ketika kamu membutuhkan detail. Tetap utamakan rencana dan pengelolaan risiko.")
        ],

        "Weekly memberi gambaran besar, Daily menjelaskan kondisi harian, dan H4 serta H1 membantu membaca detail. Jangan memaksakan entry. Tunggu alasan yang jelas dan selalu kendalikan risiko."
      )
    }

  ]
};
