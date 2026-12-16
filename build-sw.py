"""Regenera sw.js con la lista de archivos y una versión nueva.

Ejecutar después de cambiar cualquier archivo de la ficha:
    python3 build-sw.py
Así los teléfonos descargan la versión nueva la próxima vez que tengan internet.
"""
import hashlib
import os

os.chdir(os.path.dirname(os.path.abspath(__file__)))

files = ['index.html', 'app.webmanifest', 'bichon-192.png', 'bichon-512.png',
         'bichon-180.png', 'fonts/fonts.css']
files += ['fonts/' + f for f in sorted(os.listdir('fonts')) if f.endswith('.woff2')]
files += ['img/' + f for f in sorted(os.listdir('img')) if f.endswith('.jpg')]

h = hashlib.sha1()
for f in files:
    h.update(f.encode())
    h.update(open(f, 'rb').read())
version = 'cortes-' + h.hexdigest()[:10]

sw = """// Guarda la ficha completa en el teléfono para que funcione sin internet.
// Archivo generado por build-sw.py: no editar a mano.
// cache:'reload' evita guardar copias viejas que el navegador tenga de hace unos minutos.
const VERSION = '%s';
const FILES = %r;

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
""" % (version, files)

open('sw.js', 'w').write(sw)
print(version, len(files), 'archivos')
