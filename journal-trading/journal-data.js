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
    accountType: "cent",   // "cent" atau "standard"
    defaultLot: 0.01,      // Dipakai bila "lot" tidak diisi. Akun cent, lot 0.01: 10 pips = 1 USC
    riskBaseBalance: null,

    maxRiskPerTrade: 1,
    dailyLossLimitPercent: 3,
    maxDailyStopLoss: 3,

    timeZone: "Asia/Jakarta"
  },

  /* ==========================================================
     MASTER ZONA
     Salin contoh ke dalam [ ], hapus tanda //, lalu ganti isinya.
     ========================================================== */

  // { id: "ZONE-001", direction: "BUY", entryLow: 3573, entryHigh: 3581,
  //   stopLoss: 3568, status: "ACTIVE", pips: 0, date: "2027-01-04" },
  zones: [
{ id: "ZONE-010", direction: "SELL", entryLow: 3586, entryHigh: 3590, stopLoss: 3595, status: "ACTIVE", pips: 0, lot: 0.02, date: "2026-12-31" },
{ id: "ZONE-012", direction: "SELL", entryLow: 3592, entryHigh: 3597, stopLoss: 3602, status: "ACTIVE", pips: 0, lot: 0.02, date: "2026-12-31" },
{ id: "ZONE-014", direction: "BUY", entryLow: 3517, entryHigh: 3524, stopLoss: 3512, status: "ACTIVE", pips: 0, lot: 0.02, date: "2026-12-31" },
{ id: "ZONE-016", direction: "BUY", entryLow: 3542, entryHigh: 3547, stopLoss: 3537, status: "ACTIVE", pips: 0, lot: 0.02, date: "2026-12-31" },
{ id: "ZONE-017", direction: "BUY", entryLow: 3532, entryHigh: 3537, stopLoss: 3527, status: "ACTIVE", pips: 0, lot: 0.02, date: "2026-12-31" },
     
     
     
      //   Zone Yang Sudah Ke HIT/TP/SL/BE
     //   Zone Yang Sudah Ke HIT/TP/SL/BE
{ id: "ZONE-003", direction: "BUY", entryLow: 3603, entryHigh: 3606, stopLoss: 3598, status: "TP", pips: 67, lot: 0.22, date: "2026-12-29" },
{ id: "ZONE-002", direction: "BUY", entryLow: 3594, entryHigh: 3597, stopLoss: 3589, status: "TP", pips: 140, lot: 0.11, date: "2026-12-29" },
{ id: "ZONE-001", direction: "BUY", entryLow: 3587, entryHigh: 3591, stopLoss: 3582, status: "TP", pips: 300, lot: 0.25, date: "2026-12-28" },
{ id: "ZONE-005", direction: "SELL", entryLow: 3564, entryHigh: 3568, stopLoss: 3573, status: "TP", pips: 62, lot: 0.30, date: "2026-12-30" },
{ id: "ZONE-004", direction: "BUY", entryLow: 3557, entryHigh: 3560, stopLoss: 3552, status: "TP", pips: 112, lot: 0.50, date: "2026-12-30" },
{ id: "ZONE-006", direction: "BUY", entryLow: 3547, entryHigh: 3551, stopLoss: 3542, status: "TP", pips: 43, lot: 0.11, date: "2026-12-30" },
{ id: "ZONE-007", direction: "BUY", entryLow: 3536, entryHigh: 3540, stopLoss: 3531, status: "SL", pips: -50, lot: 0.62, date: "2026-12-30" },
{ id: "ZONE-008", direction: "BUY", entryLow: 3521, entryHigh: 3525, stopLoss: 3516, status: "TP", pips: 243, lot: 0.35, date: "2026-12-30" },
{ id: "ZONE-009", direction: "SELL", entryLow: 3544, entryHigh: 3547, stopLoss: 3552, status: "SL", pips: -50, lot: 0.72, date: "2026-12-30" },
{ id: "ZONE-011", direction: "SELL", entryLow: 3556, entryHigh: 3558, stopLoss: 3563, status: "TP", pips: 188, lot: 0.58, date: "2026-12-30" },
{ id: "ZONE-013", direction: "BUY", entryLow: 3547, entryHigh: 3549, stopLoss: 3542, status: "TP", pips: 134, lot: 0.51, date: "2026-12-31" },
{ id: "ZONE-015", direction: "SELL", entryLow: 3568, entryHigh: 3573, stopLoss: 3578, status: "SL", pips: -50, lot: 0.75, date: "2026-12-31" },
     
     
  ],

  /* ==========================================================
     RIWAYAT TRANSAKSI (mulai 1 Januari 2027)
     PnL tidak perlu diisi: dihitung otomatis dari pips dan lot.
     ========================================================== */

  // { id: "TRD-001", date: "2027-01-04", direction: "BUY", pips: 50, lot: 0.01 },
  // { id: "TRD-002", date: "2027-01-05", direction: "SELL", pips: -30, lot: 0.01,
  //   setup: "Supply Rejection", note: "Catatan", riskPercent: 1 },
  trades: [
{ id: "TRD-001", date: "2026-12-29", direction: "BUY", pips: 162, lot: 0.22 },
{ id: "TRD-002", date: "2026-12-29", direction: "BUY", pips: 127, lot: 0.27 },
{ id: "TRD-003", date: "2026-12-30", direction: "BUY", pips: 60, lot: 0.3 },
{ id: "TRD-004", date: "2026-12-31", direction: "BUY", pips: 92, lot: 0.7 },
{ id: "TRD-005", date: "2026-12-31", direction: "SELL", pips: 120, lot: 0.63 },
{ id: "TRD-006", date: "2026-12-31", direction: "SELL", pips: -50, lot: 0.73 },
{ id: "TRD-007", date: "2026-12-31", direction: "SELL", pips: -50, lot: 0.73 },
{ id: "TRD-008", date: "2026-12-31", direction: "BUY", pips: -50, lot: 0.32 },
     
     
  ]
};

export default journalData;
