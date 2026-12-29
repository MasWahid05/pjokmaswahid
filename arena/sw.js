/* Arena selalu dibuka langsung dari web. Yang disimpan di HP hanya satu halaman kecil (luring.html) untuk memberi tahu bahwa internet mati.
   Simpanan versi 16 dihapus sendiri. Naikkan angka PINTU kalau luring.html berubah. */
const PINTU = "pintu-1", HAL = new URL("luring.html", self.location).href;
self.addEventListener("install", e => e.waitUntil((async () => { const c = await caches.open(PINTU); await c.add(new Request(HAL, { cache: "reload" })); self.skipWaiting(); })()));
self.addEventListener("activate", e => e.waitUntil((async () => { for (const n of await caches.keys()) if (/^arena-/.test(n) || /^pintu-/.test(n) && n !== PINTU) await caches.delete(n); await self.clients.claim(); })()));
self.addEventListener("fetch", e => { if (e.request.mode === "navigate" && e.request.method === "GET") e.respondWith(fetch(e.request).catch(async x => { const r = await caches.match(HAL); if (r) return r; throw x; })); });
