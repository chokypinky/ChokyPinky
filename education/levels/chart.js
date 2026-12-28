// Candle simulasi (bukan data asli), bentuk tetap setiap dimuat
export function chart(title, anchors, { period = 0, mark = [] } = {}) {
  let seed = 11, prev = anchors[0];
  const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const c = Array.from({ length: 56 }, (_, i) => {
    const p = i / 55 * (anchors.length - 1), k = Math.floor(p);
    const base = anchors[k] + ((anchors[k + 1] ?? anchors[k]) - anchors[k]) * (p - k);
    const o = prev, cl = base + (rnd() - 0.5) * 4;
    prev = cl;
    return [o, Math.max(o, cl) + rnd() * 2, Math.min(o, cl) - rnd() * 2, cl];
  });
  const hi = Math.max(...c.map(v => v[1])) + 3, lo = Math.min(...c.map(v => v[2])) - 3;
  const y = v => 20 + (hi - v) / (hi - lo) * 250, x = i => 16 + i * 12;
  let s = [0, 1, 2, 3, 4].map(n => { const v = lo + (hi - lo) * n / 4;
    return `<line x1="8" x2="690" y1="${y(v)}" y2="${y(v)}" stroke="#252d3b"/><text x="696" y="${y(v) + 4}" font-size="10" fill="#8b93a3">${v.toFixed(1)}</text>`; }).join('');
  s += c.map(([o, h, l, cl], i) => { const col = cl >= o ? '#16c784' : '#ea3943';
    return `<line x1="${x(i)}" x2="${x(i)}" y1="${y(h)}" y2="${y(l)}" stroke="${col}"/><rect x="${x(i) - 4}" y="${y(Math.max(o, cl))}" width="8" height="${Math.max(1.5, Math.abs(y(o) - y(cl)))}" fill="${col}"/>`; }).join('');
  if (period) { // garis SMA
    const pts = c.map((_, i) => i < period - 1 ? '' : `${x(i)},${y(c.slice(i - period + 1, i + 1).reduce((a, v) => a + v[3], 0) / period)}`).join(' ');
    s += `<polyline points="${pts}" fill="none" stroke="#f5c451" stroke-width="2"/>`;
  }
  s += mark.map(([i, label]) => `<text x="${x(i)}" y="${y(c[i][1]) - 7}" font-size="11" text-anchor="middle" fill="#4da3ff">${label}</text>`).join('');
  return `<div style="margin:18px 0;background:#10131a;border:1px solid #252d3b;border-radius:12px;overflow:hidden"><div style="padding:10px 14px;color:#f5c451;font-weight:700">${title} <small style="color:#8b93a3">· simulasi</small></div><svg viewBox="0 0 740 290" style="width:100%;height:auto;display:block">${s}</svg></div>`;
}

