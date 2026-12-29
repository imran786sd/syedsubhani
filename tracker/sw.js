// ==========================================
// SERVICE WORKER (Budget Tracker only)
// Cache is scoped to this app: activation deletes only this app's old
// caches, never other tools' caches on the same origin.
// ==========================================

const CACHE_NAME = 'tracker-budget-v4';
const CACHE_PREFIX = 'tracker-budget-';

// Files to cache immediately on install
const ASSETS = [
    './',
    './index.html',
    './style.css',
    './app.js',
    './config.js',
    './firebase-init.js',
    './manifest.json'
];

// Cross-origin GETs we are willing to cache (the CDNs this app loads).
const CACHEABLE_CDN_HOSTS = [
    'd3js.org',
    'fonts.googleapis.com',
    'fonts.gstatic.com',
    'cdnjs.cloudflare.com'
];

self.addEventListener('install', (e) => {
    self.skipWaiting();
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys()
            .then((keyList) => Promise.all(keyList.map((key) => {
                // Only clean up this app's previous caches.
                if (key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME) {
                    return caches.delete(key);
                }
                return undefined;
            })))
            .then(() => self.clients.claim())
    );
});

// Network first, fallback to cache. Only GET, only same-origin or listed CDNs.
self.addEventListener('fetch', (e) => {
    if (e.request.method !== 'GET') return; // never cache POST etc. (Firestore writes)

    let url;
    try { url = new URL(e.request.url); } catch (err) { return; }
    const sameOrigin = url.origin === self.location.origin;
    const listedCdn = CACHEABLE_CDN_HOSTS.includes(url.hostname);
    if (!sameOrigin && !listedCdn) return; // let the browser handle everything else

    e.respondWith(
        fetch(e.request)
            .then((response) => {
                if (response && (response.ok || response.type === 'opaque')) {
                    const resClone = response.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(e.request, resClone));
                }
                return response;
            })
            .catch(() => caches.match(e.request))
    );
});
