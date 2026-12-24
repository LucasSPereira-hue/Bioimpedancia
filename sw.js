const CACHE_NAME = 'bioimpedancia-v17';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './posts.css',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './Logo/logo-card.png',
  './Foto/foto-card.jpg',
  './lib/html2canvas.min.js',
  './lib/jspdf.umd.min.js'
];

// Hosts externos usados pela ficha (Tailwind e fonte Poppins).
// São guardados no cache na primeira visita online para funcionar offline depois.
const EXTERNAL_HOSTS = [
  'cdn.tailwindcss.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com'
];

// Instala e guarda os arquivos no cache
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Limpa caches antigos se houver atualização
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

// Responde usando o cache primeiro (funciona offline)
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  const isExternalAsset = EXTERNAL_HOSTS.includes(url.hostname);

  // Ignora outras origens que não sejam os recursos conhecidos acima
  if (url.origin !== self.location.origin && !isExternalAsset) return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request)
        .then((networkResponse) => {
          // Guarda recursos externos (Tailwind/fontes) para uso offline
          if (isExternalAsset && networkResponse && (networkResponse.ok || networkResponse.type === 'opaque')) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return networkResponse;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
