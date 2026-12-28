import { chart } from "./chart.js";
export default {
  title: "MARGIN, INDIKATOR PENDUKUNG, DAN KEAMANAN DANA",
  description: "Memahami batas akun, alat bantu analisis, dan cara memeriksa pialang",
  lessons: [
    { title: "Margin, Free Margin, Margin Level, dan Stop Out", content: `
<h2>1. PENGERTIAN</h2>
<ul><li><strong>Margin</strong> = dana yang ditahan selama posisi terbuka. Ini bukan biaya.</li>
<li><strong>Equity</strong> = balance ditambah atau dikurangi profit/loss berjalan.</li>
<li><strong>Free Margin</strong> = equity − margin.</li>
<li><strong>Margin Level</strong> = equity ÷ margin × 100%.</li>
<li><strong>Stop Out</strong> = broker menutup posisi otomatis saat margin level turun ke batasnya.</li></ul>
<h2>2. CONTOH HITUNGAN</h2>
<p>Ilustrasi: harga 3.600, leverage 1:100, balance $100, 1 lot = 100 oz, stop out 50%. Spread, komisi, dan swap diabaikan.</p>
<table><tr><th>Lot</th><th>Margin</th><th>Margin level awal</th><th>Jarak sampai stop out</th></tr>
<tr><td>0,01</td><td>$36</td><td>278%</td><td>$82 (820 pips)</td></tr>
<tr><td>0,02</td><td>$72</td><td>139%</td><td>$32 (320 pips)</td></tr></table>
<p>1 pip di sini = pergerakan harga $0,10.</p>
<div class="warning-note">Leverage besar memperkecil margin, bukan memperkecil kerugian per pip. Stop out bukan pengganti Stop Loss. Angka batasnya berbeda di tiap broker.</div>
<h3>Latihan</h3><details><summary>Equity $150, margin $50. Berapa margin level dan free margin?</summary>Margin level 300%, free margin $100.</details>` },

    { title: "Moving Average sebagai Alat Bantu Arah", content: `
<h2>1. PENGERTIAN</h2>
<p>Moving Average (MA) adalah rata-rata harga penutupan sejumlah candle. SMA memberi bobot sama, EMA memberi bobot lebih besar pada harga terbaru.</p>
${chart("XAUUSD dengan SMA 10", [3600, 3615, 3608, 3632, 3624, 3648, 3640], { period: 10 })}
<h2>2. CARA MEMBACA</h2>
<ul><li>Harga bertahan di atas MA yang menanjak: kecenderungan naik.</li>
<li>Harga bertahan di bawah MA yang menurun: kecenderungan turun.</li>
<li>Harga bolak-balik memotong MA datar: pasar cenderung sideways.</li></ul>
<div class="material-note">MA selalu terlambat karena dihitung dari harga yang sudah lewat. Pakai sebagai konteks, lalu konfirmasi dengan struktur market.</div>` },

    { title: "ATR dan RSI Divergence", content: `
<h2>1. ATR, UKURAN VOLATILITAS</h2>
<p>ATR menunjukkan rata-rata rentang gerak candle. ATR tidak menunjukkan arah.</p>
<div class="example-box">ATR = $8 dan aturan SL = 1,5 × ATR, maka SL = $12 (120 pips). Pada lot 0,01 risikonya $12, atau 1% dari akun $1.200. Angka 1,5 perlu diuji lewat backtest.</div>
<h2>2. RSI DIVERGENCE</h2>
<p>Bearish divergence: harga membuat high lebih tinggi, tetapi RSI membuat high lebih rendah. Bullish divergence adalah kebalikannya pada low.</p>
${chart("High lebih tinggi, momentum melemah", [3600, 3632, 3616, 3638, 3612], { mark: [[14, "RSI 76"], [42, "RSI 63"]] })}
<p>Nilai RSI pada gambar hanya ilustrasi.</p>
<div class="warning-note">Divergence adalah tanda momentum melemah, bukan sinyal pasti berbalik. Tunggu konfirmasi struktur.</div>` },

    { title: "Memeriksa Pialang dan Menghindari Penipuan", content: `
<h2>1. PERIKSA LEGALITAS</h2>
<ul><li>Cek nama PT dan nomor izin di situs resmi regulator, bukan dari tautan yang dikirim sales.</li>
<li>Pialang berjangka komoditi di Indonesia diperiksa lewat Bappebti. Sebagian derivatif keuangan sudah beralih ke OJK dan Bank Indonesia sejak Januari 2025, jadi pastikan lembaga mana yang mengawasi produkmu.</li>
<li>Cocokkan domain situs, nama aplikasi, dan nama rekening tujuan deposit.</li></ul>
<h2>2. TANDA BAHAYA</h2>
<ul><li>Menjanjikan profit tetap atau tanpa risiko.</li>
<li>Diminta transfer ke rekening pribadi.</li>
<li>Diminta password akun atau kode OTP.</li>
<li>Penarikan dana dipersulit, atau diminta membayar "pajak pencairan" dulu.</li>
<li>Didesak segera menambah deposit.</li></ul>
<div class="cp-tip">Sebelum deposit besar, baca syarat penarikan dan simpan semua bukti transaksi.</div>` }
  ]
};
