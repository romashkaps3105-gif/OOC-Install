const CACHE = "ooc-v2";
const FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./ooc_icon-512.png",
  "./OOC Install 1.1.exe"
];

// При установке кэшируем все файлы
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
});

// При активации удаляем старые версии кэша
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
});

// Отвечаем из кэша, если файл там есть, иначе — из сети
self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request))
  );
});
