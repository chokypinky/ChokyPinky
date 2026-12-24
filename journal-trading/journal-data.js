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

  // ==========================================================
  // TRADING ZONES | ZONA BUY / SELL
  // ==========================================================

  zones: [
       {
    id: "ZONE-006",
    direction: "SELL",
    entryLow: 3671,
    entryHigh: 3677,
    stopLoss: 3682,
    status: "ACTIVE",
    pips: 0,
    date: "2026-12-24"
       },
     {
    id: "ZONE-001",
    direction: "BUY",
    entryLow: 3573,
    entryHigh: 3581,
    stopLoss: 3568,
    status: "TP",
    pips: 150,
    date: "2026-12-23"
  },
     {
    id: "ZONE-007",
    direction: "SELL",
    entryLow: 3659,
    entryHigh: 3664,
    stopLoss: 3669,
    status: "TP",
    pips: 120,
    date: "2026-12-24"
       },
  {
    id: "ZONE-004",
    direction: "BUY",
    entryLow: 3593,
    entryHigh: 3597,
    stopLoss: 3588,
    status: "TP",
    pips: 130,
    date: "2026-12-23"
  }
],

  // ==========================================================
  // TRADING JOURNAL | RIWAYAT TRANSAKSI
  // ==========================================================

  trades: [
    {
      id: "TRD-001",
      date: "2026-12-17",
      closeDate: "2026-12-17",
      symbol: "XAUUSD",
      direction: "BUY",
      entry: 4300.00,
      exit: 4310.00,
      stopLoss: 4295.00,
      takeProfit: 4310.00,
      lot: 0.10,
      result: "WIN",
      pips: 100,
      pnl: 50.00,
      riskPercent: 1,
      session: "London",
      setup: "Breakout",
      note: "Entry setelah candle konfirmasi bullish."
    },
    {
      id: "TRD-002",
      date: "2026-12-17",
      closeDate: "2026-12-17",
      symbol: "XAUUSD",
      direction: "SELL",
      entry: 4320.00,
      exit: 4315.00,
      stopLoss: 4325.00,
      takeProfit: 4310.00,
      lot: 0.10,
      result: "WIN",
      pips: 50,
      pnl: 25.00,
      riskPercent: 1,
      session: "New York",
      setup: "Resistance Rejection",
      note: "Harga gagal menembus area resistance."
    },
    {
      id: "TRD-003",
      date: "2026-12-18",
      closeDate: "2026-12-18",
      symbol: "XAUUSD",
      direction: "BUY",
      entry: 4290.00,
      exit: 4285.00,
      stopLoss: 4285.00,
      takeProfit: 4300.00,
      lot: 0.10,
      result: "LOSS",
      pips: -50,
      pnl: -25.00,
      riskPercent: 1,
      session: "Asia",
      setup: "Demand Rejection",
      note: "Entry terlalu cepat sebelum konfirmasi."
    },
    {
      id: "TRD-004",
      date: "2026-12-19",
      closeDate: "2026-12-19",
      symbol: "XAUUSD",
      direction: "SELL",
      entry: 4310.00,
      exit: 4310.00,
      stopLoss: 4315.00,
      takeProfit: 4300.00,
      lot: 0.10,
      result: "BE",
      pips: 0,
      pnl: 0,
      riskPercent: 1,
      session: "London",
      setup: "Trend Continuation",
      note: "Posisi ditutup impas setelah harga kehilangan momentum."
    },
    {
      id: "TRD-005",
      date: "2026-12-20",
      closeDate: "2026-12-20",
      symbol: "XAUUSD",
      direction: "BUY",
      entry: 4280.00,
      exit: 4292.00,
      stopLoss: 4275.00,
      takeProfit: 4295.00,
      lot: 0.10,
      result: "WIN",
      pips: 120,
      pnl: 60.00,
      riskPercent: 1,
      session: "New York",
      setup: "Bullish Structure",
      note: "Mengikuti arah struktur market."
    },
    {
  id: "TRD-006",
  date: "2026-12-21",
  closeDate: "2026-12-21",
  symbol: "XAUUSD",
  direction: "SELL",
  entry: 4305.00,
  exit: 4310.00,
  stopLoss: 4310.00,
  takeProfit: 4295.00,
  lot: 0.10,
  result: "LOSS",
  pips: -50,
  pnl: -25.00,
  riskPercent: 1,
  session: "London",
  setup: "Supply Rejection",
  note: "Harga berhasil menembus area supply."
},
    {
      id: "TRD-011",
      date: "2026-12-22",
      closeDate: "2026-12-22",
      symbol: "XAUUSD",
      direction: "BUY",
      entry: 4275.00,
      exit: 4283.00,
      stopLoss: 4270.00,
      takeProfit: 4285.00,
      lot: 0.10,
      result: "WIN",
      pips: 80,
      pnl: 40.00,
      riskPercent: 1,
      session: "Asia",
      setup: "Support Rejection",
      note: "Entry setelah rejection pada area support."
    },
    {
      id: "TRD-008",
      date: "2026-12-23",
      closeDate: "2026-12-23",
      symbol: "XAUUSD",
      direction: "SELL",
      entry: 4295.00,
      exit: 4287.00,
      stopLoss: 4300.00,
      takeProfit: 4285.00,
      lot: 0.10,
      result: "WIN",
      pips: 80,
      pnl: 40.00,
      riskPercent: 1,
      session: "New York",
      setup: "Bearish Continuation",
      note: "Entry mengikuti tekanan seller."
    },
     {
  id: "TRD-009",
  date: "2026-12-23",
  closeDate: "2026-12-23",
  symbol: "XAUUSD",
  direction: "BUY",
  entry: 3595,
  exit: 3608,
  stopLoss: 3588,
  takeProfit: 3608,
  lot: 0.10,
  result: "WIN",
  pips: 130,
  pnl: 130.00,
  riskPercent: 1,
  session: "New York",
  setup: "ZONE-004 | BUY Zone",
  note: "Entry dari zona BUY 3593–3597. TP tercapai di 3608."
}, 
{
  id: "TRD-010",
  date: "2026-12-23",
  closeDate: "2026-12-23",
  symbol: "XAUUSD",
  direction: "BUY",
  entry: 3577,
  exit: 3592,
  stopLoss: 3568,
  takeProfit: 3592,
  lot: 0.10,
  result: "WIN",
  pips: 150,
  pnl: 150.00,
  riskPercent: 1,
  session: "New York",
  setup: "ZONE-001 | BUY Zone",
  note: "Entry dari zona BUY 3573–3581. TP tercapai."
},
     {
  id: "TRD-007",
  date: "2026-12-24",
  closeDate: "2026-12-24",
  symbol: "XAUUSD",
  direction: "SELL",
  entry: 3661,
  exit: 3649,
  stopLoss: 3666,
  takeProfit: 3649,
  lot: 0.10,
  result: "WIN",
  pips: 120,
  pnl: 120.00,
  riskPercent: 1,
  session: "London",
  setup: "ZONE-007 | SELL Zone | Fibo Level Kematian",
note: "Entry SELL dari zona 3659–3664. TP tercapai di 3649."
}
     
  ]

};
