/* SINYAL: peringatan saat internet mati, dan lanjut sendiri setelah internet stabil.
   Selama peringatan tampil, jam permainan berhenti (performance.now dan requestAnimationFrame), jadi waktu menjawab tidak habis. Dimuat paling awal. */
(function (W) {
  const P = W.performance, jam = P.now.bind(P), minta = W.requestAnimationFrame.bind(W), batal = W.cancelAnimationFrame.bind(W), tahan = new Map(); let mati = false, sejak = 0, geser = 0;
  P.now = () => (mati ? sejak : jam()) - geser;
  W.requestAnimationFrame = f => { const id = minta(t => { if (mati) tahan.set(id, f); else f(t - geser); }); return id; };
  W.cancelAnimationFrame = id => { tahan.delete(id); batal(id); };
  const lepas = () => minta(t => { for (const [id, f] of [...tahan]) if (tahan.delete(id)) f(t - geser); });
  const ada = /^https?:$/.test(W.location.protocol), D = W.document; let kotak = null, ya = 0, gagal = 0, sibuk = false, tm = 0, fokus = null;
  async function ping() { const a = new AbortController(), b = setTimeout(() => a.abort(), 10000); try { const r = await fetch("sinyal.txt?" + Date.now(), { cache: "no-store", signal: a.signal }); return r.ok && (await r.text()).trim() === "ok"; } catch (e) { return false; } finally { clearTimeout(b); } }
  function putus() { if (mati) return; sejak = jam(); mati = true; ya = 0; fokus = D.activeElement; const app = D.getElementById("app"); if (app) app.inert = true;
    kotak = D.createElement("div"); kotak.className = "sny"; kotak.setAttribute("role", "alertdialog"); kotak.setAttribute("aria-labelledby", "snj"); kotak.innerHTML = `<div class="kt"><svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="#ffc91f" stroke-width="4" stroke-linecap="round"><path d="M6 19q18-15 36 0M13 27q11-9 22 0M20 34q4-3 8 0"/><path d="M8 6l32 36" stroke="#ff5b4a"/></g></svg><h2 id="snj">Internet terputus</h2><p>Permainanmu berhenti sebentar dan tidak hilang. Periksa Wi-Fi atau kuota data.</p><p class="sns" role="status">Menunggu internet...</p><button type="button" class="tb u">Coba sekarang</button></div>`; D.body.append(kotak); const b = kotak.querySelector("button"); b.onclick = periksa; b.focus(); }
  function sambung() { geser += jam() - sejak; mati = false; gagal = 0; const app = D.getElementById("app"); if (app) app.inert = false; kotak.remove(); kotak = null; lepas(); if (fokus && fokus.isConnected) fokus.focus(); const A = W.ARENA; if (!A) return; A.pesan("Internet tersambung lagi. Lanjut!");
    const O = W.ONLINE; if (!O || !O.ada()) return; if (O.aktif()) O.flush().catch(() => { }); else { const s = D.querySelector("#app .masuk .salah"); if (D.querySelector("#app .masuk") && (O.luring(A.data()) || s && /[Ii]nternet/.test(s.textContent))) A.KE.masuk(); } }
  /* dua kali gagal berturut-turut = putus; dua kali berhasil berturut-turut = stabil */
  async function periksa() { if (!ada || sibuk) return; clearTimeout(tm); sibuk = true; const ok = await ping(); sibuk = false; let j = 25000;
    if (mati) { ya = ok ? ya + 1 : 0; if (ya > 1) sambung(); else { kotak.querySelector(".sns").textContent = ya ? "Internet kembali, memastikan stabil..." : "Menunggu internet..."; j = ya ? 1200 : 2500; } }
    else if (ok) gagal = 0; else if (++gagal > 1) { putus(); j = 2500; } else j = 1200;
    tm = setTimeout(tunggu, j); }
  const tunggu = () => D.hidden ? tm = setTimeout(tunggu, 5000) : periksa();
  if (ada) { W.addEventListener("offline", () => { gagal = 1; periksa(); }); W.addEventListener("online", periksa); D.addEventListener("visibilitychange", () => { if (!D.hidden) periksa(); }); W.addEventListener("load", () => { tm = setTimeout(tunggu, 5000); }); }
  W.SINYAL = { periksa, mati: () => mati };
})(window);
