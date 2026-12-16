const CACHE_NAME = 'physics-quest-v2';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './labs.js',
  './manifest.json',
  './data/measurement.js',
  './data/motion-time.js',
  './data/electric-current.js',
  './data/heat.js',
  './data/light.js',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/electric-circuit.jpg',
  './assets/magnetic-effect.jpg',
  './assets/cells-batteries.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).catch(() => caches.match('./index.html')))
  );
});
