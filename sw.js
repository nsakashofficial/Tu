// Meetwoyou Service Worker v8 — App shell + runtime cache
const CACHE = 'meetwoyou-v8';
const SHELL = [
  './',
  './index.html',
  './dashboard.html',
  './messenger.html',
  './reels.html',
  './privacy.html',
  './terms.html',
  './site.webmanifest',
  './manifest.json',
  './web-app-manifest-192x192.png',
  './web-app-manifest-512x512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(SHELL).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Network-first for HTML (so updates ship fast), cache-first for everything else
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Never cache Firebase / Firestore / Cloudinary upload calls
  if (
    url.hostname.includes('firebaseio') ||
    url.hostname.includes('firestore.googleapis') ||
    url.hostname.includes('identitytoolkit') ||
    url.hostname.includes('cloudinary.com/v1_1') ||
    url.hostname.includes('ipapi.co')
  ) return;

  if (req.mode === 'navigate' || req.destination === 'document') {
    e.respondWith(
      fetch(req).then(r => {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
        return r;
      }).catch(() => caches.match(req).then(m => m || caches.match('./index.html')))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(cached => cached || fetch(req).then(r => {
      if (r && r.status === 200 && r.type === 'basic') {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return r;
    }).catch(() => cached))
  );
});
