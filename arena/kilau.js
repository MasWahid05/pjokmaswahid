/* KILAU: efek 2D untuk layar peti, rank up, dan hadiah. Satu kanvas kecil per efek, hilang sendiri. */
(function (W) {
  const tenang = () => matchMedia("(prefers-reduced-motion:reduce)").matches, r = Math.random;
  /* ledak(el, {warna, n, dari:[x%,y%], naik, lama}) */
  function ledak(el, { warna = ["#ffd447", "#ffffff", "#ff9ed0"], n = 60, dari = [50, 50], naik = 0, lama = 1700, kuat = 1 } = {}) {
    if (!el || tenang()) return; const c = document.createElement("canvas"), k = Math.min(1.5, devicePixelRatio || 1), w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; c.className = "klw"; c.setAttribute("aria-hidden", "true"); c.width = w * k; c.height = h * k; el.append(c); const g = c.getContext("2d"), s = Math.min(w, h) / 420 * kuat;
    const L = Array.from({ length: n }, (_, i) => { const a = r() * 6.3, v = (90 + r() * 330) * s; return { x: w * dari[0] / 100, y: h * dari[1] / 100, vx: Math.cos(a) * v, vy: Math.sin(a) * v - naik * s, c: warna[i % warna.length], d: (4 + r() * 9) * Math.max(.7, s), t: .55 + r() * .45, b: i % 3, a: r() * 6, p: r() * 8 - 4 }; });
    let t0 = 0, t1 = 0; const maju = t => { if (!c.isConnected) return; t0 ||= t; const u = (t - t0) / lama, dt = Math.min(.04, (t - (t1 || t)) / 1000); t1 = t; if (u >= 1) return c.remove(); g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h);
      for (const q of L) { const f = u / q.t; if (f >= 1) continue; q.vx *= 1 - 1.7 * dt; q.vy = q.vy * (1 - 1.7 * dt) + 260 * s * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.a += q.p * dt; const d = q.d * (1 - f * .6); g.globalAlpha = f < .7 ? 1 : (1 - f) / .3; g.fillStyle = q.c; g.save(); g.translate(q.x, q.y); g.rotate(q.a); g.beginPath(); if (q.b === 0) { for (let i = 0; i < 8; i++) { const e = i * Math.PI / 4, z = i % 2 ? d * .35 : d * 1.5; g.lineTo(Math.cos(e) * z, Math.sin(e) * z); } } else if (q.b === 1) g.arc(0, 0, d * .6, 0, 7); else g.rect(-d * .7, -d * .35, d * 1.4, d * .7); g.fill(); g.restore(); }
      requestAnimationFrame(maju); }; requestAnimationFrame(maju); }
  /* sinar berputar pelan di belakang benda */
  const sinar = w => `<i class="snr" style="--s:${w}" aria-hidden="true"></i>`;
  /* lambang tersusun dari pecahan */
  const pecah = svg => { if (tenang()) return svg; const T = [], n = 10; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, b = (i + 1) / n * 6.2832, p = (x, d) => `${(50 + Math.cos(x) * d).toFixed(1)}% ${(50 + Math.sin(x) * d).toFixed(1)}%`, m = (a + b) / 2; T.push(`<div style="clip-path:polygon(50% 50%,${p(a - .02, 110)},${p(b + .02, 110)});--x:${(Math.cos(m) * 150).toFixed(0)}%;--y:${(Math.sin(m) * 150).toFixed(0)}%;--r:${(r() * 300 - 150).toFixed(0)}deg;animation-delay:${(.05 * i).toFixed(2)}s"${i ? ' aria-hidden="true"' : ""}>${svg}</div>`); } return `<div class="pcl">${T.join("")}</div>`; };
  W.KILAU = { ledak, sinar, pecah, tenang };
})(window);
