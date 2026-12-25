/* PENJASKU Arena: aturan permainan murni (tanpa tampilan), supaya bisa diuji. */
(function (W) {
  // bintang = bintang per tingkat; tiap rank punya tingkat III, II, I
  const RANK = [
    { n: "Rookie", b: 3, s: "Your journey begins!", w: ["#e0a063", "#8a4f22"] }, { n: "Fighter", b: 3, s: "Never back down!", w: ["#c3ccd6", "#566173"] },
    { n: "Knight", b: 4, s: "Strong and fair!", w: ["#eef4fb", "#8296b0"] }, { n: "Golden Eagle", b: 4, s: "Fly higher!", w: ["#ffd84a", "#c07a00"] },
    { n: "Storm", b: 5, s: "Unstoppable!", w: ["#4cc9ff", "#0a4fae"] }, { n: "Titan", b: 5, s: "Unleash your power!", w: ["#c08bff", "#5a1fb0"] },
    { n: "Phoenix", b: 5, s: "Rise from the fire!", w: ["#ff7a45", "#b3121d"] }, { n: "Immortal Legend", b: 0, s: "Your name lives forever!", w: ["#fff0a0", "#e06a00"] }];
  const ROM = ["III", "II", "I"], AMAN = 18, PUNCAK = RANK.reduce((a, r) => a + r.b * 3, 0);
  function pangkat(total) { let t = Math.max(0, total | 0);
    for (let i = 0; i < 7; i++) { const r = RANK[i]; if (t < r.b * 3) { const d = Math.floor(t / r.b); return { i, d, isi: t % r.b, maks: r.b, nama: r.n, teks: r.n + " " + ROM[d] }; } t -= r.b * 3; }
    return { i: 7, d: 0, isi: t, maks: 0, nama: "Immortal Legend", teks: "Immortal Legend" }; }
  // menang +1, tiap menang beruntun ketiga dst. +2; kalah -1 kecuali masih Rookie/Fighter
  const hasilRanked = (total, beruntun, menang) => menang ? { total: total + (beruntun + 1 >= 3 ? 2 : 1), beruntun: beruntun + 1 } : { total: total <= AMAN ? total : total - 1, beruntun: 0 };
  const butuh = l => 100 + (l - 1) * 40;
  function level(exp) { let l = 1, e = exp | 0; while (e >= butuh(l)) { e -= butuh(l); l++; } return { l, isi: e, maks: butuh(l) }; }
  const BATAS = 400; // EXP harian dari layar; misi lapangan tidak dibatasi
  function beriExp(m, n, hari, lapangan) { if (m.hari !== hari) { m.hari = hari; m.expHari = 0; m.mainHari = 0; m.petiHari = 0; m.quest = {}; }
    const d = lapangan ? n : Math.max(0, Math.min(n, BATAS - (m.expHari || 0))); m.exp += d; m.expSeason = (m.expSeason || 0) + d; if (!lapangan) m.expHari = (m.expHari || 0) + d; return d; }
  const resetSeason = total => Math.floor(total / 2);
  const SEASON = [{ n: "Preseason", t: "Pemanasan sebelum season pertama", akhir: "2027-01-03" }, { n: "Season 1: Rise of Speed", t: "Tema lari dan atletik", akhir: "2027-03-31" }, { n: "Season 2: Power of Unity", t: "Tema permainan tim", akhir: "2027-06-30" }];
  const season = i => SEASON[i] || { n: "Season " + i, t: "Tantangan baru", akhir: null };
  const acak = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // soal seragam: pilihan diacak, kunci ikut berpindah
  function siapSoal(q, bab) { if (!q.o) return { q: q.q, o: ["Benar", "Salah"], b: q.b ? 0 : 1, e: q.e, bab, bs: 1 }; const u = acak(q.o.map((_, i) => i)); return { q: q.q, o: u.map(i => q.o[i]), b: u.indexOf(q.b), e: q.e, bab }; }
  const ambil = (A, babs, n, jenis) => { let L = babs.flatMap(b => [...(jenis !== "bs" ? A[b].kuis.map(q => [q, b]) : []), ...(jenis !== "pg" ? A[b].bs.map(q => [q, b]) : [])]); return acak(L).slice(0, n).map(([q, b]) => siapSoal(q, b)); };
  const nilaiJawab = (benar, sisa, waktu) => benar ? 100 + Math.round(100 * Math.max(0, sisa) / waktu) : 0;
  const HARIAN = [
    { id: "menang", n: "Menang 1 Ranked Match", t: 1 }, { id: "main", n: "Main 2 Ranked Match", t: 2 }, { id: "tahap", n: "Selesaikan 1 tahap Adventure", t: 1 }, { id: "benar", n: "Jawab 15 soal dengan benar", t: 15 }];
  const GERAK = [{ id: "g0", n: "Squat 10 kali", a: { g: "squat" }, d: 40, p: ["Kaki selebar bahu", "Pinggul ke belakang", "Lutut searah jari kaki"] }, { id: "g1", n: "Lompat bintang 15 kali", a: { g: "bintang" }, d: 40, p: ["Buka tutup kaki dan lengan", "Mendarat lembut", "Napas teratur"] }, { id: "g2", n: "Seimbang satu kaki 30 detik", a: { g: "bangau" }, d: 35, p: ["Pandangan ke satu titik", "Badan tegak", "Ganti kaki di tengah waktu"] }, { id: "g3", n: "Lunge 5 kali tiap kaki", a: { g: "lunge" }, d: 40, p: ["Langkah lebar ke depan", "Badan tegak", "Lutut depan searah jari kaki"] }];
  const angka = h => [...h].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const questHari = h => { const x = angka(h), i = x % 4, j = (i + 1 + (x >>> 3) % 3) % 4; return [HARIAN[i], HARIAN[j], Object.assign({ t: 1, gerak: 1 }, GERAK[(x >>> 5) % 4])]; };
  const TIM = [["Red Hawks", "#ff4b3e"], ["Blue Sharks", "#1e9bff"], ["Green Cobras", "#1fbf75"], ["Yellow Tigers", "#ffc21f"]];
  function gelar(L) { const top = (f, min) => { const x = L.map(m => [f(m), m]).filter(x => x[0] >= min).sort((a, b) => b[0] - a[0])[0]; return x && x[1].id; };
    return { "The Conqueror": top(m => m.bintang, 1), "Ruler of the Field": top(m => m.misiSah || 0, 1), "Lightning Brain": top(m => m.nBenar >= 10 ? 1000 - m.wBenar / m.nBenar : 0, 1), "The Unbreakable": top(m => m.hariMain || 0, 2) }; }
  // Peti Hadiah: tiap 3 permainan berhasil = 1 peti, paling banyak 4 peti sehari. Tidak pernah dijual.
  const PETI = 3, PETI_MAKS = 4;
  const lengkapi = m => { for (const [k, v] of Object.entries({ peti: 0, petiIsi: 0, petiHari: 0, streak: 0, sejakEpic: 0 })) m[k] ??= v; m.kartu ??= {}; m.rekor ??= {}; m.salah ??= []; return m; };
  function isiPeti(m) { if (m.petiHari >= PETI_MAKS) return false; if (++m.petiIsi >= PETI) { m.petiIsi = 0; m.petiHari++; m.peti++; return true; } return false; }
  // peti kesepuluh tanpa Epic pasti berisi Epic atau lebih; kartu kembar ditukar koin
  function bukaPeti(m, KT, r = Math.random) { if (m.peti < 1) return null; m.peti--; let x = r() * 100, l = 0; while (l < 3 && x >= KT.BOBOT[l]) x -= KT.BOBOT[l++]; if (l < 2 && m.sejakEpic >= 9) l = 2; m.sejakEpic = l >= 2 ? 0 : m.sejakEpic + 1;
    const L = KT.K.filter(k => k.r === l), k = L[Math.floor(r() * L.length)], kembar = !!m.kartu[k.id]; m.kartu[k.id] = (m.kartu[k.id] || 0) + 1; const koin = 10 + Math.floor(r() * 16) + (kembar ? KT.GANTI[l] : 0); m.koin += koin; return { k, kembar, koin }; }
  // Login Streak: absen tidak menghapus hitungan
  const STREAK = [10, 15, 20, "peti", 25, 30, "peti"];
  function klaimStreak(m, hari) { if (m.klaim === hari) return null; m.klaim = hari; const h = STREAK[m.streak++ % 7]; if (h === "peti") m.peti++; else m.koin += h; return h; }
  // Soal Balas Dendam: soal yang salah muncul lagi mulai besok
  function catatSalah(m, q, hari) { const x = m.salah.find(s => s.q === q); if (x) x.h = hari; else { m.salah.push({ q, h: hari }); if (m.salah.length > 60) m.salah.shift(); } }
  const siapBalas = (m, hari) => m.salah.filter(s => s.h < hari);
  function cariSoal(A, q) { for (let b = 0; b < A.length; b++) { const s = A[b].kuis.find(x => x.q === q) || A[b].bs.find(x => x.q === q); if (s) return siapSoal(s, b); } return null; }
  const tiga = s => { if (s.o.length <= 3) return s; const b = s.o[s.b], o = acak([b, ...acak(s.o.filter(x => x !== b)).slice(0, 2)]); return Object.assign({}, s, { o, b: o.indexOf(b) }); };
  W.INTI = { PETI, PETI_MAKS, lengkapi, isiPeti, bukaPeti, STREAK, klaimStreak, catatSalah, siapBalas, cariSoal, tiga, RANK, ROM, AMAN, PUNCAK, pangkat, hasilRanked, level, butuh, BATAS, beriExp, resetSeason, SEASON, season, acak, siapSoal, ambil, nilaiJawab, questHari, GERAK, TIM, gelar };
})(typeof window !== "undefined" ? window : globalThis);
