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
  /* KOIN hanya didapat dari belajar (aturan v11). Permainan, peti, roda, dan absen memberi EXP atau kartu. */
  const KOIN = { langkah: 5, ujian: 20, ujian3: 10, boss: 40, ingat: 5, quest: 5, lapangan: 50 };
  /* koin satu langkah belajar; lama = bintang yang sudah pernah didapat. Mengulang tidak memberi koin, kecuali ujian yang naik menjadi 3 bintang */
  const koinLangkah = (id, btg = 1, lama = 0) => !btg ? 0 : id === "kuis" ? (lama ? 0 : KOIN.ujian) + (btg === 3 && lama < 3 ? KOIN.ujian3 : 0) : lama ? 0 : id === "boss" ? KOIN.boss : KOIN.langkah;
  /* mengingat materi lama: sekali sehari */
  const koinIngat = (m, hari) => { if (m.koinIngat === hari) return 0; m.koinIngat = hari; return KOIN.ingat; };
  const naikHarga = h => h ? Math.round(h * 1.5 / 5) * 5 : h;
  const butuh = l => 100 + (l - 1) * 40;
  function level(exp) { let l = 1, e = exp | 0; while (e >= butuh(l)) { e -= butuh(l); l++; } return { l, isi: e, maks: butuh(l) }; }
  const BATAS = 400; // EXP harian dari layar; misi lapangan tidak dibatasi
  function beriExp(m, n, hari, lapangan) { if (m.hari !== hari) { m.hari = hari; m.expHari = 0; m.mainHari = 0; m.petiHari = 0; m.quest = {}; }
    const d = lapangan ? n : Math.max(0, Math.min(n, (W.ATUR ? W.ATUR.n("batasExp") : BATAS) - (m.expHari || 0))); m.exp += d; m.expSeason = (m.expSeason || 0) + d; if (!lapangan) m.expHari = (m.expHari || 0) + d; return d; }
  const resetSeason = total => Math.floor(total / 2);
  const SEASON = [{ n: "Preseason", t: "Pemanasan sebelum season pertama", akhir: "2027-01-03" }, { n: "Season 1: Rise of Speed", t: "Tema lari dan atletik", akhir: "2027-03-31" }, { n: "Season 2: Power of Unity", t: "Tema permainan tim", akhir: "2027-06-30" }];
  const season = i => SEASON[i] || { n: "Season " + i, t: "Tantangan baru", akhir: null };
  const acak = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // soal seragam: pilihan diacak, kunci ikut berpindah
  function siapSoal(q, bab) { if (!q.o) return { q: q.q, o: ["Benar", "Salah"], b: q.b ? 0 : 1, e: q.e, bab, bs: 1 }; const u = acak(q.o.map((_, i) => i)); return { q: q.q, o: u.map(i => q.o[i]), b: u.indexOf(q.b), e: q.e, bab }; }
  const ambil = (A, babs, n, jenis) => { let L = babs.flatMap(b => [...(jenis !== "bs" ? A[b].kuis.map(q => [q, b]) : []), ...(jenis !== "pg" ? A[b].bs.map(q => [q, b]) : [])]); return acak(L).slice(0, n).map(([q, b]) => siapSoal(q, b)); };
  const nilaiJawab = (benar, sisa, waktu) => benar ? 100 + Math.round(100 * Math.max(0, sisa) / waktu) : 0;
  const HARIAN = [
    { id: "menang", n: "Menang 1 Ranked Match", t: 1 }, { id: "main", n: "Main 2 Ranked Match", t: 2 }, { id: "tahap", n: "Selesaikan 1 tahap Adventure", t: 1 }, { id: "benar", n: "Jawab 15 soal dengan benar", t: 15 }, { id: "lantai", n: "Lewati 3 lantai Stadium Tower", t: 3 }, { id: "game", n: "Main 2 Mini Games", t: 2 }];
  const GERAK = [{ id: "g4", n: "Lari di tempat 40 detik", a: { g: "lutut" }, d: 40, p: ["Lutut diangkat bergantian", "Lengan mengayun", "Mendarat dengan ujung kaki"] }, { id: "g5", n: "Plank 20 detik", a: { g: "plank" }, d: 25, p: ["Siku di bawah bahu", "Badan lurus", "Napas teratur"] }, { id: "g6", n: "Regang paha kiri dan kanan", a: { g: "peregpaha" }, d: 40, p: ["Pegangan pada dinding kalau perlu", "Tarik pelan, jangan dihentak", "Ganti kaki di tengah waktu"] }, { id: "g7", n: "Kapal terbang tiap kaki", a: { g: "kapal" }, d: 40, p: ["Badan condong ke depan", "Lengan dibuka", "Ganti kaki di tengah waktu"] }, { id: "g8", n: "Lompat tali tanpa tali", a: { g: "lompattali" }, d: 40, p: ["Loncat rendah dan ringan", "Putar pergelangan tangan", "Mendarat lembut"] }, { id: "g9", n: "Engklek 10 langkah tiap kaki", a: { g: "engklek" }, d: 40, p: ["Loncat dengan satu kaki", "Lutut sedikit ditekuk", "Ganti kaki"] }, { id: "g0", n: "Squat 10 kali", a: { g: "squat" }, d: 40, p: ["Kaki selebar bahu", "Pinggul ke belakang", "Lutut searah jari kaki"] }, { id: "g1", n: "Lompat bintang 15 kali", a: { g: "bintang" }, d: 40, p: ["Buka tutup kaki dan lengan", "Mendarat lembut", "Napas teratur"] }, { id: "g2", n: "Seimbang satu kaki 30 detik", a: { g: "bangau" }, d: 35, p: ["Pandangan ke satu titik", "Badan tegak", "Ganti kaki di tengah waktu"] }, { id: "g3", n: "Lunge 5 kali tiap kaki", a: { g: "lunge" }, d: 40, p: ["Langkah lebar ke depan", "Badan tegak", "Lutut depan searah jari kaki"] }];
  const angka = h => [...h].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const questHari = (h, ranked = true) => { const x = angka(h), H = ranked ? HARIAN : HARIAN.filter(q => q.id !== "menang" && q.id !== "main"), n = H.length, i = x % n, j = (i + 1 + (x >>> 3) % (n - 1)) % n; return [H[i], H[j], Object.assign({ t: 1, gerak: 1 }, GERAK[(x >>> 5) % GERAK.length])]; };
  const TIM = [["Red Hawks", "#ff4b3e"], ["Blue Sharks", "#1e9bff"], ["Green Cobras", "#1fbf75"], ["Yellow Tigers", "#ffc21f"]];
  function gelar(L) { const top = (f, min) => { const x = L.map(m => [f(m), m]).filter(x => x[0] >= min).sort((a, b) => b[0] - a[0])[0]; return x && x[1].id; };
    return { "The Conqueror": top(m => m.bintang, 1), "Ruler of the Field": top(m => m.misiSah || 0, 1), "Lightning Brain": top(m => m.nBenar >= 10 ? 1000 - m.wBenar / m.nBenar : 0, 1), "The Unbreakable": top(m => m.hariMain || 0, 2) }; }
  // Peti Hadiah: tiap 3 permainan berhasil = 1 peti, paling banyak 4 peti sehari. Tidak pernah dijual.
  const PETI = 3, PETI_MAKS = 4;
  const lengkapi = m => { for (const [k, v] of Object.entries({ peti: 0, petiIsi: 0, petiHari: 0, streak: 0, sejakEpic: 0 })) m[k] ??= v; m.kartu ??= {}; m.rekor ??= {}; m.salah ??= []; m.lihat ??= {}; m.total ??= {}; m.latih ??= {}; m.award ??= {}; m.track ??= 0; m.deck ??= []; m.punyaTokoh ??= []; m.punyaGaya ??= []; m.punyaPose ??= []; m.punyaJejak ??= []; m.jejak ??= "tanpa"; m.rahasia ??= {}; m.paham ??= {}; m.lanjut ??= {}; m.tebak ??= { n: 0, t: 0, u: 0 }; m.pet ??= { a: null, p: {} }; m.ev ??= { w: -1, n: 0, ambil: 0 }; m.markas ??= { punya: [], pasang: {} }; for (const id of ["giring", "squat", "lari"]) m.kartu[id] ??= 1; if (m.deck.length !== 3) m.deck = ["giring", "squat", "lari"]; if (m.tokoh === "a") m.tokoh = "bima"; if (m.tokoh === "b") m.tokoh = "sari"; if (W.GAYAKU) W.GAYAKU.pindah(m); return m; };
  function isiPeti(m) { if (m.petiHari >= PETI_MAKS) return false; if (++m.petiIsi >= PETI) { m.petiIsi = 0; m.petiHari++; m.peti++; return true; } return false; }
  // peti kesepuluh tanpa Epic pasti berisi Epic atau lebih; kartu kembar ditukar EXP
  function bukaPeti(m, KT, r = Math.random, minimal = 0) { if (minimal) m.peti++; if (m.peti < 1) return null; m.peti--; let x = r() * 100, l = 0; while (l < 3 && x >= KT.BOBOT[l]) x -= KT.BOBOT[l++]; l = Math.max(l, minimal); if (l < 2 && m.sejakEpic >= 9) l = 2; m.sejakEpic = l >= 2 ? 0 : m.sejakEpic + 1;
    const L = KT.K.filter(k => k.r === l), k = L[Math.floor(r() * L.length)], kembar = !!m.kartu[k.id]; m.kartu[k.id] = (m.kartu[k.id] || 0) + 1; const exp = beriExp(m, 5 + Math.floor(r() * 8) + (kembar ? KT.GANTI[l] : 0), m.hari); return { k, kembar, exp }; }
  // Lebur: 3 lembar kartu yang sama menjadi 1 kartu yang satu tingkat lebih langka (yang belum dimiliki didahulukan); minimal 1 lembar tetap disimpan
  const bisaLebur = (m, k) => !!k && !k.ev && k.r < 3 && (m.kartu[k.id] || 0) >= 4;
  function lebur(m, KT, id, r = Math.random) { const k = KT.K.find(x => x.id === id); if (!bisaLebur(m, k)) return null; const L = KT.K.filter(x => x.r === k.r + 1), B = L.filter(x => !m.kartu[x.id]), P = B.length ? B : L, h = P[Math.floor(r() * P.length)]; m.kartu[id] -= 3; m.kartu[h.id] = (m.kartu[h.id] || 0) + 1; return h; }
  // Roda Harian: gratis, sekali sehari sesudah semua quest diambil
  const RODA = [["20 EXP", "exp", 20, 24], ["1 peti", "peti", 1, 16], ["30 EXP", "exp", 30, 20], ["Pet +8", "pet", 8, 14], ["40 EXP", "exp", 40, 14], ["60 EXP", "exp", 60, 7], ["12 medali", "medali", 12, 4], ["Epic Card", "epic", 1, 1]];
  function putarRoda(m, hari, r = Math.random) { if (m.roda === hari) return -1; m.roda = hari; let x = r() * RODA.reduce((a, b) => a + b[3], 0), i = 0; while (i < RODA.length - 1 && x >= RODA[i][3]) x -= RODA[i++][3]; return i; }
  // Login Streak: angka = EXP; absen tidak menghapus hitungan
  const STREAK = [10, 15, 20, "peti", 25, 30, "peti"];
  function klaimStreak(m, hari) { if (m.klaim === hari) return null; m.klaim = hari; const h = STREAK[m.streak++ % 7]; if (h === "peti") m.peti++; else beriExp(m, h, hari); return h; }
  // Soal Balas Dendam: soal yang salah muncul lagi mulai besok
  function catatSalah(m, q, hari) { const x = m.salah.find(s => s.q === q); if (x) x.h = hari; else { m.salah.push({ q, h: hari }); if (m.salah.length > 60) m.salah.shift(); } }
  const siapBalas = (m, hari) => m.salah.filter(s => s.h < hari);
  function cariSoal(A, q) { for (let b = 0; b < A.length; b++) { const s = A[b].kuis.find(x => x.q === q) || A[b].bs.find(x => x.q === q); if (s) return siapSoal(s, b); } return null; }
  const tiga = s => { if (s.o.length <= 3) return s; const b = s.o[s.b], o = acak([b, ...acak(s.o.filter(x => x !== b)).slice(0, 2)]); return Object.assign({}, s, { o, b: o.indexOf(b) }); };
  // Training: poin didapat dari level dan misi lapangan, bisa diatur ulang kapan saja
  const LATIH = [["power", "Power", "Serangan ke lawan lebih kuat", "+5%"], ["focus", "Focus", "Waktu menjawab lebih panjang", "+1 detik"], ["stamina", "Stamina", "Tenaga lebih besar", "+8 HP"], ["luck", "Luck", "EXP lebih banyak", "+2%"]], hargaLatih = l => 1 + Math.floor(l / 3);
  const poinLatih = m => { let p = (level(m.exp).l - 1) * 2 + (m.misiTotal || 0) * 3; Object.values(m.latih || {}).forEach(l => { for (let i = 0; i < l; i++) p -= hargaLatih(i); }); return p; };
  // Awards: tiga tingkat, hadiah 40 / 100 / 200 EXP
  const AWARDS = [["benar", "Sharp Mind", "Jawab soal dengan benar", [50, 300, 1000]], ["menang", "Ranked Hero", "Menang Ranked Match", [5, 30, 100]], ["boss", "Boss Hunter", "Kalahkan boss", [2, 10, 30]], ["lantai", "Tower Climber", "Lewati lantai Stadium Tower", [10, 60, 200]], ["gol", "Goal Machine", "Cetak gol di Penalty Quiz", [10, 60, 200]], ["gerbang", "Gate Runner", "Lewati gerbang benar di Run & Pick", [20, 100, 300]], ["sortir", "Sorting Star", "Kelompokkan kartu di Sort Rush", [30, 150, 500]], ["balas", "Comeback King", "Menangkan soal Revenge", [5, 40, 150]], ["gerak", "Active Body", "Selesaikan misi gerak harian", [3, 20, 60]], ["sah", "Field Master", "Misi lapangan disahkan guru", [2, 8, 15]], ["kartu", "Card Collector", "Kumpulkan kartu berbeda", [10, 25, 48]], ["streak", "Never Skip", "Hari masuk", [3, 14, 40]], ["pet", "Pet Master", "Jumlah level semua Pet", [5, 20, 45]], ["event", "Event Star", "Kumpulkan medali event", [100, 600, 2400]]];
  const nilaiAward = (m, id) => id === "kartu" ? Object.keys(m.kartu || {}).length : id === "streak" ? m.streak || 0 : id === "sah" ? m.misiTotal || 0 : id === "pet" ? Object.values((m.pet || {}).p || {}).reduce((a, x) => a + (x.t >= 10 ? W.PET.level(x.e).l : 0), 0) : (m.total || {})[id] || 0;
  // Season Track: gratis, naik dengan EXP season
  const TRACK = Array.from({ length: 20 }, (_, i) => ({ exp: 120 + i * 130 + i * i * 6, h: i === 19 ? "kostum" : (i + 1) % 5 === 0 ? "epic" : (i + 1) % 2 === 0 ? "peti" : ["alat:air", "alat:lutut", "alat:fokus"][(i >> 1) % 3] }));
  const catat = (m, id, n = 1) => { (m.quest ??= {})[id] = (m.quest[id] || 0) + n; (m.total ??= {})[id] = (m.total[id] || 0) + n; };
  W.INTI = { KOIN, koinLangkah, koinIngat, naikHarga, bisaLebur, lebur, RODA, putarRoda, LATIH, hargaLatih, poinLatih, AWARDS, nilaiAward, TRACK, catat, PETI, PETI_MAKS, lengkapi, isiPeti, bukaPeti, STREAK, klaimStreak, catatSalah, siapBalas, cariSoal, tiga, RANK, ROM, AMAN, PUNCAK, pangkat, hasilRanked, level, butuh, BATAS, beriExp, resetSeason, SEASON, season, acak, siapSoal, ambil, nilaiJawab, questHari, GERAK, TIM, gelar };
})(typeof window !== "undefined" ? window : globalThis);
