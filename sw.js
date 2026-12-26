// Guarda la ficha completa en el teléfono para que funcione sin internet.
// Archivo generado por build-sw.py: no editar a mano.
// cache:'reload' evita guardar copias viejas que el navegador tenga de hace unos minutos.
const VERSION = 'cortes-7c940d2790';
const FILES = ['index.html', 'app.webmanifest', 'bichon-192.png', 'bichon-512.png', 'bichon-180.png', 'fonts/fonts.css', 'fonts/fredoka-latin-ext.woff2', 'fonts/fredoka-latin.woff2', 'fonts/inter-latin-ext.woff2', 'fonts/inter-latin.woff2', 'img/m-antes.jpg', 'img/m-cara.jpg', 'img/m-cepillado.jpg', 'img/m-cola.jpg', 'img/m-cuello.jpg', 'img/m-delanteras.jpg', 'img/m-higiene.jpg', 'img/m-lomo.jpg', 'img/m-nuca.jpg', 'img/m-oidos.jpg', 'img/m-ojos.jpg', 'img/m-orejas.jpg', 'img/m-pies.jpg', 'img/m-secado.jpg', 'img/m-traseras.jpg', 'img/m-unas.jpg', 'img/m-vientre.jpg', 'img/ma-alisar.jpg', 'img/ma-campana.jpg', 'img/ma-cuerpo.jpg', 'img/ma-delantera.jpg', 'img/ma-entrecejo.jpg', 'img/ma-final.jpg', 'img/ma-fundir.jpg', 'img/ma-hocico.jpg', 'img/ma-mejillas.jpg', 'img/ma-mono.jpg', 'img/ma-orejas.jpg', 'img/ma-pies.jpg', 'img/ma-secado.jpg', 'img/ma-trasera.jpg', 'img/maltes-final.jpg', 'img/s-antes.jpg', 'img/s-barba.jpg', 'img/s-cabeza.jpg', 'img/s-cejas.jpg', 'img/s-cepillado.jpg', 'img/s-cola.jpg', 'img/s-cuello.jpg', 'img/s-faldon.jpg', 'img/s-higiene-2.jpg', 'img/s-lomo.jpg', 'img/s-muslos.jpg', 'img/s-oidos.jpg', 'img/s-orejas.jpg', 'img/s-patas.jpg', 'img/s-pies.jpg', 'img/s-secado.jpg', 'img/s-unas.jpg', 'img/schnauzer-final.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(['./', ...FILES].map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(caches.match('index.html').then(c => c || fetch(r)));
    return;
  }
  e.respondWith(caches.match(r, {ignoreSearch: true}).then(c => c || fetch(r)));
});
