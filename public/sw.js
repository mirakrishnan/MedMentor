/* ============================================
   MedMentor AI — Service Worker

   Strategy:
   - Navigations: network-first, falling back to the cached shell so the
     app still opens offline.
   - Hashed build assets (/assets/*): cache-first; the filename changes
     whenever the content does, so a stale hit is impossible.
   - Everything else same-origin: stale-while-revalidate.
   Cross-origin requests (fonts, CDNs) are left to the browser.
   ============================================ */

const VERSION = 'v1';
const SHELL_CACHE = `medmentor-shell-${VERSION}`;
const ASSET_CACHE = `medmentor-assets-${VERSION}`;
const RUNTIME_CACHE = `medmentor-runtime-${VERSION}`;

/**
 * Everything is resolved against the worker's own directory rather than the
 * domain root, so the same file works whether the site is served from `/`
 * or from a project subpath like `/MedMentor/` on GitHub Pages.
 */
const BASE = self.location.pathname.replace(/sw\.js$/, '');
const INDEX_URL = `${BASE}index.html`;
const ASSETS_PREFIX = `${BASE}assets/`;

/** Minimum needed to boot the app offline. */
const SHELL_URLS = [BASE, INDEX_URL, `${BASE}favicon.svg`, `${BASE}manifest.webmanifest`];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      // Individual failures must not abort the whole install.
      .then((cache) => Promise.allSettled(SHELL_URLS.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  const keep = new Set([SHELL_CACHE, ASSET_CACHE, RUNTIME_CACHE]);
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // --- Navigations ---
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(SHELL_CACHE).then((cache) => cache.put(INDEX_URL, copy));
          return response;
        })
        .catch(() =>
          caches
            .match(INDEX_URL)
            .then((cached) => cached || caches.match(BASE))
        )
    );
    return;
  }

  // --- Immutable hashed build output ---
  if (url.pathname.startsWith(ASSETS_PREFIX)) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(ASSET_CACHE).then((cache) => cache.put(request, copy));
            }
            return response;
          })
      )
    );
    return;
  }

  // --- Everything else: stale-while-revalidate ---
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || network;
    })
  );
});
