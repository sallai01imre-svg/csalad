// A telefonos értesítések fogadása. Adatot nem tárol.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch (x) { /* üres üzenet */ }
  e.waitUntil(self.registration.showNotification('Család', { body: d.szoveg || 'Újdonság van a családi felületen.', icon: 'ikon-192.png', data: { ful: d.ful || '' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const ful = e.notification.data.ful;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => l[0] ? (l[0].postMessage({ ful }), l[0].focus()) : self.clients.openWindow('./#ful=' + encodeURIComponent(ful))));
});
