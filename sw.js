/**
 * EntregaApp — Service Worker
 * Estrategia: Cache-first con actualización en background.
 * Permite uso offline completo una vez instalada la app.
 */

const CACHE_NAME = "entregaapp-v1";

/** Archivos a pre-cachear en la instalación */
const PRECACHE_ASSETS = [
  "./",
  "./Hoja_Del_Entregador.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./icon.svg"
];

/* ── Instalación: pre-cachear todos los assets estáticos ── */
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())  // activar inmediatamente
  );
});

/* ── Activación: eliminar caches viejos de versiones anteriores ── */
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())  // tomar control de todas las tabs
  );
});

/* ── Fetch: cache-first, red como fallback ── */
self.addEventListener("fetch", event => {
  // Solo interceptar peticiones GET al mismo origen
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;

      // No está en caché → buscar en red y guardar copia
      return fetch(event.request)
        .then(response => {
          // Solo cachear respuestas válidas
          if (!response || response.status !== 200 || response.type !== "basic") {
            return response;
          }
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          return response;
        })
        .catch(() => {
          // Sin red y sin caché: devolver página principal como fallback
          return caches.match("./Hoja_Del_Entregador.html");
        });
    })
  );
});
