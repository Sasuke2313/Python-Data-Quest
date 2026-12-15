// PYTHON DATA QUEST - service worker
// Guarda los archivos del juego pa que abra rápido y sin internet.
// Python, pandas y el login siguen necesitando conexión la primera vez.
const CACHE = 'pdq-v1';
const ARCHIVOS = [
  './',
  './index.html',
  './script.js',
  './icon.png',
  './manifest.json'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(claves => Promise.all(claves.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  // Solo lo nuestro. Pyodide, Firebase y Google van directo a internet.
  if (!e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(
    fetch(e.request)
      .then(r => {
        const copia = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copia));
        return r;
      })
      .catch(() => caches.match(e.request))
  );
});
