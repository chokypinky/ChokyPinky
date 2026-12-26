// ======================================================
// LEVEL 20 — VOLUME PROFILE DAN VWAP UNTUK XAUUSD
// ======================================================

const materi1 = `
<h2>Volume Profile: Volume Berdasarkan Harga</h2>
<p>Volume biasa menjawab "seberapa ramai pada <strong>waktu</strong> ini". Volume Profile menjawab "seberapa ramai pada <strong>harga</strong> ini".</p>
<svg viewBox="0 0 520 330" style="width:100%;height:auto;background:#10131a;border:1px solid #252a35;border-radius:10px;margin:14px 0;" role="img" aria-label="Ilustrasi volume profile"><rect x="70" y="63" width="430" height="144" fill="#d7ad62" opacity="0.08"/><text x="62" y="28" text-anchor="end" font-size="11" fill="#8b93a3">3622</text><rect x="70" y="15" width="37" height="18" rx="2" fill="#4da3ff" opacity="0.85"/><text x="62" y="52" text-anchor="end" font-size="11" fill="#8b93a3">3619</text><rect x="70" y="39" width="81" height="18" rx="2" fill="#4da3ff" opacity="0.85"/><text x="62" y="76" text-anchor="end" font-size="11" fill="#8b93a3">3616</text><rect x="70" y="63" width="143" height="18" rx="2" fill="#4da3ff" opacity="0.85"/><text x="62" y="100" text-anchor="end" font-size="11" fill="#8b93a3">3613</text><rect x="70" y="87" width="205" height="18" rx="2" fill="#4da3ff" opacity="0.85"/><text x="62" y="124" text-anchor="end" font-size="11" fill="#8b93a3">3610</text><rect x="70" y="111" width="291" height="18" rx="2" fill="#4da3ff" opacity="0.85"/><text x="62" y="148" text-anchor="end" font-size="11" fill="#8b93a3">3607</text><rect x="70" y="135" width="322" height="18" rx="2" fill="#d7ad62" opacity="0.85"/><text x="62" y="172" text-anchor="end" font-size="11" fill="#8b93a3">3604</text><rect x="70" y="159" width="236" height="18" rx="2" fill="#4da3ff" opacity="0.85"/><text x="62" y="196" text-anchor="end" font-size="11" fill="#8b93a3">3601</text><rect x="70" y="183" width="118" height="18" rx="2" fill="#4da3ff" opacity="0.85"/><text x="62" y="220" text-anchor="end" font-size="11" fill="#8b93a3">3598</text><rect x="70" y="207" width="43" height="18" rx="2" fill="#4da3ff" opacity="0.85"/><text x="62" y="244" text-anchor="end" font-size="11" fill="#8b93a3">3595</text><rect x="70" y="231" width="74" height="18" rx="2" fill="#4da3ff" opacity="0.85"/><text x="62" y="268" text-anchor="end" font-size="11" fill="#8b93a3">3592</text><rect x="70" y="255" width="130" height="18" rx="2" fill="#4da3ff" opacity="0.85"/><text x="62" y="292" text-anchor="end" font-size="11" fill="#8b93a3">3589</text><rect x="70" y="279" width="56" height="18" rx="2" fill="#4da3ff" opacity="0.85"/><text x="495" y="76" text-anchor="end" font-size="11" fill="#d9dee8">VAH</text><text x="495" y="151" text-anchor="end" font-size="11" fill="#d9dee8">POC</text><text x="495" y="196" text-anchor="end" font-size="11" fill="#d9dee8">VAL</text><text x="495" y="220" text-anchor="end" font-size="11" fill="#d9dee8">LVN</text><text x="495" y="268" text-anchor="end" font-size="11" fill="#d9dee8">HVN kedua</text></svg><p class="chart-note">Ilustrasi simulasi, bukan data pasar.</p>
<table>
<thead><tr><th>Istilah</th><th>Arti</th><th>Cara memandang</th></tr></thead>
<tbody>
<tr><td>POC</td><td>Harga dengan volume terbesar</td><td>Titik yang paling diterima; bisa menjadi magnet</td></tr>
<tr><td>Value Area</td><td>Rentang berisi sekitar 70% volume</td><td>Wilayah harga yang dianggap wajar</td></tr>
<tr><td>VAH / VAL</td><td>Batas atas / bawah value area</td><td>Area reaksi atau titik penerimaan harga baru</td></tr>
<tr><td>HVN</td><td>Simpul volume tinggi</td><td>Harga cenderung melambat</td></tr>
<tr><td>LVN</td><td>Celah volume rendah</td><td>Harga cenderung melewati cepat atau menolak</td></tr>
</tbody>
</table>
<h3>Menghitung value area secara manual</h3>
<ol>
<li>Jumlahkan seluruh volume, lalu hitung 70%-nya.</li>
<li>Mulai dari POC.</li>
<li>Bandingkan volume di atas dan di bawah area saat ini, ambil yang lebih besar.</li>
<li>Ulangi sampai total mencapai 70%.</li>
</ol>
<p>Platform bisa memakai cara pengelompokan sedikit berbeda (sering dua baris sekaligus), sehingga angkanya tidak selalu sama.</p>
`;

const materi2 = `
<h2>Sumber Data: Spot XAUUSD dan Futures Emas</h2>
<p>XAUUSD spot diperdagangkan tersebar (OTC), jadi tidak ada satu angka volume resmi. Volume di MT5 umumnya <strong>tick volume</strong>, yaitu jumlah perubahan harga di broker tersebut, bukan jumlah ons yang ditransaksikan.</p>
<p>Alternatif acuan adalah futures emas CME (COMEX): <strong>GC</strong> berukuran 100 troy ounce dan <strong>MGC</strong> 10 troy ounce. Volumenya tercatat di bursa.</p>
<h3>Memindahkan level futures ke spot</h3>
<p>Harga futures biasanya berbeda dari spot (disebut basis) karena biaya penyimpanan dan suku bunga.</p>
<div class="material-highlight"><strong>RUMUS</strong><p>Basis = harga GC − harga XAUUSD (pada waktu yang sama)</p><p>Level spot = level GC − basis</p></div>
<div class="example-box"><strong>CONTOH ILUSTRASI</strong><p>GC 3.628, XAUUSD 3.610, basis 18. POC futures 3.625 setara sekitar 3.607 di spot.</p></div>
<ul>
<li>Ukur basis setiap hari, karena ia berubah, terutama mendekati pergantian kontrak.</li>
<li>Perlakukan hasil konversi sebagai <strong>zona</strong>, bukan garis presisi.</li>
<li>Jika hanya punya tick volume, gunakan sebagai petunjuk relatif dan uji sendiri hasilnya.</li>
</ul>
`;

const materi3 = `
<h2>Bentuk Profil dan Konteks Harian</h2>
<table>
<thead><tr><th>Bentuk</th><th>Gambaran</th><th>Makna yang mungkin</th></tr></thead>
<tbody>
<tr><td>D (seimbang)</td><td>Gemuk di tengah</td><td>Range; tepi value area sering diuji</td></tr>
<tr><td>P</td><td>Gemuk di atas, ekor bawah</td><td>Dorongan naik lalu konsolidasi; bisa juga short covering</td></tr>
<tr><td>b</td><td>Gemuk di bawah, ekor atas</td><td>Dorongan turun lalu konsolidasi; bisa juga long liquidation</td></tr>
<tr><td>B (dua puncak)</td><td>Dua HVN dipisah LVN</td><td>Perpindahan nilai; LVN jadi batas penting</td></tr>
</tbody>
</table>
<h3>Posisi open terhadap value area kemarin</h3>
<table>
<thead><tr><th>Open</th><th>Skenario A</th><th>Skenario B</th></tr></thead>
<tbody>
<tr><td>Di dalam</td><td>Bergerak bolak-balik di range</td><td>Keluar setelah ada pemicu</td></tr>
<tr><td>Di atas VAH</td><td>Retest VAH lalu lanjut (diterima)</td><td>Kembali masuk dan menuju POC (ditolak)</td></tr>
<tr><td>Di bawah VAL</td><td>Retest VAL lalu lanjut turun</td><td>Kembali masuk dan menuju POC</td></tr>
</tbody>
</table>
<p><strong>Diterima</strong> berarti harga bertahan di luar area dan membangun volume, misalnya dua penutupan M30 berturut-turut. <strong>Ditolak</strong> berarti cepat kembali masuk.</p>
<div class="tip-box"><strong>ATURAN 80%</strong><p>Ada aturan populer: bila harga open di luar value area lalu diterima kembali ke dalam, peluang menuju sisi seberangnya besar. Angka "80%" bukan jaminan untuk XAUUSD. Uji pada minimal 50 kejadian sebelum dipakai.</p></div>
`;

const materi4 = `
<h2>VWAP: Harga Rata-rata Tertimbang Volume</h2>
<div class="material-highlight"><strong>RUMUS</strong><p>VWAP = Σ (harga tipikal × volume) ÷ Σ volume</p><p>Harga tipikal = (High + Low + Close) ÷ 3</p></div>
<h3>Contoh hitungan</h3>
<table>
<thead><tr><th>Candle</th><th>Harga tipikal</th><th>Volume</th><th>Harga × volume</th></tr></thead>
<tbody>
<tr><td>1</td><td>3.601</td><td>200</td><td>720.200</td></tr>
<tr><td>2</td><td>3.604</td><td>500</td><td>1.802.000</td></tr>
<tr><td>3</td><td>3.607</td><td>900</td><td>3.246.300</td></tr>
<tr><td>4</td><td>3.610</td><td>600</td><td>2.166.000</td></tr>
<tr><td>5</td><td>3.613</td><td>300</td><td>1.083.900</td></tr>
<tr><td>Total</td><td>-</td><td>2.500</td><td>9.018.400</td></tr>
</tbody>
</table>
<p>VWAP = 9.018.400 ÷ 2.500 = <strong>3.607,36</strong>.</p>
<h3>Cara memakai</h3>
<ul>
<li>VWAP sesi di-reset tiap awal hari; tentukan jam reset dan jangan diubah-ubah.</li>
<li>Harga di atas VWAP yang naik: pembeli unggul untuk sesi itu. Pullback ke VWAP bisa menjadi area dipantau.</li>
<li>VWAP datar dan harga sering memotongnya: kondisi range.</li>
<li>Band ±1 dan ±2 simpangan baku menunjukkan seberapa jauh harga dari rata-rata. Jauh bukan berarti pasti berbalik.</li>
<li><strong>Anchored VWAP</strong> dimulai dari peristiwa penting, misalnya candle rilis NFP atau swing low utama.</li>
</ul>
`;

const materi5 = `
<h2>Model Eksekusi dan Studi Kasus</h2>
<h3>Setup 1: Penolakan di tepi value area</h3>
<ol>
<li>Konteks: hari range, VWAP datar.</li>
<li>Harga menembus VAL, lalu menutup kembali di dalam.</li>
<li>Entry pada retest VAL, SL di bawah ekor penembusan.</li>
<li>Target 1: POC. Target 2: VAH.</li>
</ol>
<h3>Setup 2: Lanjutan setelah diterima</h3>
<ol>
<li>Konteks: struktur H1 naik, harga bertahan di atas VAH kemarin.</li>
<li>Pullback ke VAH atau VWAP dengan candle konfirmasi.</li>
<li>SL di bawah swing terakhir, target HVN berikutnya.</li>
</ol>
<div class="example-box"><strong>STUDI KASUS SIMULASI</strong><p>VAL 3.601, POC 3.607, VAH 3.616. Harga menusuk 3.598 lalu close 3.602. Entry 3.602, SL 3.597,5, target 3.607.</p><p>Risiko 4,5 dolar (45 pips) dan potensi 5 dolar (50 pips): RR hanya sekitar 1:1,1. Tanpa bukti win rate tinggi, setup ini sebaiknya dilewati atau menunggu entry lebih baik. Target VAH memberi RR 1:3,1 tetapi peluang tercapainya lebih kecil.</p></div>
<div class="warning-note"><strong>BATASAN</strong><p>Saat rilis berita besar, level profil dan VWAP bisa ditembus tanpa reaksi. Level adalah tempat memperhatikan, bukan alasan entry sendirian.</p></div>
<h3>Latihan dan Jawaban</h3>
<div class="material-note"><p><strong>Soal 1.</strong> Volume: 3600=100, 3602=300, 3604=400, 3606=150, 3608=50. Di mana POC dan value area 70%?</p><details><summary>Lihat jawaban</summary><p>POC 3604 (400). Total 1.000, target 700. Tambah tetangga terbesar yaitu 3602 (300): total 700. Value area 3602 sampai 3604.</p></details></div>
`;

const materi6 = `
<h2>Profil per Sesi dan Level yang Belum Diuji</h2>
<p>Membuat profil terpisah untuk Asia, London, dan New York membantu melihat di mana nilai berpindah. Jam berikut perkiraan dalam WIB dan bergeser satu jam saat perubahan waktu musim panas.</p>
<table>
<thead><tr><th>Sesi</th><th>Perkiraan WIB</th><th>Yang diperhatikan</th></tr></thead>
<tbody>
<tr><td>Asia</td><td>06.00–14.00</td><td>Range awal, high dan low sebagai likuiditas</td></tr>
<tr><td>London</td><td>14.00–19.00</td><td>Penembusan range Asia, diterima atau ditolak</td></tr>
<tr><td>New York</td><td>19.00–04.00</td><td>Data AS, kelanjutan atau pembalikan arah London</td></tr>
</tbody>
</table>
<h3>Naked POC</h3>
<p><strong>Naked POC</strong> adalah POC hari atau sesi sebelumnya yang belum disentuh lagi. Banyak trader memantaunya sebagai target. Ia bisa tidak tersentuh berhari-hari, jadi jangan entry hanya karena ada naked POC di kejauhan.</p>
<h3>Perpindahan nilai</h3>
<table>
<thead><tr><th>Value area hari ini dibanding kemarin</th><th>Tafsiran</th></tr></thead>
<tbody>
<tr><td>Lebih tinggi</td><td>Penerimaan harga naik</td></tr>
<tr><td>Lebih rendah</td><td>Penerimaan harga turun</td></tr>
<tr><td>Tumpang tindih</td><td>Seimbang, waspadai range</td></tr>
<tr><td>Di dalam value kemarin</td><td>Kompresi, menunggu pemicu</td></tr>
</tbody>
</table>
`;

const materi7 = `
<h2>Studi Kasus Satu Hari dan Lembar Backtest</h2>
<h3>Persiapan pagi (data rekaan)</h3>
<p>Kemarin: VAH 3.616, POC 3.607, VAL 3.601. Open hari ini 3.619, di atas VAH.</p>
<table>
<thead><tr><th>Skenario</th><th>Syarat</th><th>Rencana</th><th>Batal bila</th></tr></thead>
<tbody>
<tr><td>Diterima di atas</td><td>Dua close M30 di atas 3.616</td><td>BUY saat retest, target struktur di atasnya</td><td>Close kembali di bawah 3.614</td></tr>
<tr><td>Ditolak</td><td>Close M30 kembali di bawah 3.616</td><td>SELL saat retest, target POC 3.607</td><td>Close di atas high penolakan</td></tr>
</tbody>
</table>
<div class="example-box"><strong>JALANNYA HARI</strong><p>London menguji 3.616 dan close M30 di 3.613: skenario ditolak. Retest 3.615, SELL, SL 3.618,5, target 3.607. Risiko 3,5 dolar dan potensi 8 dolar (RR 1:2,3). Lot 0,01 dengan SL 35 pips pada kurs ilustrasi sekitar Rp64.500, jadi pada modal Rp2 juta setup ini dilewati atau memakai akun cent.</p></div>
<h3>Kolom backtest</h3>
<p>Tanggal, posisi open, bentuk profil, skenario, sentuhan level (ya/tidak), hasil dalam R, gerak maksimum searah, gerak maksimum berlawanan, dan ada/tidaknya berita.</p>
`;

const level20 = {
  title: "VOLUME PROFILE DAN VWAP UNTUK XAUUSD",
  description:
    "POC, value area, HVN/LVN, beda volume spot dan futures emas, bentuk profil, VWAP, anchored VWAP, dan model eksekusi.",
  lessons: [
    { title: "Membaca Volume Profile", content: materi1 },
    { title: "Spot, Futures, dan Konversi Level", content: materi2 },
    { title: "Bentuk Profil dan Konteks Harian", content: materi3 },
    { title: "VWAP dan Anchored VWAP", content: materi4 },
    { title: "Model Eksekusi dan Studi Kasus", content: materi5 },
    { title: "Profil Sesi, Naked POC, dan Perpindahan Nilai", content: materi6 },
    { title: "Studi Kasus Satu Hari dan Backtest", content: materi7 }
  ]
};

export default level20;
