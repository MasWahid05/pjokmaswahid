/* KAWAT: satu-satunya bagian yang berbicara dengan Firebase. Dimuat hanya bila ARENA_ONLINE terisi. */
(function (W) {
  const V = "https://www.gstatic.com/firebasejs/10.12.2/"; let F = null, A = null, au = null, db = null;
  async function siap() { if (db) return; const [a, b, c] = await Promise.all([import(V + "firebase-app.js"), import(V + "firebase-auth.js"), import(V + "firebase-firestore.js")]); const app = a.initializeApp(W.ARENA_ONLINE); A = b; F = c; au = b.getAuth(app); await au.authStateReady(); db = c.getFirestore(app); }
  /* tanpa internet Firestore menunggu tanpa akhir; setelah 12 detik dianggap belum terkirim */
  const tepat = p => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error("jaringan")), 12000))]);
  const rf = p => F.doc(db, ...p.split("/")), isi = o => { const x = Object.assign({}, o); for (const k in x) if (x[k] === "@waktu") x[k] = F.serverTimestamp(); return x; };
  const org = u => u ? { uid: u.uid, tamu: u.isAnonymous, email: u.email || "", nama: u.displayName || "" } : null;
  W.KAWAT = {
    async sesi() { await siap(); return org(au.currentUser); },
    async tamu() { await siap(); if (au.currentUser && au.currentUser.isAnonymous) return org(au.currentUser); return org((await A.signInAnonymously(au)).user); },
    async google() { await siap(); const p = new A.GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" }); return org((await A.signInWithPopup(au, p)).user); },
    async keluar() { await siap(); await A.signOut(au); },
    async baca(p) { await siap(); const d = await F.getDoc(rf(p)); return d.exists() ? d.data() : null; },
    async daftar(p, w) { await siap(); const c = F.collection(db, ...p.split("/")), s = await F.getDocs(w ? F.query(c, F.where(w[0], "==", w[1])) : c), o = {}; s.forEach(d => o[d.id] = d.data()); return o; },
    /* semua berhasil atau semua gagal; isi null berarti hapus */
    async tulis(L) { await siap(); for (let i = 0; i < L.length; i += 400) { const b = F.writeBatch(db); L.slice(i, i + 400).forEach(([p, o]) => o ? b.set(rf(p), isi(o)) : b.delete(rf(p))); await tepat(b.commit()); } },
    dengar(p, f) { return F.onSnapshot(rf(p), d => f(d.exists() ? d.data() : null), () => { }); },
    dengarDaftar(p, w, f) { return F.onSnapshot(F.query(F.collection(db, ...p.split("/")), F.where(w[0], "==", w[1])), s => { const o = {}; s.forEach(d => o[d.id] = d.data()); f(o); }, () => { }); }
  };
})(window);
