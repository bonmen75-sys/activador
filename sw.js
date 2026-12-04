// Activador Bonmen Systems — guarda la app para que funcione sin internet.
// © 2026 Bonmen Systems. Cambia VERSION cuando actualices algún archivo.
const VERSION = "activador-v1";
const ARCHIVOS = ["./", "index.html", "manifest.webmanifest", "favicon.png", "apple-touch-icon.png",
                  "icono-192.png", "icono-512.png", "icono-maskable-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => {
    const copia = r.clone();
    caches.open(VERSION).then(c => c.put(e.request, copia));
    return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
