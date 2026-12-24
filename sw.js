const CACHE = 'trip-planner-v16';
const FILES = ['./', 'index.html', 'seed.js', 'icons.js', 'places.js', 'art.js', 'photos.js', 'manifest.webmanifest', 'icon.png', 'leaflet.js', 'leaflet.css', 'kunming-map.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(async f => {
    // Skip every saved copy, or an update can store the old page again.
    const r = await fetch(f + '?v=' + CACHE, { cache: 'reload' });
    if (!r.ok) throw Error(f);
    await c.put(f, r);
  }))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('trip-planner-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Cache first, so the app opens instantly even on slow or blocked networks.
self.addEventListener('fetch', e => {
  // Keep map tiles the user has already viewed, so those areas still show offline.
  if (e.request.url.startsWith('https://tile.openstreetmap.org/')) {
    e.respondWith(caches.open('trip-tiles').then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const r = await fetch(e.request);
      if (r.ok) e.waitUntil(c.put(e.request, r.clone()).then(() => c.keys()).then(k => Promise.all(k.slice(0, Math.max(0, k.length - 600)).map(x => c.delete(x)))));
      return r;
    }));
    return;
  }
  // Photos stay saved between app updates.
  if (e.request.url.startsWith(new URL('photos/', self.registration.scope).href)) {
    e.respondWith(caches.open('trip-photos').then(async c => {
      const hit = await c.match(e.request.url);
      if (hit) return hit;
      const r = await fetch(e.request);
      if (r.ok) e.waitUntil(c.put(e.request.url, r.clone()));
      return r;
    }));
    return;
  }
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
