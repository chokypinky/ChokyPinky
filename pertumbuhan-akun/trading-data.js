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

  // Riwayat transaksi asli (mulai 1 Januari 2027). Saldo awal = initialBalance di atas.
  //
  // CARA INPUT: salin satu baris contoh ke dalam [ ], hapus tanda //, lalu ganti isinya.
  // { date: "2027-01-04", type: "profit",     amount: 30000,  note: "Profit XAUUSD" },
  // { date: "2027-01-05", type: "loss",       amount: 18000,  note: "Loss XAUUSD" },
  // { date: "2027-01-06", type: "deposit",    amount: 100000, note: "Tambah modal" },
  // { date: "2027-01-07", type: "withdrawal", amount: 50000,  note: "Tarik profit" },
  transactions: [

  ]
};
