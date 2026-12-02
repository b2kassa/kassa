// Қобиқ файллари телефонда сақланади — илова тез очилади. Маълумотнинг ўзи (касса рақамлари) сақланмайди.
const KESH = 'kassa-qobiq-v1';
const FAYLLAR = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(KESH).then(c => c.addAll(FAYLLAR))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== KESH).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;                 // Google сўровларига тегилмайди
  // Аввал интернетдан (янгиланиш дарҳол кўринсин), бўлмаса — сақланганидан
  e.respondWith(fetch(e.request).then(r => { const n = r.clone(); caches.open(KESH).then(c => c.put(e.request, n)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
