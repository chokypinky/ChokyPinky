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

  // Tanggal mulai pencatatan
  startDate: "2027-01-01",

  // Riwayat seluruh transaksi
  transactions: [

    // 1. DEPOSIT
    {
      date: "2027-01-01",
      type: "deposit",
      amount: 2000000,
      note: "Deposit Modal Awal"
    },
    {
      date: "2027-01-01",
      type: "loss",
      amount: 80250,
      note: "Loss trading XAUUSD"
    },
    {
      date: "2027-01-01",
      type: "profit",
      amount: 235400,
      note: "Profit trading XAUUSD"
    },
    {
      date: "2027-01-02",
      type: "withdrawal",
      amount: 700000,
      note: "Withdrawal ke rekening bank"
    }



  ]
};
