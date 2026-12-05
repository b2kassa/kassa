// Қобиқ файллари телефонда сақланади — илова ДАРҲОЛ очилади (интернетни кутмайди).
// Янги версия фонда юклаб олинади ва кейинги очилишда кўринади. Касса рақамлари бу ерда сақланмайди.
const KESH = 'kassa-qobiq-v2';
const FAYLLAR = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(KESH).then(c => c.addAll(FAYLLAR))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== KESH).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET') return;   // Google сўровларига тегилмайди
  const kalit = e.request.mode === 'navigate' ? 'index.html' : e.request;     // ?source=pwa каби қўшимчалар бўлса ҳам топилади
  const yangi = fetch(e.request).then(r => { if (r.ok) { const n = r.clone(); caches.open(KESH).then(c => c.put(kalit, n)); } return r; });
  e.respondWith(caches.match(kalit).then(r => {
    if (r) { e.waitUntil(yangi.catch(() => {})); return r; }   // сақланган — дарҳол, янгиси фонда
    return yangi.catch(() => caches.match('index.html'));
  }));
});
