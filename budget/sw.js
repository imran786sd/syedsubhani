// Budget Tracker Pro has been retired and merged into ../tracker/.
// This replacement service worker removes only the old Budget Tracker Pro
// caches (for example, "budget-pro-v1"), unregisters itself, and reloads
// any pages it controls so installed users receive the redirect page
// instead of the stale app. It deliberately has no fetch handler and does
// not delete caches belonging to the tracker or any sibling tool.

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames
          .filter((cacheName) => cacheName.toLowerCase().includes('budget'))
          .map((cacheName) => caches.delete(cacheName))
      );
    } catch (error) {
      // Continue to unregister even if cache cleanup fails; without this
      // worker, the next load will come from the network.
    }

    try {
      await self.registration.unregister();
    } catch (error) {
      // Still reload controlled pages below so they can fetch the
      // redirect page from the network.
    }

    const clients = await self.clients.matchAll({ type: 'window' });
    await Promise.all(
      clients.map((client) => client.navigate(client.url).catch(() => undefined))
    );
  })());
});
