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
  initialBalance: 2000000,

  // PENGATURAN GROWTH — ubah angka di file ini, bukan dari tampilan website.
  growthSettings: {
    initialBalance: 2000000, // Modal awal akun (IDR)
    floatingPnl: 0,           // Floating P/L manual (IDR)
    fxRate: 0,                 // Kurs USD ke IDR; isi jika jurnal USD digabung
    dailyTarget: 0,            // Target harian manual (IDR); 0 = ikut rencana compounding
    weeklyTarget: 0,           // Target mingguan manual (IDR); 0 = ikut rencana compounding
    monthlyTarget: 0,          // Target bulanan manual (IDR); 0 = ikut rencana compounding
    riskPercent: 1,            // Risiko per transaksi (%)
    dailyLossLimit: 3,         // Batas rugi harian (%)
    maxDrawdown: 10,           // Target batas drawdown (%)
    includeJournal: false      // true untuk memasukkan P/L jurnal ke Growth
  },

  // RENCANA COMPOUNDING — persentase wajib dihitung otomatis dari saldo terbaru.
  compounding: {
    capital: 2000000,          // Modal awal rencana (IDR)
    target: 112000000,         // Target saldo akhir (IDR)
    startDate: "2027-01-01",
    endDate: "2027-12-31",
    holidays: ["2027-01-01"]   // Hari libur market (Sabtu/Minggu sudah otomatis dilewati)
  },

  // Tanggal mulai pencatatan
  startDate: "2027-01-01",

  // Riwayat seluruh transaksi
  transactions: [

    // 1. DEPOSIT
    {
      date: "2027-01-01",
      type: "deposit",
      amount: 100000,
      note: "Deposit tambahan modal"
    },

    // 2. PROFIT
    {
      date: "2027-01-01",
      type: "profit",
      amount: 128000,
      note: "Profit trading XAUUSD"
    },

    // 3. LOSS
    {
      date: "2027-01-01",
      type: "loss",
      amount: 95210,
      note: "Loss trading XAUUSD"
    },

    // 4. PROFIT
    {
      date: "2027-01-01",
      type: "profit",
      amount: 75500,
      note: "Profit trading XAUUSD"
    },

    // 5. WITHDRAWAL
    {
      date: "2027-01-02",
      type: "withdrawal",
      amount: 500000,
      note: "Withdrawal ke rekening bank"
    },

    // 6. LOSS
    {
      date: "2027-01-02",
      type: "loss",
      amount: 121000,
      note: "Loss trading XAUUSD"
    },

    // 7. PROFIT
    {
      date: "2027-01-03",
      type: "profit",
      amount: 145710,
      note: "Profit trading XAUUSD"
    },
        // 8. PROFIT
    {
      date: "2027-01-03",
      type: "profit",
      amount: 245686,
      note: "Profit trading XAUUSD"
    },
      {
    date: "2027-01-04",
    type: "withdrawal",
    amount: 120000,
    note: "Tarik Profit"
  }

  ]
};
