const CACHE_NAME = 'credit-memory-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/css/reset.css',
  '/css/neo-brutalism.css',
  '/css/cards.css',
  '/css/stats.css',
  '/css/animations.css',
  '/js/app.js',
  '/js/board.js',
  '/js/cards.js',
  '/js/state.js',
  '/js/rules.js',
  '/js/levels.js',
  '/js/sounds.js',
  '/js/animations.js',
  '/manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
