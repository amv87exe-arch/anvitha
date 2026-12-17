// Offline support: app files are cached on install; Google Fonts are cached the first time they load.
const VERSION = 'line-home-v36';
const SHELL = ['./', 'index.html', 'styles/style.css', 'scripts/core.js', 'scripts/math.js', 'scripts/math4.js', 'scripts/langdata.js', 'scripts/lang.js', 'scripts/hindi4.js', 'scripts/kannada4.js', 'scripts/subjects3.js', 'scripts/learn.js', 'scripts/learn-science.js', 'scripts/learn-english.js', 'scripts/learn-gk.js', 'scripts/learn-evs.js', 'scripts/subjects4.js', 'scripts/games.js', 'scripts/sync.js', 'scripts/main.js',
  'assets/anvitha.jpg', 'assets/icon-192.png', 'assets/icon-512.png', 'assets/icon-maskable.png', 'assets/apple-touch-icon.png', 'manifest.webmanifest'];

self.addEventListener('install', e => {
  // cache: 'reload' skips the browser's HTTP cache so a new version never stores stale files
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Network first for the app files so updates arrive straight away; fall back to the cache when offline.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !font) return;
  e.respondWith(
    fetch(req, font ? undefined : { cache: 'no-cache' }).then(res => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match('index.html')))
  );
});
