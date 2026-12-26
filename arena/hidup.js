/* POTRET HIDUP: foto tokoh di daftar, papan, dan Shop sesekali berganti wajah lucu dan bergoyang. */
(function (W) {
  const JML = 5, tenang = matchMedia("(prefers-reduced-motion:reduce)"), siap = {};
  const muat = u => siap[u] ??= new Promise(ok => { const i = new Image(); i.onload = () => ok(true); i.onerror = () => { delete siap[u]; ok(false); }; i.src = u; });
  const terlihat = e => { const r = e.getBoundingClientRect(); return r.width > 30 && r.bottom > 0 && r.top < innerHeight; };
  async function kedip() { if (document.hidden || tenang.matches) return 0; const L = [...document.querySelectorAll('#app img[src^="tokoh/"]:not([src*="wajah/"]),#app img.ft[src^="data:"],#app .org')].filter(e => !e.dataset.hd && terlihat(e)); if (!L.length) return 0;
    const e = L[Math.floor(Math.random() * L.length)], asli = e.getAttribute("src"), id = (asli.match(/^tokoh\/(\w+)\.png$/) || [])[1]; e.dataset.hd = 1; let n = 0;
    if (id) { const u = `tokoh/wajah/${id}-${1 + Math.floor(Math.random() * JML)}.webp`; if (await muat(u) && e.isConnected && e.getAttribute("src") === asli) { e.src = u; n = 1; } }
    e.classList.add("sp-hd"); setTimeout(() => { if (n) e.src = asli; e.classList.remove("sp-hd"); delete e.dataset.hd; }, 1250); return 1; }
  setInterval(kedip, 1700); W.HIDUP = { kedip, JML };
})(window);
