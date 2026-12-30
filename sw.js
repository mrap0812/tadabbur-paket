// Aplikasi pindah ke /tafakkur/. Hapus simpanan berkas lama, lalu lepaskan diri.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('tadabbur-')).map(x => caches.delete(x)))).then(() => self.registration.unregister()).then(() => self.clients.matchAll({ type: 'window' })).then(c => c.forEach(x => x.navigate(new URL('../tafakkur/', self.registration.scope).href).catch(() => {})))));
