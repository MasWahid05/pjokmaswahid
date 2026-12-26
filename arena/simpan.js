/* Lapisan penyimpanan. Data dipecah per dokumen: meta, room/<id>, room/<id>/murid/<id>.
   Hanya dokumen yang berubah yang ditulis. Untuk mode online cukup ganti baca/tulis/hapus di bawah dengan Firestore. */
(function (W) {
  const AW = "arena2/", cadangan = {}; const L = W.localStorage;
  const LOKAL = { baca() { const o = {}; for (let i = 0; i < L.length; i++) { const k = L.key(i); if (k.startsWith(AW)) o[k.slice(AW.length)] = JSON.parse(L.getItem(k)); } return o; }, tulis: (jalur, isi) => L.setItem(AW + jalur, isi), hapus: jalur => L.removeItem(AW + jalur) };
  function pecah(DB) { const o = { meta: { v: DB.v, guruPin: DB.guruPin } }; for (const r of Object.values(DB.room)) { const { murid, ...x } = r; o["room/" + r.id] = x; for (const m of Object.values(murid)) o[`room/${r.id}/murid/${m.id}`] = m; } return o; }
  W.SIMPAN = {
    muat() { let o; try { o = LOKAL.baca(); } catch (e) { return null; } if (!o.meta) return null; const DB = { v: o.meta.v, guruPin: o.meta.guruPin, room: {} }; for (const [k, x] of Object.entries(o)) { cadangan[k] = JSON.stringify(x); const p = k.split("/"); if (p.length === 2) DB.room[p[1]] = Object.assign({}, x, { murid: {} }); } for (const [k, x] of Object.entries(o)) { const p = k.split("/"); if (p.length === 4 && DB.room[p[1]]) DB.room[p[1]].murid[p[3]] = x; } return DB; },
    simpan(DB) { if (W.ONLINE && W.ONLINE.ada()) return W.ONLINE.simpan(DB); const o = pecah(DB), ubah = []; for (const k in o) { const s = JSON.stringify(o[k]); if (cadangan[k] !== s) { LOKAL.tulis(k, s); cadangan[k] = s; ubah.push(k); } } for (const k in cadangan) if (!(k in o)) { LOKAL.hapus(k); delete cadangan[k]; ubah.push("-" + k); } return ubah; } };
})(window);
