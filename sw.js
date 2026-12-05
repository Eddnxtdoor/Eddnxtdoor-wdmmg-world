// WDMMG moved to https://eddnxtdoor.github.io/WDMMG/. This worker removes the old offline copy and unregisters itself.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => /^world-/.test(k)).map((k) => caches.delete(k))))
  .then(() => self.registration.unregister()).then(() => self.clients.matchAll({ type: 'window' })).then((cs) => cs.forEach((c) => c.navigate(c.url)))); });
