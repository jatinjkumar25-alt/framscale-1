// FarmScale service worker: makes the app open fast and work offline.
// Change CACHE name (v1 -> v2) whenever you upload a new version of the site.
var CACHE = 'farmscale-v4';
var FILES = ['./', './index.html', './manifest.json', './config.js', './icon-192.png', './icon-512.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }));
  self.skipWaiting();
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var same = new URL(e.request.url).origin === location.origin;
  // Our own files: network first (always fresh), cache as backup when offline.
  // Other sites (weather, charts, fonts): try network, fall back to cache.
  e.respondWith(
    fetch(e.request).then(function (r) {
      if (same && r.ok) { var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); }
      return r;
    }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('./index.html'); }); })
  );
});
