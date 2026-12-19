const CACHE_NAME = 'fullmark-hub-local-v5';
const APP_FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './pwa.js',
  './pwa.css',
  './css/theme.css',
  './js/data-articles.js',
  './js/data-pdf-files.js',
  './js/data-pdf-pages.js',
  './js/app.js',
  './js/form-shim.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './assets/artigo-a01-ficha-demo.pdf',
  './assets/artigo-a02-ficha-demo.pdf',
  './assets/artigo-a03-ficha-demo.pdf',
  './assets/artigo-a04-ficha-demo.pdf',
  './assets/artigo-a05-ficha-demo.pdf',
  './assets/artigo-a06-ficha-demo.pdf',
  './assets/artigo-a07-ficha-demo.pdf',
  './assets/artigo-a08-ficha-demo.pdf',
  './assets/artigo-a09-ficha-demo.pdf',
  './assets/artigo-a10-ficha-demo.pdf',
  './assets/briefing-exemplo.pdf',
  './assets/metodologia-exemplo.pdf',
  './assets/previa-exemplo.pdf',
  './assets/versao-final-exemplo.pdf'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(names.filter(name => name.startsWith('fullmark-hub-local-') && name !== CACHE_NAME).map(name => caches.delete(name))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      if (request.mode === 'navigate') {
        const app = await caches.match('./index.html');
        if (app) return app;
      }
      throw error;
    }
  })());
});
