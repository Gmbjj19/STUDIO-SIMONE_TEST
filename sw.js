const CACHE_NAME = 'studio-simone-v15';
const CORE_ASSETS = [
  './',
  './index.html',
  './conta.html',
  './servicos.html',
  './galeria.html',
  './sobre.html',
  './admin.html',
  './assets/css/app.css',
  './assets/js/app.js',
  './assets/js/scheduling.js',
  './assets/js/conta.js',
  './assets/js/admin-ceo.js',
  './assets/icons/simone-app-icon-64.png',
  './assets/icons/simone-app-icon-180.png',
  './assets/icons/simone-app-icon-192.png',
  './assets/icons/simone-app-icon-512.png',
  './assets/images/logo-simone-branco.png',
  './assets/images/logo-simone-branco-450.png',
  './assets/images/logo-simone-dourado.png',
  './assets/images/logo-simone-dourado-450.png',
  './assets/images/logo-simone-vinho.png',
  './assets/images/logo-simone-vinho-450.png',
  './assets/img/hero-portrait.jpg',
  './assets/img/hero-portrait-480.jpg',
  './supabase-config.js',
  './manifest.webmanifest'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (
    url.searchParams.has('code') ||
    url.searchParams.has('error') ||
    url.searchParams.has('error_description') ||
    url.searchParams.has('redefinir')
  ) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.ok && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
