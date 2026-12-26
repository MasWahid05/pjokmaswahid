/* PENGATURAN ROOM dan SURAT GURU.
   room.atur = nilai yang diubah guru; yang tidak ada memakai DASAR.
   Surat = satu keputusan guru untuk satu murid (hadiah, pesan, pengesahan, latihan, ganti season). Surat yang sama tidak pernah dihitung dua kali,
   jadi aman dikirim lewat internet: guru menulis surat, perangkat murid yang menerapkannya. */
(function (W) {
  const DASAR = { kaliExp: 1, kaliKoin: 1, batasExp: 400, bintangHari: 3, mainHari: 10, promoMin: 8, belajarDulu: 1, jamMulai: "", jamSelesai: "", sampaiBab: 0, sambutan: "", mati: [] };
  const BATAS = { kaliExp: [1, 3], kaliKoin: [1, 3], batasExp: [100, 2000], bintangHari: [1, 10], mainHari: [1, 30], promoMin: [5, 10], sampaiBab: [0, 20] };
  const FITUR = { ranked: "Ranked Match", menara: "Stadium Tower", games: "Mini Games", peta: "Adventure", toko: "Shop", pet: "Pets", kartu: "Cards", markas: "My Base", tim: "Squad", papan: "Top 10", misi: "Field Mission", coba: "Coba di Rumah", event: "Weekly Event", quest: "Daily Quest" };
  const data = () => W.ARENA && W.ARENA.data ? W.ARENA.data() : null;
  const n = (k, D = data()) => { const v = D && D.atur ? D.atur[k] : undefined; return v === undefined ? DASAR[k] : v; };
  /* hanya nilai yang sah yang disimpan; nilai yang sama dengan dasar tidak perlu disimpan */
  function bersih(o) { const x = {}; for (const k in DASAR) { let v = o[k]; if (v === undefined) continue; if (BATAS[k]) { v = Number(v); if (!Number.isFinite(v)) continue; v = Math.min(BATAS[k][1], Math.max(BATAS[k][0], v)); if (k !== "kaliExp" && k !== "kaliKoin") v = Math.round(v); } else if (k === "mati") v = [...new Set(v)].filter(f => FITUR[f]); else if (k === "belajarDulu") v = v ? 1 : 0; else if (/^jam/.test(k)) v = /^([01]\d|2[0-3]):[0-5]\d$/.test(v) ? v : ""; else v = String(v).trim().slice(0, 200); if (JSON.stringify(v) !== JSON.stringify(DASAR[k])) x[k] = v; } if (!x.jamMulai || !x.jamSelesai) { delete x.jamMulai; delete x.jamSelesai; } return x; }
  /* jam main boleh melewati tengah malam */
  function jamBuka(D = data(), d = new Date()) { const a = n("jamMulai", D), b = n("jamSelesai", D); if (!a || !b || a === b) return true; const j = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); return a < b ? j >= a && j < b : j >= a || j < b; }
  const nyala = (f, D = data()) => !n("mati", D).includes(f), babTutup = (b, D = data()) => { const s = n("sampaiBab", D); return !!s && b >= s; };
  /* pengali EXP atau koin: pengaturan room dikali acara bonus yang sedang berjalan */
  const kali = (jn, D = data(), hari = W.ARENA && W.ARENA.hari ? W.ARENA.hari() : "") => { const k = jn === "exp" ? "kaliExp" : "kaliKoin"; return Math.min(4, n(k, D) * (W.ACARA ? W.ACARA.bonus(k, D, hari) : 1)); };
  W.ATUR = { DASAR, BATAS, FITUR, n, bersih, jamBuka, nyala, babTutup, kali };

  /* ---------- surat ---------- */
  const idS = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8), bil = (x, mx) => Math.max(0, Math.min(mx, Math.round(Number(x) || 0)));
  function kabar(m, t, hari) { if (!t) return; (m.kabar ??= []).push({ t: String(t).slice(0, 240), h: hari }); if (m.kabar.length > 8) m.kabar.shift(); }
  /* menerapkan satu surat; false kalau sudah pernah */
  function terapkan(m, s, hari) { const L = m.surat ??= []; if (!s || !s.id || L.includes(s.id)) return false; L.push(s.id); if (L.length > 80) L.shift(); const I = W.INTI;
    if (s.j === "hadiah") { const e = bil(s.exp, 1000), k = bil(s.koin, 1000); if (e) I.beriExp(m, e, hari, true); m.koin += k; kabar(m, [s.t && !/[.!?]$/.test(s.t) ? s.t + "." : s.t, e || k ? `Kamu mendapat ${[e ? e + " EXP" : "", k ? k + " koin" : ""].filter(Boolean).join(" dan ")}.` : ""].filter(Boolean).join(" "), hari); }
    if (s.j === "pesan") kabar(m, s.t, hari);
    if (s.j === "misi" && s.sah && m.misi[s.k] !== "sah") { m.misi[s.k] = "sah"; m.misiSah = (m.misiSah || 0) + 1; m.misiTotal = (m.misiTotal || 0) + 1; I.beriExp(m, 150, hari, true); m.koin += I.KOIN.lapangan; if (W.PET) W.PET.tambah(m, 40); kabar(m, `Misi lapangan "${s.n}" lulus: 150 EXP dan ${I.KOIN.lapangan} koin.`, hari); }
    if (s.j === "misi" && !s.sah && m.misi[s.k] === "tunggu") { delete m.misi[s.k]; kabar(m, `Misi lapangan "${s.n}" perlu dilatih lagi.`, hari); }
    if (s.j === "acara") W.ACARA.putuskan(m, s, hari);
    if (s.j === "bantu") W.JEMBATAN.beri(m, s.k);
    if (s.j === "season") { m.riwayat.push({ s: s.n, r: I.pangkat(m.puncak || m.bintang).teks }); m.bintang = I.resetSeason(m.bintang); delete m.naik; Object.assign(m, { puncak: m.bintang, beruntun: 0, expSeason: 0, misi: {}, misiSah: 0, nBenar: 0, wBenar: 0, hariMain: 0, track: 0 }); if (s.g && s.g.length) m.gelar.push(...s.g); }
    return true; }
  /* mengirim ke satu atau banyak murid. Lokal: langsung diterapkan. Online: disimpan juga sebagai surat. */
  function kirim(L, s) { const R = W.ARENA, h = R.hari(); [].concat(L).forEach(m => { const x = Object.assign({ id: idS() }, s); terapkan(m, x, h); if (W.ONLINE && W.ONLINE.aktif()) W.ONLINE.kirim(m, x); }); R.simpan(); }
  W.SURAT = { terapkan, kirim, idS };
  if (!W.document) return;

  /* ================= murid ================= */
  const R = () => W.ARENA;
  const alasan = m => { if (!jamBuka()) return `Permainan dibuka pukul ${n("jamMulai")} sampai ${n("jamSelesai")}. Belajar tetap bisa kapan saja.`; return "Selesaikan satu langkah belajar untuk membuka permainan hari ini."; };
  /* halaman yang dimatikan guru tidak bisa dibuka lewat jalan mana pun */
  function pasang(KE) { for (const f in FITUR) { const asli = KE[f]; if (!asli || asli.__atur) continue; KE[f] = (...a) => nyala(f) ? asli(...a) : tutup(FITUR[f]); KE[f].__atur = 1; } }
  function tutup(nm) { const { layar, kepala, esc } = R(); layar(`<div class="hal">${kepala(nm)}<div class="kt"><h2>Sedang ditutup gurumu</h2><p>${esc(nm)} belum bisa dibuka sekarang. Lanjutkan belajar dulu, ya.</p><button class="tb u" data-ke="jalur" style="margin-top:12px">Ke Learning Path</button></div></div>`); }
  const rapikan = () => { n("mati").forEach(f => R().$$(`[data-ke="${f}"]`).forEach(e => e.remove())); const nv = document.querySelector("#app .menu"); if (nv && n("mati").length) nv.style.setProperty("grid-template-columns", `repeat(${nv.children.length},1fr)`, "important"); };
  /* pesan guru muncul sekali di lobby */
  function bacaKabar(m) { const L = m.kabar || []; if (!L.length) return; const { esc, simpan } = R(), d = document.createElement("div"); d.className = "naik jda"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Pesan dari guru"); d.innerHTML = `<div class="kt"><h2>Pesan dari gurumu</h2>${L.map(x => `<p>${esc(x.t)}</p>`).join("")}<button class="tb u">Baik</button></div>`; document.getElementById("app").append(d); const b = d.querySelector("button"); b.focus(); b.onclick = () => { m.kabar = []; simpan(); d.remove(); }; }

  /* ================= guru ================= */
  function layarGuru(e) { const { $, $$, S, simpan, pesan, esc, data: DT, db, A } = R(), D = DT(), v = k => n(k, D), pil = (k, L) => `<select name="${k}">${L.map(([x, t]) => `<option value="${x}" ${String(v(k)) === String(x) ? "selected" : ""}>${t}</option>`).join("")}</select>`, br = (j, t, i) => `<label class="at-b"><span><b>${j}</b><small>${t}</small></span>${i}</label>`, RM = Object.values(db().room);
    e.innerHTML = `<form class="jb"><section class="kt at"><h2>Sambutan</h2><textarea name="sambutan" rows="2" maxlength="200" aria-label="Sambutan" placeholder="Muncul di lobby semua murid room ini">${esc(v("sambutan"))}</textarea></section>
      <section class="kt at"><h2>Waktu dan urutan belajar</h2>${br("Belajar dulu sebelum main", "Permainan terbuka setelah satu langkah belajar", pil("belajarDulu", [[1, "Ya"], [0, "Tidak"]]))}${br("Jam bermain", "Kosongkan kalau boleh kapan saja. Learning Path selalu terbuka", `<span class="at-j"><input type="time" name="jamMulai" value="${v("jamMulai")}" aria-label="Mulai"><input type="time" name="jamSelesai" value="${v("jamSelesai")}" aria-label="Selesai"></span>`)}${br("Bab yang dibuka", "Bab sesudahnya terkunci sampai diubah", pil("sampaiBab", [[0, "Semua bab"], ...A.map((x, i) => [i + 1, "Sampai Bab " + (i + 1)])]))}</section>
      <section class="kt at"><h2>Hadiah</h2>${br("Pengali EXP", "Berlaku untuk semua permainan", pil("kaliExp", [[1, "Biasa"], [1.5, "1,5 kali"], [2, "2 kali"], [3, "3 kali"]]))}${br("Pengali koin", "Naikkan hanya sementara supaya Shop tetap menarik", pil("kaliKoin", [[1, "Biasa"], [1.5, "1,5 kali"], [2, "2 kali"], [3, "3 kali"]]))}${br("Batas EXP sehari", "EXP dari layar. Hadiah guru tidak dibatasi", pil("batasExp", [[200, "200"], [400, "400"], [600, "600"], [1000, "1000"]]))}</section>
      <section class="kt at"><h2>Ranked</h2>${br("Pertandingan berbintang sehari", "Sisanya latihan tanpa bintang", pil("bintangHari", [1, 2, 3, 5, 10].map(x => [x, x])))}${br("Batas main sehari", "Setelah itu murid diminta istirahat", pil("mainHari", [3, 5, 10, 15, 20].map(x => [x, x])))}${br("Syarat lulus Promotion Match", "Dari 10 soal", pil("promoMin", [6, 7, 8, 9, 10].map(x => [x, x + " benar"])))}</section>
      <section class="kt at"><h2>Menu yang tampil</h2><p class="redup">Hilangkan centang untuk menyembunyikan menu dari murid.</p><div class="at-f">${Object.entries(FITUR).map(([k, t]) => `<label><input type="checkbox" data-f="${k}" ${nyala(k, D) ? "checked" : ""}> ${t}</label>`).join("")}</div></section>
      <div class="at-s">${RM.length > 1 ? `<label><input type="checkbox" name="semua"> Terapkan ke semua room</label>` : ""}<button class="tb u">Simpan pengaturan</button><button type="button" class="tb" id="bl">Kembalikan ke awal</button></div></form>`;
    const f = $("form", e); f.onsubmit = x => { x.preventDefault(); S.klik(); const o = {}; for (const k in DASAR) if (f.elements[k]) o[k] = f.elements[k].value; o.belajarDulu = +o.belajarDulu; o.mati = $$("[data-f]", e).filter(c => !c.checked).map(c => c.dataset.f); if (!!o.jamMulai !== !!o.jamSelesai) return pesan("Isi jam mulai dan jam selesai, atau kosongkan keduanya"); const b = bersih(o), sm = f.elements.semua && f.elements.semua.checked; (sm ? RM : [D]).forEach(r => { r.atur = Object.assign({}, b); if (b.sampaiBab && sm && r !== D) { const nb = (W.DAFTAR_ARENA[r.tingkat] || []).length; if (b.sampaiBab >= nb) delete r.atur.sampaiBab; } }); simpan(); pesan(sm ? "Tersimpan untuk semua room" : "Tersimpan untuk " + D.kelas); layarGuru(e); };
    $("#bl", e).onclick = () => { S.klik(); D.atur = {}; simpan(); pesan("Pengaturan kembali ke awal"); layarGuru(e); }; }
  Object.assign(W.ATUR, { pasang, rapikan, alasan, layarGuru }); Object.assign(W.SURAT, { bacaKabar });
})(typeof window !== "undefined" ? window : globalThis);
