/* PANGKAT RANKED TERIKAT BELAJAR. Bintang saja tidak cukup untuk naik pangkat:
   bab harus tuntas, Promotion Match harus lulus, dan mulai Storm murid harus menjelaskan sendiri serta memakai Laboratorium Gerak.
   m.naik = { h, n: pertandingan berbintang hari ini, tunggu: bintang pangkat ini sudah penuh, titip: bintang yang ditahan, gagal: tanggal gagal ujian, ulang: tanggal ujian kedua Immortal Legend }
   Pangkat yang sudah diraih tidak pernah turun selama season berjalan. Bagian atas aturan murni, bagian bawah layar. */
(function (W) {
  const I = W.INTI, JATAH = 3, LULUS = .7, SOAL = 10, MIN = 8, JEDA = 7, TITIP = 6;
  const AWAL = I.RANK.reduce((a, r) => [...a, a[a.length - 1] + 3 * r.b], [0]).slice(0, I.RANK.length);
  const perlu = (i, n) => i < 1 ? 0 : Math.min(n, Math.round(1 + (i - 1) * (n - 1) / (I.RANK.length - 2)));
  const data = (m, hari) => { const x = m.naik ??= {}; if (hari && x.h !== hari) { x.h = hari; x.n = 0; } return x; }, sisa = (m, hari) => JATAH - data(m, hari).n;
  /* pangkat untuk ditampilkan: bintang tampak penuh selama menunggu Promotion Match */
  const tampil = m => { const p = I.pangkat(m.bintang); return m.naik && m.naik.tunggu && p.maks ? Object.assign({}, p, { isi: p.maks }) : p; };
  function tambah(m, d) { const i = I.pangkat(m.bintang).i, atas = AWAL[i + 1]; if (atas !== undefined && m.bintang + d >= atas) { m.bintang = atas - 1; data(m).tunggu = 1; } else m.bintang += d; m.puncak = Math.max(m.puncak || 0, m.bintang); }
  /* dipanggil saat pertandingan dimulai; true = pertandingan ini memberi bintang */
  function mulai(m, hari) { const x = data(m, hari); if (x.tunggu || x.n >= JATAH) return false; x.n++; return true; }
  /* hasil satu pertandingan: d = bintang yang berubah, j = alasan */
  function hitung(m, { bintang, menang, benar, n, ulang }) { const x = data(m), lama = m.bintang; if (!bintang) return { d: 0, j: x.tunggu ? "tunggu" : "latihan" };
    const cukup = benar >= Math.ceil(n * LULUS - 1e-9); if (!menang) { m.beruntun = 0; if (cukup) return { d: 0, j: "gigih" }; m.bintang = Math.max(AWAL[I.pangkat(lama).i], I.hasilRanked(lama, 0, false).total); return { d: m.bintang - lama, j: "kalah" }; }
    if (!cukup) return { d: 0, j: "kurang" };
    const h = I.hasilRanked(lama, m.beruntun, true), d = h.total - lama; m.beruntun = h.beruntun; if (ulang) { x.titip = Math.min(TITIP, (x.titip || 0) + d); return { d: 0, t: d, j: "titip" }; } tambah(m, d); return { d, j: "menang" }; }
  /* bintang yang ditahan masuk setelah materi lama diulang */
  function cairkan(m, ulang) { const x = data(m), d = x.titip || 0; if (!d || ulang) return 0; delete x.titip; if (!x.tunggu) tambah(m, d); return d; }
  /* syarat menuju pangkat berikutnya, urut */
  function syarat(m, A, t) { const p = I.pangkat(m.bintang), i = p.i + 1, x = m.naik || {}; if (i >= I.RANK.length) return null; const k = perlu(i, A.length), B = Array.from({ length: k }, (_, b) => b), lg = Math.min(k, W.LIGA.liga(m, A.length)), sb = k > 1 ? "Bab 1 sampai " + k : "Bab 1", ls = AWAL[i] - AWAL[p.i];
    const L = [{ id: "bintang", n: `Penuhi bintang ${I.RANK[p.i].n}`, a: x.tunggu ? ls : m.bintang - AWAL[p.i], z: ls }, { id: "bab", n: `Tuntaskan ${sb}`, a: lg, z: k, b: lg }];
    if (i >= 4) { const lb = B.filter(b => W.LAB && W.LAB.isi(t, b)), jl = b => A[b].materi.some((_, c) => (((m.tg || {})[b + "-" + c] || {}).n || 0) & 4), bj = B.find(b => !jl(b)), bl = lb.find(b => !(m.lab || {})[b]); L.push({ id: "jelas", n: `Jelaskan sendiri satu materi di tiap bab (${sb})`, a: B.filter(jl).length, z: k, b: bj }, { id: "lab", n: `Selesaikan Laboratorium Gerak ${sb}`, a: lb.filter(b => (m.lab || {})[b]).length, z: lb.length, b: bl }); }
    L.forEach(s => s.ok = s.a >= s.z); const siap = L.every(s => s.ok); L.push({ id: "uji", n: `Lulus Promotion Match: ${MIN} dari ${SOAL} benar`, ok: i === 7 && !!x.ulang }); if (i === 7) L.push({ id: "ulang", n: `Lulus sekali lagi setelah ${JEDA} hari`, ok: false }); return { i, L, siap, k }; }
  /* boleh ikut Promotion Match hari ini? "" = boleh */
  function tahan(m, S, hari) { const x = m.naik || {}; if (!S || !S.siap) return "syarat"; if (x.gagal === hari) return "besok"; if (x.ulang && x.ulang > hari) return "ulang"; return ""; }
  /* sepuluh soal alasan dan kasus dari semua bab yang disyaratkan; materi yang paling lemah didahulukan */
  function pilihSoal(m, A, k, rnd = Math.random) { const T = W.TANGGA, K = Array.from({ length: k }, (_, b) => b).flatMap(b => A[b].materi.map((_, c) => { const s = (m.sp || {})[b + "-" + c]; return [(s && !s.ok ? 0 : 1) + T.anak(m, b, c) * .35 + rnd() * 1.8, b, c]; })).sort((x, y) => x[0] - y[0]), o = []; for (let r = 0; r < 2 && o.length < SOAL; r++) K.forEach(([, b, c], i) => { if (o.length < SOAL) o.push([b, c, (i + r) % 2]); }); return o; }
  function nilaiUji(m, benar, hari) { const x = data(m), i = I.pangkat(m.bintang).i + 1; if (benar < MIN) { x.gagal = hari; return "gagal"; } if (i === 7 && !x.ulang) { x.ulang = W.PAHAM.tambahHari(hari, JEDA); return "ulang"; } m.bintang = AWAL[i]; m.puncak = Math.max(m.puncak || 0, m.bintang); delete x.tunggu; delete x.ulang; delete x.gagal; return "naik"; }
  W.NAIK = { JATAH, SOAL, MIN, JEDA, AWAL, perlu, data, sisa, tampil, tambah, mulai, hitung, cairkan, syarat, tahan, pilihSoal, nilaiUji };
  if (!W.document) return;

  /* ================= layar ================= */
  const R = W.ARENA, { esc, layar, kepala, simpan, hari, $, KE } = R, AL = R.alat, M = () => AL.M(), t = () => R.data().tingkat, due = m => W.PAHAM.jumlahUlang(m);
  const S = m => syarat(m, R.A, t()), siapUji = m => !!(m.naik || {}).tunggu && tahan(m, S(m), hari()) === "", tgl = h => h.split("-").reverse().slice(0, 2).join("/");
  const daftar = s => `<ul class="nk-l">${s.L.map(x => `<li class="${x.ok ? "ok" : ""}"><span class="no" aria-hidden="true">${x.ok ? "✓" : ""}</span><span>${esc(x.n)}</span>${x.z ? `<b>${x.a} dari ${x.z}</b>` : ""}</li>`).join("")}</ul>`;
  /* kotak "menuju pangkat berikutnya" untuk layar Ranked dan Rank */
  function kotak(m, buka = true) { const s = S(m); if (!s) return `<div class="kt nk"><h2>Immortal Legend</h2><p>Kamu sudah di puncak. Kumpulkan bintang sebanyak mungkin sampai season berakhir.</p></div>`; const j = `Menuju ${esc(I.RANK[s.i].n)}`; return buka ? `<div class="kt nk"><h2>${j}</h2>${daftar(s)}</div>` : `<details class="kt nk"><summary>${j}: ${s.L.filter(x => x.ok).length} dari ${s.L.length} syarat</summary>${daftar(s)}</details>`; }
  /* satu kalimat tentang bintang di layar sebelum bertanding */
  function ket(m) { const x = data(m, hari()), u = due(m); return x.tunggu ? "Bintangmu sudah penuh, jadi pertandingan ini untuk latihan." : x.n >= JATAH ? "Tiga pertandingan berbintang hari ini sudah selesai. Kamu masih boleh main untuk latihan." : `Pertandingan berbintang hari ini: sisa ${JATAH - x.n}. Untuk dapat bintang, menang dengan paling sedikit 6 dari 8 benar.${u ? ` Ada ${u} materi yang waktunya diulang, jadi bintang barumu ditahan dulu sampai materinya diulang.` : ""}`; }
  const TEKS = { menang: h => h.d > 1 ? "Win streak! +2 bintang" : h.d ? "+1 bintang" : "Bintangmu penuh", kalah: h => h.d ? "-1 bintang" : "Bintangmu aman", gigih: () => "Kalah, tetapi 6 jawabanmu benar. Bintangmu aman", kurang: () => "Menang, tetapi jawaban benarmu belum 6. Bintang belum bertambah", titip: h => `${h.t} bintang ditahan sampai kamu mengulang materi lama`, latihan: () => "Pertandingan latihan, bintang tidak berubah", tunggu: () => "Bintangmu sudah penuh. Saatnya memenuhi syarat naik pangkat" };
  function baris(m, h) { const p = tampil(m), x = m.naik || {}; return `<div class="baris" style="margin:0">${GB.lambang(p.i)}<div><b>${p.teks}</b><span class="gl">${TEKS[h.j](h)}</span></div>${p.maks ? GB.bintang(p.isi, p.maks) : "★ " + p.isi}</div>${x.tunggu ? `<button class="tb h" data-ke="ranked">${siapUji(m) ? "Ikut Promotion Match" : "Lihat syarat naik pangkat"}</button>` : h.j === "titip" ? `<button class="tb h" data-ke="ingat">Ulangi materi lama</button>` : ""}`; }

  /* ---------- layar saat bintang sudah penuh ---------- */
  function promosi(main) { const m = M(), s = S(m), th = tahan(m, s, hari()), x = m.naik, r = I.RANK[s.i], kr = s.L.find(y => !y.ok && y.id !== "uji" && y.id !== "ulang");
    const AK = { bab: ["Lanjut belajar", () => { const k = W.JALUR.skr(m); W.JALUR.jalan(k.b, k.x.id); }], jelas: ["Jelaskan sendiri", () => W.TANGGA.layarBab(kr.b)], lab: ["Buka Laboratorium Gerak", () => W.JALUR.jalan(kr.b, "lab")] }, ak = kr && AK[kr.id];
    layar(`<div class="hal">${kepala("Ranked Match")}<div class="main"><div class="pg"></div><div style="display:grid;gap:14px"><div class="nk-a">${GB.lambang(s.i)}<div><h2>${th ? `Menuju ${esc(r.n)}` : "Promotion Match"}</h2><p>${th === "syarat" ? "Bintangmu sudah penuh. Lengkapi dulu yang belum bercentang." : th === "besok" ? "Hari ini belum lulus. Pelajari lagi materinya, lalu coba besok." : th === "ulang" ? `Ujian pertama sudah lulus. Ujian kedua dibuka ${tgl(x.ulang)}, untuk membuktikan kamu masih ingat.` : `${SOAL} soal alasan dan kasus dari Bab ${s.k > 1 ? "1 sampai " + s.k : 1}. Paling sedikit ${MIN} benar, tanpa batas waktu dan tanpa petunjuk.`}</p></div></div><div class="kt nk">${daftar(s)}</div>${th ? ak ? `<button class="tb u" id="ak">${ak[0]}</button>` : `<button class="tb u" data-ke="${due(m) ? "ingat" : "jalur"}">${due(m) ? "Ulangi materi lama" : "Pelajari lagi"}</button>` : `<button class="tb u" id="uj">Mulai Promotion Match</button>`}<button class="tb" id="lt">Main latihan tanpa bintang</button></div></div></div>`);
    AL.pasang($(".pg"), { g: "siapstart", d: "lintasan", hidup: 1 }, m); if (ak && th) $("#ak").onclick = () => { R.S.klik(); ak[1](); }; const u = $("#uj"); if (u) u.onclick = () => { R.S.klik(); uji(); }; $("#lt").onclick = () => { R.S.klik(); main(); }; }
  function uji() { const m = M(), s = S(m); if (tahan(m, s, hari())) return KE.ranked(); const lama = m.bintang, L = pilihSoal(m, R.A, s.k).map(([b, c, j]) => W.TANGGA.buat(b, c, j));
    AL.tanya({ judul: "Promotion Match", soal: L, tanpaLatih: true, ke: "ranked", a: { g: "siap", d: "stadion" }, selesai: r => { const h = nilaiUji(m, r.benar, hari()), n = I.RANK[s.i].n; simpan();
      AL.hasil({ m, lama, judul: h === "gagal" ? "Not Yet" : h === "ulang" ? "One More Step!" : "Promoted!", kalah: h === "gagal", teks: h === "gagal" ? `${r.benar} dari ${r.n} benar, dan kamu perlu ${MIN}. Pelajari materi di bawah ini, lalu coba lagi besok.` : h === "ulang" ? `${r.benar} dari ${r.n} benar. Ujian kedua dibuka ${tgl(m.naik.ulang)}. Jaga ingatanmu sampai hari itu.` : `${r.benar} dari ${r.n} benar. Sekarang kamu ${n}, dan pangkat ini kamu raih dengan ilmu.`, exp: h === "gagal" ? 10 : 60, koin: 0, ekstra: r.salah.length ? W.LIGA.ulangi(r.salah) : "" }); W.LIGA.pasangUlangi(r.salah); } }); }
  Object.assign(W.NAIK, { kotak, ket, baris, promosi, uji, siapUji, due });
})(typeof window !== "undefined" ? window : globalThis);
