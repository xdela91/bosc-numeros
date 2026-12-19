/* Desa el joc a l'iPad perquè funcioni sense connexió. publica.sh canvia la versió a cada publicació. */
var VERSIO = 'numeros-20261219211839';
var FITXERS = ['./', 'index.html', 'estil.css', 'lletra.css', 'contingut.js', 'progres.js', 'dibuixos.js', 'numeros.js', 'motor.js', 'manifest.json', 'icona-180.png', 'icona-512.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(VERSIO).then(function (c) { return c.addAll(FITXERS); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x !== VERSIO && x.indexOf('numeros-') === 0; }).map(function (x) { return caches.delete(x); })); }).then(function () { return self.clients.claim(); })); });
// Primer la xarxa (per tenir sempre l'última versió); sense connexió, la còpia desada
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  // La pàgina, sempre preguntant al servidor si n'hi ha una de nova (sense fer cas de la memòria cau del navegador)
  var pagina = e.request.mode === 'navigate' && /(\/|\.html)$/.test(new URL(e.request.url).pathname);
  var xarxa = pagina ? fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(e.request);
  e.respondWith(xarxa.then(function (r) { var c = r.clone(); if (r.ok) caches.open(VERSIO).then(function (k) { k.put(e.request, c); }); return r; })
    .catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match('index.html'); }); }));
});
