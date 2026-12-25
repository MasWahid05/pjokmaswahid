/* PUSTAKA GERAK di aplikasi: gerakan tiap bab, soal "Perbaiki gerakan", Movement Library, dan Form Check.
   Bagian atas aturan murni (bisa diuji tanpa layar), bagian bawah layar. */
(function (W) {
  const PS = W.PUSTAKA, acak = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }, kecil = s => s[0].toLowerCase() + s.slice(1);
  /* cabang olahraga yang dibahas di setiap bab, urutannya sama dengan bab di data/k*.js */
  const BAB = {
    3: ["AT", "SB BK KS BT", "PS BD", "SI SL RG", "KB PT VO BU TM FS TK SR", "SH", "RN"],
    4: ["AT", "SB BK KS VO BU SR FS TK BT", "SI SL RG PS BD", "KB PT", "SH", "RN"],
    5: ["AT SB FS", "BK VO BU TM", "PT KS BT SR TK", "KB SI RG SL PS BD", "SH", "RN"],
    6: ["AT KB SB FS BK VO BU TM KS BT TK SR", "PS BD SL SI RG", "PT", "SH", "RN"],
    7: ["BK", "VO BT KS", "SB FS TK", "BU TM TN HK GF SR", "AT PS BD", "PT SI", "KB SL RG", "SH", "RN"],
    8: ["BK", "SL RG SI", "AT SR", "FS TK BT HK GF", "SB VO BU TM TN", "PS BD KS", "PT SH", "KB", "RN"],
    9: ["BK", "AT SB FS VO BT KS BU TM TN TK HK GF SR PS BD SL PT", "KB RG SI", "SH", "RN"] };
  const dariBab = (t, b) => { const c = ((BAB[t] || [])[b] || "").split(" "); return PS.kelas(t).filter(g => c.includes(g.cb)).sort((x, y) => c.indexOf(x.cb) - c.indexOf(y.cb)); };
  const tulisAngka = (v, st, tk) => tk || (Object.is(v, -0) ? 0 : v) + st;
  /* kalimat perbandingan, misalnya "Sudut lutut: yang benar 98°, yang ini 176°" */
  const banding = (e, ini = "yang salah") => { const a = PS.angka(e); return a ? `${a.nama}: yang benar ${tulisAngka(a.benar, a.st, a.tb)}, ${ini} ${tulisAngka(a.salah, a.st, a.ts)}.` : ""; };
  /* pilihan perbaikan: satu yang tepat, sisanya kunci gerakan lain dari bagian tubuh yang berbeda, lalu saran keliru */
  const pilihan = (e, n = 4) => { const L = PS.cari(e.dari).s.filter(x => x.b !== e.b && x.f !== e.f).map(x => x.f), o = [e.f]; for (const f of [...acak(L).slice(0, n - 2), ...e.x]) if (o.length < n && !o.includes(f)) o.push(f); return acak(o); };
  const adegan = (e, salah) => Object.assign({}, e.ad, salah ? { ubah: e.ubah } : {});
  const soalPerbaiki = e => { const o = pilihan(e); return { tipe: "pg", q: `${e.n}: apa yang harus diperbaiki dari gerakan ini?`, o, b: o.indexOf(e.f), e: `${e.s}. ${e.k} ${banding(e, "yang tadi")}`.trim(), a: adegan(e, true) }; };
  const soalNilai = (e, salah) => ({ tipe: "pg", bs: 1, q: `${e.n}: gerakan ini benar atau salah?`, o: ["Benar", "Salah"], b: salah ? 1 : 0, e: salah ? `${e.s}. Perbaikannya: ${kecil(e.f)}. ${banding(e, "yang tadi")}`.trim() : `Gerakannya sudah benar. Kuncinya: ${kecil(e.f)}.`, a: adegan(e, salah) });
  const jelas = t => PS.S.filter(e => t >= e.a && t <= e.z && !PS.halus(e));
  function bank(t) { const L = []; (BAB[t] || []).forEach((_, b) => dariBab(t, b).forEach(g => g.s.forEach(e => { if (!PS.halus(e)) L.push({ k: "gk" + e.id, j: "gerak", bab: b, mt: -1, br: -1, buat: () => soalPerbaiki(e) }); }))); return L; }
  /* n kesalahan yang jarang dilihat, sebisa mungkin dari gerakan dan cabang yang berbeda */
  function pilih(t, n, lihat = {}, rnd = Math.random) { const L = jelas(t).map(e => [(lihat[e.id] || 0) + rnd() * .9, e]).sort((a, b) => a[0] - b[0]).map(x => x[1]), o = [], G = {}, C = {}; for (const mx of [1, 2, 99]) for (const e of L) { if (o.length >= n) return o; if (o.includes(e) || G[e.dari] || (C[e.cb] || 0) >= mx) continue; G[e.dari] = 1; C[e.cb] = (C[e.cb] || 0) + 1; o.push(e); } return o; }
  Object.assign(PS, { BAB, dariBab, bank, pilih, jelas, banding, soalPerbaiki, soalNilai, pilihan, adegan });
  if (!W.document) return;

  /* ================= layar ================= */
  const R = () => W.ARENA, AL = () => R().alat, M = () => AL().M(), T = () => R().data().tingkat;
  let dibuka = null;
  const hafal = (m, g) => ((m.gerakan || {})[g.id] || 0);
  function daftar(cb, b = -1, ke) { const { layar, kepala, esc, $$, S, A } = R(), m = M(), t = T(), L = b >= 0 ? dariBab(t, b) : PS.kelas(t), C = [...new Set(L.map(g => g.cb))], ini = C.includes(cb) ? cb : C[0], G = L.filter(g => g.cb === ini), asal = ke || (b >= 0 ? "peta" : "games"); dibuka = { cb: ini, b, ke: asal };
    layar(`<div class="hal">${kepala(b >= 0 ? "Gerakan: " + A[b].judul : "Movement Library", asal)}<p style="margin-bottom:12px">${L.length} gerakan dan ${L.reduce((a, g) => a + g.s.length, 0)} kesalahan yang sering terjadi. Kamu sudah hafal ${L.filter(g => hafal(m, g)).length} gerakan.</p><div class="cip pcb" role="group" aria-label="Cabang olahraga">${C.map(c => `<button type="button" data-cb="${c}" aria-pressed="${c === ini}">${esc(PS.CABANG[c][0])} (${L.filter(g => g.cb === c).length})</button>`).join("")}</div><div class="dmt" style="margin-top:14px">${G.map(g => `<button type="button" data-gr="${g.id}"><span><b>${esc(g.n)}</b><small>${g.s.length} kesalahan</small></span><span class="cp ${hafal(m, g) ? "c2" : ""}">${hafal(m, g) ? "Hafal" : "Pelajari"}</span></button>`).join("")}</div></div>`);
    $$("[data-cb]").forEach(x => x.onclick = () => { S.klik(); const y = scrollY; daftar(x.dataset.cb, b, asal); scrollTo(0, y); }); $$("[data-gr]").forEach(x => x.onclick = () => { S.klik(); rinci(x.dataset.gr); }); }
  const kembali = () => dibuka ? daftar(dibuka.cb, dibuka.b, dibuka.ke) : daftar();
  function rinci(id) { const { layar, kepala, esc, $, $$, S, simpan } = R(), m = M(), t = T(), g = PS.cari(id), D = dibuka || {}, L = (D.b >= 0 ? dariBab(t, D.b) : PS.kelas(t)).filter(x => x.cb === g.cb), i = L.indexOf(g); let e = g.s[0], salah = false, lambat = false;
    layar(`<div class="hal">${kepala(g.n, "pustaka")}<div class="main"><div class="pkr"><div class="pg"></div><div class="tl bdg" role="group" aria-label="Bandingkan"><button type="button" class="tb" data-v="0">Yang benar</button><button type="button" class="tb" data-v="1">Yang salah</button></div><div class="tl csk"><button type="button" class="kecil" id="lbt" aria-pressed="false">Gerak lambat</button></div></div><div id="gr"></div></div></div>`);
    const pasang = () => { AL().pasang($(".pg"), adegan(e, salah), m); const P = R().panggung(); if (P) P.st.lambat = lambat; $$("[data-v]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.v === +salah)); };
    const isi = () => { const a = PS.angka(e), tb = salah ? e.s : "Kunci gerakan yang benar"; $("#gr").innerHTML = `<div class="info"><span>${esc(PS.CABANG[g.cb][0])}</span><span>${hafal(m, g) ? "Hafal" : ""}</span></div><h2>${esc(tb)}</h2>${salah ? `<p class="inti">${esc(e.k)}</p>${a ? `<div class="ukr"><div><small>${esc(a.nama)} yang benar</small><b>${esc(tulisAngka(a.benar, a.st, a.tb))}</b></div><div class="sl"><small>Kalau salah</small><b>${esc(tulisAngka(a.salah, a.st, a.ts))}</b></div></div>` : ""}<p><b>Perbaikannya:</b> ${esc(e.f)}.</p>` : `<p class="redup">Tekan satu kunci untuk melihat akibatnya kalau tidak dilakukan.</p>`}<div class="kcg">${g.s.map((x, k) => `<button type="button" data-k="${k}" aria-pressed="${salah && x === e}">${esc(x.f)}</button>`).join("")}</div><button type="button" class="tb u" id="uj" style="width:100%">Uji aku</button><div class="tl" style="margin-top:10px">${i > 0 ? `<button type="button" class="tb" data-ln="${L[i - 1].id}">Sebelumnya</button>` : ""}${i < L.length - 1 ? `<button type="button" class="tb" data-ln="${L[i + 1].id}">Berikutnya</button>` : ""}</div>`;
      $$("[data-k]").forEach(b => b.onclick = () => { S.klik(); e = g.s[b.dataset.k]; salah = true; pasang(); isi(); }); $$("[data-ln]").forEach(b => b.onclick = () => { S.klik(); rinci(b.dataset.ln); }); $("#uj").onclick = () => { S.klik(); uji(g); }; };
    $$("[data-v]").forEach(b => b.onclick = () => { S.klik(); salah = b.dataset.v === "1"; pasang(); isi(); }); $("#lbt").onclick = x => { lambat = !lambat; x.currentTarget.setAttribute("aria-pressed", lambat); const P = R().panggung(); if (P) P.st.lambat = lambat; }; AL().saatKeluar(() => { const P = R().panggung(); if (P) P.st.lambat = false; }); pasang(); isi(); }
  /* tiga soal tentang satu gerakan; semua tepat berarti hafal */
  const siap = (q, k) => { const s = Object.assign({ kunci: k, j: "gerak", bab: -1, mt: -1, br: -1 }, q); if (W.__Q) W.__Q.push(s); /* untuk uji otomatis */ return s; };
  function uji(g) { const m = M(), U = g.s.filter(e => !PS.halus(e)), P9 = acak(U.length ? U : g.s), L = [siap(soalPerbaiki(P9[0]), "gk" + P9[0].id), siap(soalNilai(P9[1 % P9.length], Math.random() < .5), "gn" + g.id + "1"), siap(soalPerbaiki(P9[2 % P9.length]), "gk" + P9[2 % P9.length].id)];
    AL().tanya({ judul: g.n, soal: acak(L), ke: "pustaka", yakin: true, a: g.ad, selesai: r => { const ok = r.benar === r.n, dulu = hafal(m, g); if (ok) (m.gerakan ??= {})[g.id] = 1; R().simpan(); AL().hasil({ m, judul: ok ? "Mastered!" : "Try Again", kalah: !ok, teks: ok ? `${R().esc(g.n)} sudah kamu hafal.` : `${r.benar} dari ${r.n} benar. Perhatikan lagi kuncinya, lalu coba soal lain.`, exp: ok && !dulu ? 12 : 4, koin: ok && !dulu ? 3 : 0, ke: "pustaka", lagi: () => uji(g) }); } }); }
  /* Form Check: sepuluh gerakan, benar atau salah? */
  function formCheck() { const m = M(), lihat = m.lihatSalah ??= {}, E = pilih(T(), 10, lihat), B = new Set(acak(E.map((_, i) => i)).slice(0, 4)); E.forEach(e => lihat[e.id] = (lihat[e.id] || 0) + 1);
    AL().tanya({ judul: "Form Check", soal: E.map((e, i) => Object.assign(siap(soalNilai(e, !B.has(i)), (B.has(i) ? "gb" : "gs") + e.id), { j: "bs" })), ke: "games", yakin: true, a: E[0].ad, selesai: r => W.MAIN.selesai("form", r.benar >= 9 ? 3 : r.benar >= 7 ? 2 : r.benar >= 5 ? 1 : 0, `${r.benar} dari ${r.n} gerakan kamu nilai dengan tepat.`, formCheck) }); }
  W.ARENA.KE.pustaka = kembali; Object.assign(PS, { siap, daftar, rinci, uji, formCheck, layarBab: (b, ke = "peta") => daftar(null, b, ke), layarSemua: () => daftar(null, -1, "games") });
})(typeof window !== "undefined" ? window : globalThis);
