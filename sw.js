const CACHE_NAME = 'weekly-meeting-notes-v2';
const ASSETS = ['index.html','manifest.json','sw.js','icon.svg'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS))));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).catch(() => caches.match('index.html')))));