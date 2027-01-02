/* Vínculo Parlamentar (demonstração) — service worker.
   Guarda o painel e os icones no aparelho para abrir offline depois
   da primeira visita. Ao publicar uma versao nova do painel, troque
   o numero da versao do cache abaixo (v1 -> v2 ...) para a novidade
   chegar a quem ja instalou. */
const CACHE = 'vinculo-parlamentar-demo-v10';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './pwa.js',
  './config.js',
  './regioes.js',
  './mapa-mg.js',
  './comercial.js',
  './comercial.css',
  './apresentacao.html',
  './favicon.ico',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // links externos: rede normal

  // Navegacao: rede primeiro (versao nova chega logo), cache como reserva offline.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put('./index.html', copy));
          return response;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Demais arquivos do painel: cache primeiro, rede como reserva.
  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request).then((response) => {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(request, copy));
      }
      return response;
    }))
  );
});
