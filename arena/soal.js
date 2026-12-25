/* Mesin soal: dari data satu bab dibuat 9 bentuk soal + soal hitungan yang angkanya selalu baru.
   Tiap soal punya kunci tetap (k). m.lihat[k] = berapa kali murid sudah menemuinya, jadi soal yang belum pernah dilihat selalu didahulukan. */
(function (W) {
  const acak = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }, r = (a, b, s = 1) => a + s * Math.floor(Math.random() * ((b - a) / s + 1)), satu = a => a[Math.floor(Math.random() * a.length)];
  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }, uniq = a => [...new Set(a)];
  const pg = (q, benar, salah, e, x) => { const o = acak([benar, ...acak(uniq(salah).filter(s => s !== benar)).slice(0, 3)]); return Object.assign({ tipe: "pg", q, o, b: o.indexOf(benar), e }, x); };
  const BENTUK = { pg: "Pilihan ganda", bs: "Benar atau salah", cocok: "Cocokkan", balik: "Cari pasangannya", beda: "Cari yang berbeda", multi: "Pilih semua yang benar", urut: "Urutkan", lanjut: "Langkah berikutnya", gambar: "Tebak gerakan", hitung: "Hitung" };
  const PILIHAN = ["pg", "cocok", "balik", "beda", "lanjut"], id = n => n.toLocaleString("id-ID");

  /* ---------- soal hitungan: [kelas awal, kelas akhir, pembuat -> [soal, jawaban, satuan, cara]] ---------- */
  const HITUNG = [
    [3, 4, () => { const a = r(2, 9), b = r(2, 9); return [`Timmu mencetak ${a} poin di babak pertama dan ${b} poin di babak kedua. Berapa poin seluruhnya?`, a + b, "poin", `${a} + ${b} = ${a + b}`]; }],
    [3, 5, () => { const a = r(2, 6), p = satu([50, 100, 200]); return [`Satu putaran lapangan panjangnya ${p} meter. Kamu berlari ${a} putaran. Berapa meter jarakmu?`, a * p, "meter", `${a} x ${p} = ${id(a * p)}`]; }],
    [3, 5, () => { const k = r(2, 6), n = r(3, 6); return [`${k * n} murid dibagi menjadi ${k} tim sama banyak. Berapa murid di setiap tim?`, n, "murid", `${k * n} : ${k} = ${n}`]; }],
    [3, 5, () => { const a = r(5, 10), b = r(15, 30, 5), c = r(5, 10); return [`Pemanasan ${a} menit, latihan inti ${b} menit, dan pendinginan ${c} menit. Berapa menit seluruhnya?`, a + b + c, "menit", `${a} + ${b} + ${c} = ${a + b + c}`]; }],
    [3, 4, () => { const s = r(2, 5), n = satu([5, 8, 10]); return [`Kamu melakukan ${n} kali lompat bintang sebanyak ${s} ronde. Berapa lompatan seluruhnya?`, s * n, "lompatan", `${s} x ${n} = ${s * n}`]; }],
    [3, 6, () => { const n = r(40, 65); return [`Denyut nadimu ${n} kali dalam 30 detik. Berapa denyut dalam 1 menit?`, n * 2, "denyut", `1 menit = 2 x 30 detik, jadi ${n} x 2 = ${n * 2}`]; }],
    [4, 6, () => { const g = satu([200, 250]), n = r(4, 8); return [`Kamu minum ${n} gelas air. Tiap gelas berisi ${g} mililiter. Berapa mililiter air yang kamu minum?`, g * n, "mililiter", `${n} x ${g} = ${id(g * n)}`]; }],
    [5, 9, () => { const n = r(18, 40); return [`Denyut nadi dihitung selama 15 detik dan hasilnya ${n}. Berapa denyut per menit?`, n * 4, "denyut per menit", `15 detik x 4 = 1 menit, jadi ${n} x 4 = ${n * 4}`]; }],
    [5, 9, () => { const u = r(10, 16); return [`Denyut nadi maksimal dihitung dengan 220 dikurangi umur. Berapa denyut nadi maksimal anak umur ${u} tahun?`, 220 - u, "denyut per menit", `220 - ${u} = ${220 - u}`]; }],
    [5, 9, () => { const n = satu([10, 20, 25, 50]), a = r(Math.ceil(n * .2), Math.floor(n * .9)); return [`Dari ${n} tembakan ke ring, ${a} bola masuk. Berapa persen tembakan yang masuk?`, a * 100 / n, "persen", `${a} : ${n} x 100 = ${a * 100 / n}`]; }],
    [5, 7, () => { const g = r(8, 14), s = r(2, 3); return [`Sebotol minuman berisi ${s} sajian. Tiap sajian mengandung ${g} gram gula. Berapa gram gula jika botolnya dihabiskan?`, g * s, "gram", `${s} x ${g} = ${g * s}`]; }],
    [5, 8, () => { const v = r(3, 7), t = r(10, 20, 5); return [`Seorang pelari menempuh ${v * t} meter dalam ${t} detik. Berapa kecepatan rata-ratanya?`, v, "meter per detik", `${v * t} : ${t} = ${v}`]; }],
    [6, 9, () => { const a = r(1, 6), b = r(5, 14), c = r(2, 9); return [`Sebuah tim basket memasukkan ${a} tembakan 3 angka, ${b} tembakan 2 angka, dan ${c} lemparan bebas. Berapa poinnya?`, a * 3 + b * 2 + c, "poin", `${a * 3} + ${b * 2} + ${c} = ${a * 3 + b * 2 + c}`]; }],
    [7, 9, () => { const u = r(12, 15), p = satu([60, 70, 80]), h = Math.round((220 - u) * p / 100); return [`Anak umur ${u} tahun berlatih pada ${p}% denyut nadi maksimal (220 dikurangi umur). Berapa target denyutnya? Bulatkan ke bilangan bulat terdekat.`, h, "denyut per menit", `(220 - ${u}) x ${p}% = ${id((220 - u) * p / 100)}, dibulatkan ${h}`]; }],
    [7, 9, () => { const a = r(20, 60, 5), b = r(5, 15); return [`Makanan mengandung ${a} gram karbohidrat (4 kkal per gram) dan ${b} gram lemak (9 kkal per gram). Berapa kkal dari keduanya?`, a * 4 + b * 9, "kkal", `${a * 4} + ${b * 9} = ${a * 4 + b * 9}`]; }],
    [7, 9, () => { const n = r(4, 8); return [`${n} tim bertanding, dan setiap tim bertemu semua tim lain satu kali. Berapa jumlah pertandingannya?`, n * (n - 1) / 2, "pertandingan", `${n} x ${n - 1} : 2 = ${n * (n - 1) / 2}`]; }],
    [7, 9, () => { const s = r(3, 5), m = r(20, 45, 5); return [`Kamu berlatih ${s} kali seminggu, tiap latihan ${m} menit. Berapa menit latihanmu dalam 2 minggu?`, s * m * 2, "menit", `${s} x ${m} x 2 = ${s * m * 2}`]; }],
    [8, 9, () => { const s = r(3, 5), rp = satu([8, 10, 12]), b = r(4, 10, 2); return [`Volume latihan = set x ulangan x beban. Berapa volume untuk ${s} set, ${rp} ulangan, dan beban ${b} kg?`, s * rp * b, "kg", `${s} x ${rp} x ${b} = ${s * rp * b}`]; }]];

  /* ---------- semua pembuat soal satu bab ---------- */
  function bab(x, b) { const L = [], t = (j, inti, buat) => L.push({ k: j[0] + j[j.length - 1] + b + hash(inti), j, bab: b, buat });
    x.kuis.forEach(q => t("pg", q.q + q.o[q.b], () => pg(q.q, q.o[q.b], q.o, q.e))); x.bs.forEach(q => t("bs", q.q, () => ({ tipe: "pg", q: q.q, o: ["Benar", "Salah"], b: q.b ? 0 : 1, e: q.e, bs: 1 })));
    x.pasang.forEach(({ n, p }) => { const K = uniq(p.map(y => y[1])), k1 = K.length === p.length, L1 = p.map(y => y[0]);
      p.forEach(([a, z]) => { t("cocok", n + a, () => pg(`${n}: ${a}`, z, K, `${a}: ${z}.`)); if (k1 && K.length > 3) t("balik", n + z, () => pg(`${n}. Mana yang cocok dengan "${z}"?`, a, L1, `${a}: ${z}.`)); });
      if (!k1) K.forEach(z => { const masuk = p.filter(y => y[1] === z).map(y => y[0]), luar = p.filter(y => y[1] !== z); if (masuk.length > 2 && luar.length) t("beda", n + z, () => { const s = satu(luar); return pg(`${n}: mana yang BUKAN "${z}"?`, s[0], masuk, `${s[0]}: ${s[1]}.`); });
        if (masuk.length > 1 && luar.length > 1) t("multi", n + z, () => { const y = acak(masuk).slice(0, r(2, Math.min(3, masuk.length))), l = acak(luar.map(v => v[0])).slice(0, 5 - y.length), o = acak([...y, ...l]); return { tipe: "multi", q: `${n}: pilih semua yang termasuk "${z}".`, o, m: o.map((v, i) => y.includes(v) ? i : -1).filter(i => i >= 0), e: `Yang benar: ${y.join(", ")}.` }; }); }); });
    const lihatU = new Set(); /* langkah yang sama hanya boleh punya satu urutan benar */
    x.urut.forEach(u => { const l = u.l, beda = uniq(l).length === l.length; for (let i = 0; i === 0 || i + 4 <= l.length; i++) { const p = l.slice(i, i + 4); const st = [...p].sort().join("|"); if (p.length > 2 && uniq(p).length === p.length && !lihatU.has(u.n + st) && lihatU.add(u.n + st)) t("urut", u.n + i, () => ({ tipe: "urut", q: `Urutkan: ${u.n}${l.length > 4 ? " (sebagian langkah)" : ""}`, l: p, o: acak(p), e: p.map((v, k) => `${k + 1}. ${v}`).join(" ") })); if (l.length <= 4) break; }
      if (beda && l.length > 3) l.slice(0, -1).forEach((v, i) => t("lanjut", u.n + v, () => pg(`${u.n}: apa langkah tepat setelah "${v}"?`, l[i + 1], l.filter((_, k) => k !== i && k !== i + 1), `Setelah "${v}", lanjut "${l[i + 1]}".`))); });
    return L; }
  function umum(tingkat) { const K = W.KARTU ? W.KARTU.K.filter(k => k.x) : [], L = [];
    K.forEach(k => { L.push({ k: "gn" + k.id, j: "gambar", bab: -1, buat: () => pg("Gerakan apa yang ada di gambar?", k.n, acak(K.filter(y => y.c !== k.c && y.a.g !== k.a.g)).slice(0, 3).map(y => y.n), k.f, { img: k.foto }) }); L.push({ k: "gx" + k.id, j: "gambar", bab: -1, buat: () => pg(k.x[0], k.x[1], k.x.slice(1), k.f, { img: k.foto }) }); });
    HITUNG.forEach(([a, z, f], i) => { if (tingkat >= a && tingkat <= z) L.push({ k: "h" + i, j: "hitung", bab: -1, buat() { const [q, v, s, e] = f(); return { tipe: "isi", q, v, s, e: e + " " + s + "." }; } }); }); return L; }
  const simpan = new Map();
  function bank(A, tingkat, tambahan = []) { const kc = tingkat + ":" + A.length + ":" + tambahan.length + (tambahan.length ? hash(JSON.stringify(tambahan)) : ""); if (!simpan.has(kc)) simpan.set(kc, [...A.flatMap(bab), ...umum(tingkat), ...tambahan.map(q => ({ k: "tg" + hash(q.q + q.o[q.b]), j: "pg", bab: q.bab, buat: () => pg(q.q, q.o[q.b], q.o, q.e || "") }))]); return simpan.get(kc); }
  const jadi = g => Object.assign({ e: "" }, g.buat(), { kunci: g.k, j: g.j, bab: g.bab });
  /* memilih n soal: bentuk digilir, dan di tiap bentuk yang paling jarang dilihat didahulukan */
  function ambil(B, m, babs, n, bentuk) { const lihat = m.lihat || {}, S = new Set(babs), kel = {}; B.forEach(g => { if ((g.bab < 0 || S.has(g.bab)) && (!bentuk || bentuk.includes(g.j))) (kel[g.j] ??= []).push([(lihat[g.k] || 0) + Math.random() * .9, g]); }); Object.values(kel).forEach(L => L.sort((a, b) => a[0] - b[0]));
    const bobot = { pg: 3, bs: 2, cocok: 2 }, out = []; let giliran = []; const baru = () => { const T = Object.values(kel).filter(L => L.length).map(L => Math.floor(L[0][0])), mn = Math.min(...T); return j => kel[j].length && Math.floor(kel[j][0][0]) === mn; }; while (out.length < n) { giliran = giliran.filter(baru()); if (!giliran.length) { giliran = acak(Object.keys(kel).filter(baru()).flatMap(j => Array(bobot[j] || 1).fill(j))); if (!giliran.length) break; } out.push(kel[giliran.shift()].shift()[1]); } return acak(out).map(jadi); }
  const dariKunci = (B, k) => { const g = B.find(x => x.k === k); return g ? jadi(g) : null; };
  W.SOAL = { bank, ambil, dariKunci, BENTUK, PILIHAN, HITUNG, acak };
})(typeof window !== "undefined" ? window : globalThis);
