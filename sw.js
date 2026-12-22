const CACHE_NAME = 'edc-lab-v5';
const SCOPE = self.registration.scope;
const INDEX_URL = new URL('index.html', SCOPE).href;
const MANIFEST_URL = new URL('manifest.json', SCOPE).href;

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll([MANIFEST_URL])));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

function cachePut(request, response) {
  if (response && response.status === 200) {
    const copy = response.clone();
    caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
  }
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // HTML / navigation: network-first so deployments are never stale.
  if (event.request.mode === 'navigate' || url.href === INDEX_URL || url.pathname.endsWith('/index.html')) {
    event.respondWith(
      fetch(event.request)
        .then((response) => { cachePut(INDEX_URL, response); return response; })
        .catch(() => caches.match(INDEX_URL))
    );
    return;
  }

  // Unhashed homepage chunks: stale-while-revalidate for instant repeat loads.
  if (url.pathname.includes('/home/')) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        const network = fetch(event.request).then((response) => { cachePut(event.request, response); return response; });
        return cached || network;
      })
    );
    return;
  }

  // Fingerprinted assets: cache-first (long-term immutable).
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
      cachePut(event.request, response);
      return response;
    }))
  );
});
