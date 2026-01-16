self.addEventListener("install", e=>{
  e.waitUntil(
    caches.open("danfer-cache").then(cache=>{
      return cache.addAll([
        "./",
        "./index.html",
        "./icone_danfer.png",
        "./manifest.json"
      ]);
    })
  );
});

self.addEventListener("fetch", e=>{
  e.respondWith(
    caches.match(e.request).then(resp=>{
      return resp || fetch(e.request);
    })
  );
});
