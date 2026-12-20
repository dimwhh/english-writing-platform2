/* Service worker: lets the app open without internet after the first visit.
   Strategy: network first (so updates arrive immediately when online),
   falling back to the cached copy when offline. Only same-origin GET requests
   are handled; nothing is sent anywhere. */
const CACHE = 'ewp-v2';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './assets/css/style.css', './assets/icons/favicon.svg', './assets/icons/icon-192.png', './assets/icons/apple-touch-icon.png',
  './assets/js/data/essays-a.js', './assets/js/data/essays-b.js', './assets/js/data/vocab.js', './assets/js/data/phrases.js',
  './assets/js/data/writing-tasks.js', './assets/js/data/lessons.js',
  './assets/js/storage.js', './assets/js/grammar.js', './assets/js/analyzer.js', './assets/js/vocabulary.js', './assets/js/learning.js',
  './assets/js/ui.js', './assets/js/studio.js', './assets/js/tasks.js', './assets/js/centers.js', './assets/js/focus.js', './assets/js/app.js'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
  );
});
