const CACHE = "ooc-v2";  // версия поднята, чтобы кэш обновился
const FILES = [
  "/",
  "/index.html",
  "/manifest.json",
  "/ooc_icon-512.png",
  "/OOC Install 1.1.exe"  // exe тоже в кэше — скачивается даже офлайн
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request))
  );
});
