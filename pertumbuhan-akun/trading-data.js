// ============================================================
// DATA PERTUMBUHAN AKUN TRADING CHOKY PINKY
// Semua nominal menggunakan Rupiah (angka utuh).
//
// Jenis transaksi:
// "deposit"    = menambah modal
// "profit"     = keuntungan trading
// "loss"       = kerugian trading
// "withdrawal" = penarikan dana
// ============================================================

export const tradingData = {
  currency: "IDR",

  // Modal awal akun
  initialBalance: 10000000,

  // PENGATURAN GROWTH — ubah angka di file ini, bukan dari tampilan website.
  growthSettings: {
    initialBalance: 10000000, // Modal awal akun (IDR)
    floatingPnl: 0,           // Floating P/L manual (IDR)
    fxRate: 0,                 // Kurs USD ke IDR; isi jika jurnal USD digabung
    dailyTarget: 0,            // Target harian (IDR)
    weeklyTarget: 0,           // Target mingguan (IDR)
    monthlyTarget: 0,          // Target bulanan (IDR)
    riskPercent: 1,            // Risiko per transaksi (%)
    dailyLossLimit: 3,         // Batas rugi harian (%)
    maxDrawdown: 10,           // Target batas drawdown (%)
    includeJournal: false      // true untuk memasukkan P/L jurnal ke Growth
  },

  // PENGATURAN SIMULASI COMPOUNDING — ubah di file ini.
  compounding: {
    capital: 10000000,         // Modal simulasi (IDR)
    ratePercent: 2,            // Target per periode (%)
    periods: 30                // Jumlah periode
  },

  // Tanggal mulai pencatatan
  startDate: "2026-12-01",

  // Riwayat seluruh transaksi
  transactions: [

    // 1. DEPOSIT
    {
      date: "2026-12-02",
      type: "deposit",
      amount: 2000000,
      note: "Deposit tambahan modal"
    },

    // 2. PROFIT
    {
      date: "2026-12-03",
      type: "profit",
      amount: 500000,
      note: "Profit trading XAUUSD"
    },

    // 3. LOSS
    {
      date: "2026-12-04",
      type: "loss",
      amount: 150000,
      note: "Loss trading XAUUSD"
    },

    // 4. PROFIT
    {
      date: "2026-12-05",
      type: "profit",
      amount: 750000,
      note: "Profit trading XAUUSD"
    },

    // 5. WITHDRAWAL
    {
      date: "2026-12-06",
      type: "withdrawal",
      amount: 1000000,
      note: "Withdrawal ke rekening bank"
    },

    // 6. LOSS
    {
      date: "2026-12-07",
      type: "loss",
      amount: 200000,
      note: "Loss trading XAUUSD"
    },

    // 7. PROFIT
    {
      date: "2026-12-08",
      type: "profit",
      amount: 400000,
      note: "Profit trading XAUUSD"
    },
        // 8. PROFIT
    {
      date: "2026-12-23",
      type: "profit",
      amount: 245686,
      note: "Profit trading XAUUSD"
    },
      {
    date: "2026-12-24",
    type: "withdrawal",
    amount: 3000000,
    note: "Tarik Profit"
  }

  ]
};
