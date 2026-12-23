
/* ============================================================
   CHOKY PINKY | TRADING JOURNAL DATA
   ============================================================

   Semua data Trading Journal diisi manual melalui file ini.

   trades = riwayat transaksi yang sudah selesai
   zones  = zona BUY / SELL

   HASIL TRANSAKSI:
   WIN  = profit
   LOSS = loss
   BE   = breakeven

   STATUS ZONA:
   ACTIVE = zona masih aktif
   TP     = target tercapai
   DONE   = zona selesai / dibatalkan
   SL     = skenario zona terkena stop loss

   CATATAN:
   - Tidak ada data simulasi.
   - Jangan masukkan transaksi yang belum selesai ke trades.
   - Pips diisi sesuai konvensi pip broker/platform kamu.
   - PnL diisi dalam mata uang yang dipilih di settings.
============================================================ */

export const journalData = {

  settings: {
    currency: "USD",

    // Isi modal acuan akun kamu.
    // Biarkan null jika belum ingin menghitung batas kerugian nominal.
    riskBaseBalance: null,

    // Batas risiko yang direncanakan per transaksi.
    maxRiskPerTrade: 1,

    // Batas kerugian harian dalam persen modal acuan.
    dailyLossLimitPercent: 3,

    // Batas jumlah transaksi LOSS per hari.
    maxDailyStopLoss: 3,

    // Zona waktu untuk menentukan pergantian hari.
    timeZone: "Asia/Jakarta"
  },

  trades: [
    /*
    {
      id: "TRD-001",

      // Tanggal entry dan tanggal posisi ditutup.
      date: "2026-12-20",
      closeDate: "2026-12-20",

      symbol: "XAUUSD",
      direction: "BUY",

      entry: 4200.00,
      exit: 4210.00,

      stopLoss: 4195.00,
      takeProfit: 4210.00,

      lot: 0.10,

      // WIN / LOSS / BE
      result: "WIN",

      // Isi sesuai konvensi pip platform kamu.
      pips: 1000,

      // Hasil bersih transaksi.
      pnl: 65.50,

      // Risiko aktual yang direncanakan dalam persen.
      riskPercent: 1,

      session: "London",
      setup: "Breakout",

      note: "Entry setelah candle konfirmasi."
    }
    */
  ],

  zones: [
    /*
    {
      id: "ZONE-001",
      date: "2026-12-20",

      symbol: "XAUUSD",
      direction: "BUY",

      entryLow: 4200.00,
      entryHigh: 4205.00,

      stopLoss: 4190.00,
      takeProfit: 4220.00,

      // ACTIVE / TP / DONE / SL
      status: "ACTIVE",

      note: "Menunggu reaksi harga di area demand."
    }
    */
  ]

};
