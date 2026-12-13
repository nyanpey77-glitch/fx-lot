const SHARE_CACHE = 'fx-share-cache-v1';

self.addEventListener('install', (e) => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method === 'POST' && url.pathname.endsWith('index.html')) {
    event.respondWith((async () => {
      const formData = await event.request.formData();
      const imageFile = formData.get('chart_image');
      const sharedText = formData.get('text') || formData.get('title') || '';

      const cache = await caches.open(SHARE_CACHE);
      if (imageFile) {
        await cache.put('/shared-chart-image', new Response(imageFile));
      }
      if (sharedText) {
        await cache.put('/shared-chart-text', new Response(sharedText));
      }
      return Response.redirect('./index.html?shared=1', 303);
    })());
  }
});
