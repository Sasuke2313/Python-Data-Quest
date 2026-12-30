// PYTHON DATA QUEST - service worker con modo sin conexión
// La primera vez sí ocupas conexión, y pa que pandas quede guardado
// hay que jugar un nivel de pandas (del 6 pa arriba) una vez con datos.
const CACHE = 'pdq-v4';
const ARCHIVOS = [
  './',
  './index.html',
  './style.css',
  './js/niveles.js',
  './js/datos.js',
  './js/script.js',
  './js/jungla.js',
  './icon.png',
  './manifest.json'
];
const GUARDAR = ['cdn.jsdelivr.net', 'www.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      // Uno por uno: si un archivo falta, los demás sí se guardan
      .then(c => Promise.all(ARCHIVOS.map(a => c.add(a).catch(() => {}))))
      .then(() => self.skipWaiting())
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
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const esNuestro = url.origin === self.location.origin;
  const esGuardable = GUARDAR.includes(url.hostname);
  if (!esNuestro && !esGuardable) return;

  if (esGuardable) {
    // Python y pandas: primero lo guardado, es pesado y no cambia
    e.respondWith(
      caches.match(e.request, {ignoreSearch:true}).then(guardado => {
        if (guardado) return guardado;
        return fetch(e.request).then(r => {
          if (r.ok) {
            const copia = r.clone();
            caches.open(CACHE).then(c => c.put(e.request, copia));
          }
          return r;
        });
      })
    );
    return;
  }

  // Lo nuestro: primero internet pa ver la versión nueva, si no hay, lo guardado
  // ignoreSearch: script.js?v=14 encuentra el script.js guardado
  e.respondWith(
    fetch(e.request)
      .then(r => {
        if (r.ok) {
          const copia = r.clone();
          caches.open(CACHE).then(c => c.put(e.request, copia));
        }
        return r;
      })
      .catch(() => caches.match(e.request, {ignoreSearch:true}))
  );
});
