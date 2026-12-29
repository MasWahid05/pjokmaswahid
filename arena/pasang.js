/* PASANG: ikon Arena di layar utama HP. Ikon itu hanya pintu ke web: isinya selalu versi web terbaru. Yang disimpan di HP cuma halaman kecil "Internet mati" (sw.js). */
(function (W) {
  const N = W.navigator, ua = N.userAgent, IOS = /iPhone|iPad|iPod/.test(ua) || /Macintosh/.test(ua) && N.maxTouchPoints > 1, HP = IOS || /Android/.test(ua), DALAM = /; wv\)|FBAN|FBAV|Instagram|WhatsApp|Line\//.test(ua) || IOS && !/Safari\//.test(ua), bisa = /^https?:$/.test(W.location.protocol);
  const terpasang = () => W.matchMedia("(display-mode:standalone)").matches || N.standalone === true; let ajak = null;
  const segar = () => document.querySelectorAll(".psg").forEach(b => b.hidden = !tampil()), tampil = () => bisa && !terpasang() && (!!ajak || HP);
  W.addEventListener("beforeinstallprompt", e => { e.preventDefault(); ajak = e; segar(); }); W.addEventListener("appinstalled", () => { ajak = null; segar(); W.ARENA.pesan("Arena terpasang. Buka dari ikon di layar HP-mu"); });
  const tombol = () => `<button type="button" class="tb psg" ${tampil() ? "" : "hidden"}>Pasang di HP</button>`;
  const LANGKAH = () => DALAM ? ["Ketuk menu di pojok layar (titik tiga atau tombol bagikan)", `Pilih <b>Buka di ${IOS ? "Safari" : "Chrome"}</b>`, "Ketuk lagi tombol <b>Pasang di HP</b>"] : IOS ? ["Ketuk tombol <b>Bagikan</b> (kotak dengan panah ke atas)", "Geser, lalu pilih <b>Tambah ke Layar Utama</b>", "Ketuk <b>Tambah</b>", "Buka dari ikon baru, lalu masuk dengan ID dan kata sandimu"] : ["Ketuk menu <b>titik tiga</b> di pojok kanan atas Chrome", "Pilih <b>Instal aplikasi</b> atau <b>Tambahkan ke layar utama</b>", "Ketuk <b>Instal</b>, lalu buka dari ikon baru"];
  async function pasang() { if (ajak) { const a = ajak; ajak = null; a.prompt(); try { await a.userChoice; } catch (e) { } segar(); return; } const { layar, $, kepala } = W.ARENA; layar(`<div class="hal" style="max-width:480px">${kepala("Pasang di HP", "masuk")}<div class="kt"><p>Arena akan punya ikon sendiri di layar HP-mu dan sekali ketuk langsung terbuka. Tidak ada yang perlu diunduh, jadi HP-mu tidak terbebani.</p><ol class="psl">${LANGKAH().map(x => `<li>${x}</li>`).join("")}</ol></div></div>`); }
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest(".psg")) { W.ARENA.S.klik(); pasang(); } });
  if (bisa && "serviceWorker" in N) W.addEventListener("load", () => N.serviceWorker.register("sw.js", { updateViaCache: "none" }).catch(() => { }));
  W.PASANG = { tombol, terpasang, tampil };
})(window);
