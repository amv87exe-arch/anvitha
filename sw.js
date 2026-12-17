// Offline support: app files are cached on install; Google Fonts are cached the first time they load.
const VERSION = 'line-home-v35';
const SHELL = ['./', 'index.html', 'style.css', 'core.js', 'math.js', 'math4.js', 'langdata.js', 'lang.js', 'hindi4.js', 'kannada4.js', 'subjects3.js', 'learn.js', 'learn-science.js', 'learn-english.js', 'learn-gk.js', 'learn-evs.js', 'subjects4.js', 'games.js', 'sync.js', 'main.js',
  'assets/anvitha.jpg', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable.png', 'apple-touch-icon.png'];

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
