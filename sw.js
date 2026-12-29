/* KCD2 Türkçe Kontrol Rehberi — çevrimdışı önbellek (v3.0.2) */
const VER = '3.0.2';
const CORE = `kcd2-core-${VER}`;
const DATA = `kcd2-data-${VER}`;
const ASSETS = `kcd2-assets-${VER}`;
const CORE_URLS = [
  './', './index.html', './sw.js',
  'data/quests.json', 'data/achievements.json', 'data/recipes_books.json',
  'data/poi_122.json', 'data/treasures.json', 'data/treasure_maps.json', 'data/treasure_chests.json',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CORE).then(c => c.addAll(CORE_URLS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => ![CORE, DATA, ASSETS].includes(k)).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const trim = async (cacheName, max = 1800) => {
  const c = await caches.open(cacheName);
  const keys = await c.keys();
  if (keys.length > max) await Promise.all(keys.slice(0, keys.length - max).map(k => c.delete(k)));
};

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== self.location.origin) return;
  const scope = self.registration.scope || self.location.href;
  const basePath = new URL('.', scope).pathname;
  if (!u.pathname.startsWith(basePath)) return;
  const path = u.pathname.slice(basePath.length);
  const cacheKey = new Request(path + u.search, { method: 'GET' });

  // Sayfa: ağ öncelikli, çevrimdışında önbellek
  if (path === '' || path === 'index.html') {
    e.respondWith(
      fetch(req).then(r => {
        if (r.ok) caches.open(CORE).then(c => c.put(cacheKey, r.clone()));
        return r;
      }).catch(() => caches.match(cacheKey).then(r => r || caches.match('./index.html')))
    );
    return;
  }

  // JSON: eski-önbellekle hemen yanıt, arka planda yenile (stale-while-revalidate)
  if (path.startsWith('data/') || path === 'manifest.json') {
    e.respondWith(
      caches.match(cacheKey).then(hit => {
        const net = fetch(req).then(r => {
          if (r.ok) caches.open(DATA).then(c => c.put(cacheKey, r.clone()));
          return r;
        }).catch(() => hit);
        return hit || net;
      })
    );
    return;
  }

  // İkon ve haritalar: değişmez dosyalar, önbellek öncelikli
  if (path.startsWith('icons/') || path.startsWith('maps/')) {
    e.respondWith(
      caches.match(cacheKey).then(hit => hit || fetch(req).then(r => {
        if (r.ok) {
          caches.open(ASSETS).then(c => c.put(cacheKey, r.clone())).then(() => trim(ASSETS));
        }
        return r;
      }))
    );
  }
});
