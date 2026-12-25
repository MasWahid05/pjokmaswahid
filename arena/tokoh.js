/* Tokoh, kostum, dan gerakan kemenangan (Victory Moves). h = harga koin, 0 = langsung punya. c = [baju, strip, celana, sepatu] */
(function (W) {
  const S = "#ffffff";
  const TOKOH = [
    { id: "bima", n: "Bima", t: "The Runner", h: 0, c: ["#ff7a1f", S, "#1d4fa3", "#e23b3b"], o: { kulit: "#dba06a", rambut: "jabrik", alis: 8, skala: .96 } },
    { id: "sari", n: "Sari", t: "The Jumper", h: 0, c: ["#ffcb2e", S, "#7a3fd1", "#1273d6"], o: { kulit: "#eab98a", rambut: "kuncir", pita: "#ff4f8b", alis: 6, skala: .94 } },
    { id: "raka", n: "Raka", t: "The Striker", h: 0, c: ["#1e9bff", S, "#0c2d5a", "#ffc91f"], o: { kulit: "#c98a56", rambut: "cepak", ikat: "#ff4b3e", alis: 9, skala: .98 } },
    { id: "nala", n: "Nala", t: "The Dancer", h: 0, c: ["#ff6fa3", S, "#3b2a6b", "#ffffff"], o: { kulit: "#d9a070", rambut: "ekor", pita: "#ffc91f", alis: 6, skala: .95 } },
    { id: "togar", n: "Togar", t: "The Keeper", h: 60, c: ["#17b26a", "#0b3d2a", "#0b3d2a", "#ffffff"], o: { kulit: "#a86a3d", rambut: "ikal", wr: "#1d120c", alis: 10, skala: 1.02 } },
    { id: "maya", n: "Maya", t: "The Thinker", h: 60, c: ["#8b5cf6", S, "#1f2a4d", "#ff7a1f"], o: { kulit: "#edc096", rambut: "bob", ikat: "#4cc9ff", kaca: "#10233a", alis: 6, skala: .93 } },
    { id: "dion", n: "Dion", t: "The Rebel", h: 100, c: ["#11182a", "#ff4b3e", "#ff4b3e", "#ffffff"], o: { kulit: "#c98a56", rambut: "mohawk", wr: "#ff4b3e", alis: 11, skala: .98 } },
    { id: "kirana", n: "Kirana", t: "The Pesilat", h: 100, c: ["#1b1f2e", "#ffc91f", "#1b1f2e", "#c98a56"], o: { kulit: "#d9a070", rambut: "sanggul", wr: "#20120c", pita: "#ff4b3e", alis: 7, skala: .95 } },
    { id: "rio", n: "Rio", t: "The Coach Kid", h: 120, c: ["#ffffff", "#ff4b3e", "#22304a", "#1e9bff"], o: { kulit: "#edc096", rambut: "topi", topi: "#ff4b3e", brim: "#22304a", kaca: "#10233a", alis: 8, skala: .96 } },
    { id: "ayu", n: "Ayu", t: "The Archer", h: 120, c: ["#0fa3a3", "#fff3b8", "#0c4a5a", "#ffc91f"], o: { kulit: "#c98a56", rambut: "kepang", wr: "#2a1710", pita: "#4cc9ff", alis: 6, skala: .95 } },
    { id: "robo", n: "Robo", t: "The Machine", h: 260, c: ["#4a5d78", "#4cc9ff", "#26344a", "#4cc9ff"], o: { kulit: "#b9c7d6", rambut: "robot", wr: "#7f93aa", alis: 9, skala: 1 } },
    { id: "rimba", n: "Rimba", t: "The Tiger", h: 320, c: ["#1b1f2e", "#ffc91f", "#1b1f2e", "#f59a2b"], o: { kulit: "#f7a63a", rambut: "harimau", alis: 10, skala: 1.02 } }];
  const KOSTUM = [
    { id: "awal", n: "Original Kit", h: 0 }, { id: "storm", n: "Storm Runner", h: 60, c: ["#0f4fb5", "#4cc9ff", "#0a1b33", "#ffc91f"] },
    { id: "cobra", n: "Green Cobra", h: 60, c: ["#0f9a58", "#d7ff5a", "#0c3b2a", S] }, { id: "hawk", n: "Red Hawk", h: 90, c: ["#d3202f", "#ffd21f", "#3a0d16", S] },
    { id: "night", n: "Night Ninja", h: 140, c: ["#1c2230", "#ff4b3e", "#1c2230", "#ff4b3e"] }, { id: "candy", n: "Candy Pop", h: 140, c: ["#ff6fa3", "#fff3b8", "#5fc7e8", S] },
    { id: "titan", n: "Titan Armor", h: 220, c: ["#6a34c9", "#d9c2ff", "#2b1160", "#c3ccd6"] }, { id: "gold", n: "Golden Champion", h: 320, c: ["#f0b400", S, "#7a4a00", S] }];
  KOSTUM.push({ id: "track0", n: "Preseason Kit", h: null, c: ["#0b7285", "#ffd21f", "#063b46", "#ffd21f"] }, { id: "track1", n: "Rise of Speed Kit", h: null, c: ["#ff5a1f", "#ffe680", "#2a0f3d", "#4cc9ff"] }, { id: "track2", n: "Power of Unity Kit", h: null, c: ["#0f9a58", "#ff6fa3", "#10233a", "#ffd21f"] });
  const GAYA = [["sorak", "Victory Jump", 0, "sorak", .4], ["lambai", "Friendly Wave", 0, "lambai", .4], ["tepuk", "Big Clap", 0, "tepuk", .55], ["bintang", "Star Jump", 40, "bintang", .42], ["tari", "Dance Time", 60, "tari", .9], ["kapal", "Airplane", 80, "kapal", 1.5], ["tali", "Rope Show", 80, "lompattali", .12], ["pushup", "Power Push", 90, "pushup", .5], ["roket", "Rocket Jump", 100, "squatjump", .9], ["dribel", "Ball Control", 100, "dribel", .3], ["giring", "Soccer Star", 100, "giringkaki", .3], ["pukul", "Quick Punch", 120, "pukul", .5], ["guling", "Super Roll", 140, "guling", .7], ["silat", "Silat Combo", 200, "kombinasi", 1.2]].map(([id, n, h, g, u]) => ({ id, n, h, g, u }));
  W.TOKO = { TOKOH, KOSTUM, GAYA, tokoh: id => TOKOH.find(t => t.id === ({ a: "bima", b: "sari" }[id] || id)) || TOKOH[0],
    opsi(id, kos) { const t = this.tokoh(id), k = KOSTUM.find(x => x.id === kos), [baju, strip, celana, sepatu] = (k && k.c) || t.c; return Object.assign({ baju, strip, celana, sepatu, nomor: String(TOKOH.indexOf(t) + 1) }, t.o); } };
})(typeof window !== "undefined" ? window : globalThis);
