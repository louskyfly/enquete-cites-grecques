/* Service worker — Le monde des cités grecques
   Cache l'application après le premier chargement pour un usage hors ligne. */
const CACHE = 'cites-grecques-v4';
const ASSETS = [
  './',
  './index.html',
  './prof.html',
  './styles.css',
  './data.js',
  './art.js',
  './app.js',
  './manifest.webmanifest',
  './cover.png',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './assets/photos/acropole.jpg',
  './assets/photos/athenes-ville.jpg',
  './assets/photos/coin.jpg',
  './assets/photos/delphes.jpg',
  './assets/photos/ferry.jpg',
  './assets/photos/fishing.jpg',
  './assets/photos/hotel.jpg',
  './assets/photos/musee.jpg',
  './assets/photos/patras.jpg',
  './assets/photos/poseidon.jpg',
  './assets/photos/pythie.jpg',
  './assets/photos/sounion.jpg',
  './assets/photos/sounion-wide.jpg',
  './assets/photos/sphinx.jpg',
  './assets/photos/stade.jpg',
  './assets/maps/route.jpg',
  './assets/maps/route-scene.jpg',
  './assets/maps/mers.jpg',
  './assets/maps/patras.jpg',
  './assets/maps/athenes.jpg',
  './assets/maps/sounion.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.match('./index.html')));
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
