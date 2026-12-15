// PYTHON DATA QUEST - service worker con modo sin conexión
// Guarda el juego Y lo de internet (Pyodide, pandas, Firebase).
// La primera vez sí ocupas conexión, y pa que pandas quede guardado
// hay que jugar un nivel de pandas (del 6 pa arriba) una vez con datos.
const CACHE = 'pdq-v2';
const ARCHIVOS = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './icon.png',
  './manifest.json'
];
// De estos dominios sí guardamos copia: es Python y pandas
const GUARDAR = ['cdn.jsdelivr.net', 'www.gstatic.com'];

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
  const url = new URL(e.request.url);
  const esNuestro = url.origin === self.location.origin;
  const esGuardable = GUARDAR.includes(url.hostname);
  if (!esNuestro && !esGuardable) return; // Google login y Firestore van directo

  if (esGuardable) {
    // Python y pandas: primero lo guardado, es pesado y no cambia
    e.respondWith(
      caches.match(e.request).then(guardado => {
        if (guardado) return guardado;
        return fetch(e.request).then(r => {
          const copia = r.clone();
          caches.open(CACHE).then(c => c.put(e.request, copia));
          return r;
        });
      })
    );
    return;
  }

  // Lo nuestro: primero internet pa ver la versión nueva, si no hay, lo guardado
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
