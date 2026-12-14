const CACHE = "dataleveling-v6";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png",
  "data/p1.js", "data/d1.js", "data/d2.js", "data/d3.js", "data/d4.js", "data/d5.js", "data/d6.js", "data/d7.js",
  "data/py1.js", "data/py2.js", "data/py3.js", "data/py4.js", "data/py5.js", "data/py6.js", "data/py7.js", "data/py8.js", "data/py9.js", "data/py10.js",
  "data/pb1.js", "data/pb2.js", "data/pb3.js", "data/pb4.js", "data/pb5.js", "data/pb6.js", "data/pb7.js", "data/pb8.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// File dell'app: prima la rete (così ricevi subito gli aggiornamenti), poi la cache se sei offline.
// Font di Google: prima la cache, poi la rete.
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    e.respondWith(
      fetch(req, { cache: "no-cache" }).then(r => {
        if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return r;
      }).catch(() => caches.match(req).then(hit => hit || caches.match("index.html")))
    );
    return;
  }
  if (url.host.endsWith("googleapis.com") || url.host.endsWith("gstatic.com")) {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(r => {
        const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return r;
      }))
    );
  }
});
