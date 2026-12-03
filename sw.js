// Forja Fitness — funciona sem internet e busca sempre a versão mais nova
const CACHE = 'forja-v8';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Rede primeiro, sem usar o cache do navegador (pega atualizações na hora); sem internet, usa a cópia guardada
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const mesmoSite = new URL(req.url).origin === location.origin;
  e.respondWith(
    fetch(mesmoSite ? new Request(req, { cache: 'no-cache' }) : req)
      .then(res => {
        if (res.ok && mesmoSite) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
  );
});
