// ============================================================
// DATA PERTUMBUHAN AKUN TRADING CHOKY PINKY
// EDIT FILE INI SAJA UNTUK MEMPERBARUI ANGKA DI WEBSITE.
// Semua nominal ditulis dalam Rupiah (angka utuh, tanpa "Rp").
// Jenis transaksi: "deposit", "withdrawal", "profit", "loss".
// ============================================================

export const tradingData = {
  currency: "IDR",

  // Modal awal akun pada tanggal mulai pencatatan.
  initialBalance: 10000000,
  startDate: "2026-12-01",

  // Tambahkan transaksi terbaru di bagian bawah daftar ini.
  // Profit menambah saldo, loss dan withdrawal mengurangi saldo.
  // Deposit menambah saldo tetapi tidak dihitung sebagai profit trading.
  transactions: [
    // Contoh format (hapus tanda // untuk mengaktifkan dan ubah nilainya):
    // { date: "2026-12-20", type: "profit", amount: 500000, note: "Profit trading" },
    // { date: "2026-12-21", type: "withdrawal", amount: 200000, note: "Penarikan dana" },
  ]
};
