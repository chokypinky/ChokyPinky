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
    dailyTarget: 0,            // Target harian manual (IDR); 0 = ikut rencana compounding
    weeklyTarget: 0,           // Target mingguan manual (IDR); 0 = ikut rencana compounding
    monthlyTarget: 0,          // Target bulanan manual (IDR); 0 = ikut rencana compounding
    riskPercent: 1,            // Risiko per transaksi (%)
    dailyLossLimit: 3,         // Batas rugi harian (%)
    maxDrawdown: 10            // Target batas drawdown (%)
  },

  // RENCANA COMPOUNDING — persentase wajib dihitung otomatis dari saldo terbaru.
  compounding: {
    capital: 2000000,          // Modal awal rencana (IDR)
    target: 112000000,         // Target saldo akhir (IDR)
    startDate: "2026-12-28",
    endDate: "2027-12-31",
    holidays: ["2027-01-01"]   // Hari libur market (Sabtu/Minggu sudah otomatis dilewati)
  },

  // Tanggal mulai pencatatan
  startDate: "2026-12-01",

  // Di sini CUKUP isi deposit dan withdrawal (mulai 1 Januari 2027).
  // Profit dan loss trading otomatis diambil dari journal-trading/journal-data.js,
  // jadi JANGAN diketik lagi di sini supaya tidak terhitung dua kali.
  //
  // CARA INPUT: salin satu baris contoh ke dalam [ ], hapus tanda //, lalu ganti isinya.
  // { date: "2027-01-06", type: "deposit",    amount: 100000, note: "Tambah modal" },
  // { date: "2027-01-07", type: "withdrawal", amount: 50000,  note: "Tarik profit" },
  transactions: [
{ date: "2026-12-29", type: "withdrawal", amount: 720000,  note: "Tarik profit" },
{ date: "2026-12-30", type: "withdrawal", amount: 420000,  note: "Tarik profit" },
  ]
};
