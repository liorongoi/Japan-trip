const CACHE = 'jp27-v14';
const SHELL = ['./', 'index.html', 'app.js', 'plan.js', 'places.json', 'manifest.webmanifest', 'icon.svg',
  'vendor/leaflet.css', 'vendor/leaflet.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('jp27-') && k !== CACHE && k !== 'jp27-tiles').map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const tile = /arcgisonline|gsi\.go\.jp|tile\.openstreetmap|openrailwaymap/.test(u.host);
  if (tile) {
    e.respondWith(caches.open('jp27-tiles').then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      try { const r = await fetch(e.request); if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; } catch (err) { return hit || Response.error(); }
    }));
    return;
  }
  // App files: network first so updates arrive, cache as fallback for offline use.
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
