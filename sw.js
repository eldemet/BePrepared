/* BePrepared service worker: precache everything, serve cache-first, works fully offline. */
const CACHE = "beprepared-v2.0.0";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/app.css",
  "./js/content.js",
  "./js/app.js",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/shortcuts/now-96.png",
  "./icons/shortcuts/list-96.png",
  "./fonts/fira-sans-latin-400-normal.woff2",
  "./fonts/fira-sans-greek-400-normal.woff2",
  "./fonts/fira-sans-latin-600-normal.woff2",
  "./fonts/fira-sans-greek-600-normal.woff2",
  "./fonts/fira-sans-condensed-latin-700-normal.woff2",
  "./fonts/fira-sans-condensed-greek-700-normal.woff2",
  "./fonts/fira-sans-condensed-latin-800-normal.woff2",
  "./fonts/fira-sans-condensed-greek-800-normal.woff2"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("beprepared-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // external links go straight to the network

  // App navigations: always answer with the cached shell (routing is hash-based).
  if (req.mode === "navigate") {
    event.respondWith(
      caches.match("./index.html").then((cached) => cached || fetch(req))
    );
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
