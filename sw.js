// İnternet sürümü: modeller bir kez iner, sonraki açılışlar cihazdan gelir; bağlantı yokken de oyun açılır.
const SABIT = 'bf-model-a66cb284a193', SAYFA = 'bf-sayfa', KOK = new URL('./', self.location).pathname;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('bf-') && k !== SABIT && k !== SAYFA) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== self.location.origin || !u.pathname.startsWith(KOK) || e.request.headers.has('range') || u.pathname.endsWith('.mp3')) return;
  const yol = u.pathname.slice(KOK.length), adres = u.origin + u.pathname; // soru işaretinden sonrası önbellek anahtarına girmez
  if (/^(model|lib)\//.test(yol)) e.respondWith((async () => { const c = await caches.open(SABIT), v = await c.match(adres); if (v) return v; const r = await fetch(e.request); if (r.ok) e.waitUntil(c.put(adres, r.clone()).catch(() => {})); return r; })());
  else e.respondWith((async () => { const c = await caches.open(SAYFA); try { const r = await fetch(adres, { cache: 'no-cache' }); if (r.ok) e.waitUntil(c.put(adres, r.clone()).catch(() => {})); return r; } catch (h) { const v = await c.match(adres); if (v) return v; throw h; } })()); // sayfa ve kod hep en yeni; yalnız internet yoksa saklanandan
});
