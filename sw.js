const CACHE_NAME = 'cash-leak-v3';
const ASSETS = [
  '/cash-leak/',
  '/cash-leak/index.html',
  '/cash-leak/manifest.webmanifest',
  '/cash-leak/icon-192.png',
  '/cash-leak/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
