const CACHE = "dream-miles-v3";
const FILES = ["./", "./index.html", "./styles.css", "./config.js", "./app.js", "./manifest.json", "./dream-miles-logo.jpeg", "./icon-192.png", "./icon-512.png", "./icon-180.png"];
self.addEventListener("install", event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES))));
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});
