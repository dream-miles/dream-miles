const CACHE_NAME = 'dream-miles-google-reviews-v2';
const CORE = ['./','./index.html','./styles.css','./app.js','./config.js','./manifest.json','./dream-miles-logo.jpeg','./icon-192.png','./icon-512.png','./kashmir.jpg','./kedarnath.jpg','./amarnath.jpg','./jagannath-puri.jpg'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => { if (event.request.method === 'GET' && new URL(event.request.url).origin === self.location.origin) event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request))); });
