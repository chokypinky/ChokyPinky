
// ============================================================
// TRADING JOURNAL - CHOKY PINKY
// DATA CONTOH / SIMULASI
//
// period:
// "daily"   = Catatan harian
// "weekly"  = Evaluasi mingguan
// "monthly" = Rekap bulanan
//
// result:
// "profit"  = Hasil profit
// "loss"    = Evaluasi loss
// "general" = Catatan proses
// ============================================================

export const journalData = {
  entries: [

    // ========================================================
    // 1. EVALUASI PROFIT
    // ========================================================
    {
      date: "2026-12-21",
      period: "daily",
      title: "Menunggu Konfirmasi Sebelum Entry",
      summary: "Trading berjalan dengan baik karena entry dilakukan setelah harga memberikan konfirmasi di area yang sudah direncanakan. Tidak terburu-buru mengejar pergerakan market.",

      result: "profit",

      mistakes: [
        "Sempat ingin entry lebih awal sebelum candle konfirmasi selesai.",
        "Terlalu sering memantau pergerakan harga dalam timeframe kecil."
      ],

      lessons: [
        "Kesabaran merupakan bagian penting dari strategi.",
        "Lebih baik kehilangan peluang daripada masuk tanpa alasan yang jelas.",
        "Tetap mengikuti trading plan meskipun market bergerak cepat."
      ]
    },

    // ========================================================
    // 2. EVALUASI LOSS
    // ========================================================
    {
      date: "2026-12-18",
      period: "daily",
      title: "Evaluasi Entry yang Tidak Maksimal",
      summary: "Transaksi berakhir dengan kerugian. Area entry sebenarnya sudah sesuai rencana, tetapi keputusan masuk dilakukan tanpa menunggu konfirmasi yang cukup.",

      result: "loss",

      mistakes: [
        "Terlalu cepat mengambil posisi.",
        "Kurang sabar menunggu reaksi harga.",
        "Tidak sepenuhnya mengikuti skenario awal."
      ],

      lessons: [
        "Jangan memaksakan entry ketika kondisi market belum sesuai.",
        "Stop Loss harus diterima sebagai bagian dari risiko trading.",
        "Evaluasi keputusan, bukan sekadar melihat hasil akhir."
      ]
    },

    // ========================================================
    // 3. CATATAN KESALAHAN
    // ========================================================
    {
      date: "2026-12-15",
      period: "daily",
      title: "Menghindari Overtrading",
      summary: "Beberapa peluang terlihat menarik, tetapi tidak semuanya memiliki kualitas setup yang sesuai dengan trading plan.",

      result: "general",

      mistakes: [
        "Terlalu sering mencari peluang entry.",
        "Ingin segera mendapatkan hasil setelah transaksi sebelumnya.",
        "Kurang disiplin membatasi aktivitas trading."
      ],

      lessons: [
        "Tidak harus trading setiap hari.",
        "Kualitas setup lebih penting daripada jumlah transaksi.",
        "Menjaga modal adalah bagian dari strategi jangka panjang."
      ]
    },

    // ========================================================
    // 4. EVALUASI MINGGUAN
    // ========================================================
    {
      date: "2026-12-12",
      period: "weekly",
      title: "Evaluasi Perjalanan Trading Minggu Ini",
      summary: "Minggu ini menjadi pengingat bahwa hasil trading tidak selalu konsisten. Ada peluang yang berhasil dimanfaatkan dan ada keputusan yang perlu diperbaiki.",

      result: "general",

      mistakes: [
        "Beberapa kali kurang sabar menunggu harga mencapai area.",
        "Masih perlu meningkatkan konsistensi dalam mengikuti rencana.",
        "Evaluasi setelah transaksi belum selalu dilakukan."
      ],

      lessons: [
        "Disiplin harus dijaga ketika profit maupun loss.",
        "Setiap transaksi perlu memiliki alasan entry yang jelas.",
        "Fokus pada proses dan pengelolaan risiko."
      ]
    },

    // ========================================================
    // 5. EVALUASI PROFIT
    // ========================================================
    {
      date: "2026-12-09",
      period: "daily",
      title: "Memanfaatkan Area yang Sudah Direncanakan",
      summary: "Harga bergerak mendekati area pantauan dan memberikan peluang sesuai skenario. Entry dilakukan dengan mempertimbangkan risiko terlebih dahulu.",

      result: "profit",

      mistakes: [
        "Sempat ragu ketika harga mulai bergerak sesuai prediksi.",
        "Perlu meningkatkan konsistensi dalam mencatat alasan entry."
      ],

      lessons: [
        "Persiapan sebelum market bergerak membantu mengurangi keputusan emosional.",
        "Jangan mengubah rencana hanya karena pergerakan harga jangka pendek.",
        "Selalu prioritaskan risk management."
      ]
    },

    // ========================================================
    // 6. REKAP BULANAN
    // ========================================================
    {
      date: "2026-11-30",
      period: "monthly",
      title: "Rekap Perjalanan Trading November",
      summary: "Bulan ini menjadi proses pembelajaran untuk membangun kebiasaan trading yang lebih disiplin. Fokus evaluasi adalah kualitas entry, pengendalian emosi, dan konsistensi terhadap trading plan.",

      result: "general",

      mistakes: [
        "Masih ada keputusan entry yang terlalu terburu-buru.",
        "Kurang konsisten melakukan evaluasi setelah transaksi.",
        "Terkadang terlalu fokus pada hasil dibanding proses."
      ],

      lessons: [
        "Tidak perlu mengejar market.",
        "Setiap kerugian harus menjadi bahan evaluasi.",
        "Trading plan harus menjadi pedoman utama.",
        "Konsistensi lebih penting daripada hasil sesaat."
      ]
    }

  ]
};
