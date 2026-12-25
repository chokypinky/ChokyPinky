
/* ============================================================
   CHOKY PINKY | TRADING JOURNAL DATA
   FINAL VERSION
   ============================================================

   Semua data Trading Journal diisi manual melalui file ini.

   trades = riwayat transaksi yang sudah selesai
   zones  = zona BUY / SELL

   HASIL TRANSAKSI:
   WIN  = profit
   LOSS = loss
   BE   = breakeven

   STATUS ZONA:
   ACTIVE = zona masih aktif dipantau
   TP     = zona mencapai take profit
   DONE   = zona selesai
   SL     = zona terkena stop loss

   ATURAN RISIKO:
   - Risiko maksimal per transaksi: 1%
   - Batas kerugian harian: 3%
   - 3 kali LOSS/SL = STOP trading hari itu
   - BE tidak dihitung sebagai LOSS

   CATATAN:
   - PnL tidak perlu diisi: dihitung otomatis dari pips, lot, dan kurs.
   - SL TRD-011 disesuaikan menjadi 3669.
   ============================================================ */

export const journalData = {
  settings: {
    currency: "IDR",
    kursUsdIdr: 18440,     // Kurs cadangan, hanya dipakai bila kurs otomatis tidak tersedia
    defaultLot: 0.01,      // Dipakai bila "lot" tidak diisi. Lot 0.01: 10 pips = 1 USD
    riskBaseBalance: null,

    maxRiskPerTrade: 1,
    dailyLossLimitPercent: 3,
    maxDailyStopLoss: 3,

    timeZone: "Asia/Jakarta"
  },

  /* ==========================================================
     MASTER ZONA
     ========================================================== */

  zones: [
    {
      id: "ZONE-006",
      direction: "BUY",
      entryLow: 3612,
      entryHigh: 3619,
      stopLoss: 3607,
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

  /* ==========================================================
     RIWAYAT TRANSAKSI
     ========================================================== */

  trades: [
    {
      id: "TRD-001",
      date: "2026-12-17",
      symbol: "XAUUSD",
      direction: "BUY",
      entry: 4300,
      exit: 4310,
      stopLoss: 4295,
      takeProfit: 4310,
      lot: 0.01,
      result: "WIN",
      pips: 100,
      riskPercent: 1,
      session: "London",
      setup: "Breakout"
    },
    {
      id: "TRD-002",
      date: "2026-12-17",
      symbol: "XAUUSD",
      direction: "SELL",
      entry: 4320,
      exit: 4315,
      stopLoss: 4325,
      takeProfit: 4310,
      lot: 0.01,
      result: "WIN",
      pips: 50,
      riskPercent: 1,
      session: "NY",
      setup: "Resistance Rejection"
    },
    {
      id: "TRD-003",
      date: "2026-12-18",
      symbol: "XAUUSD",
      direction: "BUY",
      entry: 4290,
      exit: 4285,
      stopLoss: 4285,
      takeProfit: 4300,
      lot: 0.01,
      result: "LOSS",
      pips: -50,
      riskPercent: 1,
      session: "Asia",
      setup: "Demand Rejection"
    },
    {
      id: "TRD-004",
      date: "2026-12-19",
      symbol: "XAUUSD",
      direction: "SELL",
      entry: 4310,
      exit: 4310,
      stopLoss: 4315,
      takeProfit: 4300,
      lot: 0.01,
      result: "BE",
      pips: 0,
      riskPercent: 1,
      session: "London",
      setup: "Trend Continuation"
    },
    {
      id: "TRD-005",
      date: "2026-12-20",
      symbol: "XAUUSD",
      direction: "BUY",
      entry: 4280,
      exit: 4292,
      stopLoss: 4275,
      takeProfit: 4295,
      lot: 0.01,
      result: "WIN",
      pips: 120,
      riskPercent: 1,
      session: "NY",
      setup: "Bullish Structure"
    },
    {
      id: "TRD-006",
      date: "2026-12-21",
      symbol: "XAUUSD",
      direction: "SELL",
      entry: 4305,
      exit: 4310,
      stopLoss: 4310,
      takeProfit: 4295,
      lot: 0.01,
      result: "LOSS",
      pips: -50,
      riskPercent: 1,
      session: "London",
      setup: "Supply Rejection"
    },
    {
      id: "TRD-007",
      date: "2026-12-22",
      symbol: "XAUUSD",
      direction: "BUY",
      entry: 4275,
      exit: 4283,
      stopLoss: 4270,
      takeProfit: 4285,
      lot: 0.01,
      result: "WIN",
      pips: 80,
      riskPercent: 1,
      session: "Asia",
      setup: "Support Rejection"
    },
    {
      id: "TRD-008",
      date: "2026-12-23",
      symbol: "XAUUSD",
      direction: "SELL",
      entry: 4295,
      exit: 4287,
      stopLoss: 4300,
      takeProfit: 4285,
      lot: 0.01,
      result: "WIN",
      pips: 80,
      riskPercent: 1,
      session: "NY",
      setup: "Bearish Continuation"
    },
    {
      id: "TRD-009",
      date: "2026-12-23",
      symbol: "XAUUSD",
      direction: "BUY",
      entry: 3595,
      exit: 3608,
      stopLoss: 3588,
      takeProfit: 3608,
      lot: 0.01,
      result: "WIN",
      pips: 130,
      riskPercent: 1,
      session: "NY",
      setup: "ZONE-004 | BUY Zone",
      note: "Entry dari zona 3593–3597. TP tercapai di 3608."
    },
    {
      id: "TRD-010",
      date: "2026-12-23",
      symbol: "XAUUSD",
      direction: "BUY",
      entry: 3577,
      exit: 3592,
      stopLoss: 3568,
      takeProfit: 3592,
      lot: 0.01,
      result: "WIN",
      pips: 150,
      riskPercent: 1,
      session: "NY",
      setup: "ZONE-001 | BUY Zone",
      note: "Entry dari zona 3573–3581. TP tercapai."
    },
    {
      id: "TRD-011",
      date: "2026-12-24",
      symbol: "XAUUSD",
      direction: "SELL",
      entry: 3661,
      exit: 3649,
      stopLoss: 3669,
      takeProfit: 3649,
      lot: 0.01,
      result: "WIN",
      pips: 120,
      riskPercent: 1,
      session: "London",
      setup: "ZONE-007 | SELL Zone | Fibo Level Kematian",
      note: "Entry SELL dari zona 3659–3664. SL 3669. TP tercapai di 3649."
    }
  ]
};

export default journalData;
