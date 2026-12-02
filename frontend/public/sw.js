/*
 * Service worker of Learn French with Natives (installable app).
 *
 * Deliberately small and safe:
 *   - pages always come from the network (never a stale version of the site);
 *     only when the device is offline does a friendly offline page show
 *   - built files (/assets/…) are served from the cache and refreshed in the
 *     background, so the app opens fast
 *   - nothing else is touched: no API call, no other site, no POST, no
 *     signed-in data is ever cached
 */
const VERSION = 'lfwn-sw-v1';
const STATIC_CACHE = `${VERSION}-static`;
const OFFLINE_URL = '/offline.html';
const PRECACHE = [OFFLINE_URL, '/icons/icon-192.png', '/favicon.png'];
const MAX_STATIC = 250;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function trim(cache) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - MAX_STATIC; i++) await cache.delete(keys[i]);
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Other hosts (the API, fonts, analytics…) and the API path: left to the browser.
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;

  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).catch(() => caches.match(OFFLINE_URL)));
    return;
  }

  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(caches.open(STATIC_CACHE).then(async (cache) => {
      const cached = await cache.match(req);
      const network = fetch(req).then((res) => {
        if (res.ok && res.type === 'basic') {
          cache.put(req, res.clone()).then(() => trim(cache)).catch(() => {});
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    }));
  }
});
