/* Uso sin conexión: primero la red (para ver cambios), y la copia guardada si falla */
const CACHE = "almanatec-0.8.1";
const BASE = ["./", "index.html", "config.js", "temas.js", "datos.json", "manifest.webmanifest", "icono-192.png", "icono-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith("almanatec-") && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const pet = e.request, url = new URL(pet.url);
  const propia = url.origin === location.origin, fuente = /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (pet.method !== "GET" || !(propia || fuente)) return;
  e.respondWith(fetch(pet, propia ? { cache: "no-cache" } : undefined)
    .then(res => {
      if (res.ok || res.type === "opaque") { const copia = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(pet, copia))); }
      return res;
    })
    .catch(async () => (await caches.match(pet, { ignoreSearch: pet.mode === "navigate" })) || Response.error()));
});
