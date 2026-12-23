/* =========================================================
   Genio — sw.js (service worker = offline helper)
   Works only when the site is on the internet (http/https),
   e.g. Netlify or Cloudflare Pages. Not on double-click.
   After you change any file, raise VERSION (v1 -> v2) so
   visitors get the new files.
   ========================================================= */
const VERSION = "genio-v33";
const FONT_CACHE = "genio-fonts-v1";
// keep "./" and not "./index.html": Cloudflare redirects index.html, and a browser refuses a saved redirect
const SHELL = [
  "./",
  "./style.css",
  "./script.js",
  "./quotes.js",
  "./originals.js",
  "./photos.js",
  "./people.js",
  "./voices.js",
  "./social.js",
  "./logo.svg",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(VERSION).then(function (cache) {
      // "reload" skips the browser's own store, so an old copy can never be saved as the new version
      return cache.addAll(SHELL.map(function (u) { return new Request(u, { cache: "reload" }); }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== VERSION && k !== FONT_CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

// show the saved copy at once, and quietly fetch a fresh one for next time
function staleWhileRevalidate(request, cacheName) {
  return caches.open(cacheName).then(function (cache) {
    return cache.match(request).then(function (cached) {
      const network = fetch(request).then(function (res) {
        if (res && (res.ok || res.type === "opaque")) cache.put(request, res.clone());
        return res;
      }).catch(function () { return cached; });
      return cached || network;
    });
  });
}

// page, scripts and styles: always the newest from the internet; the saved copy only when offline or very slow
function networkFirst(request, cacheKey) {
  return caches.open(VERSION).then(function (cache) {
    const network = fetch(request.mode === "navigate" ? request : new Request(request, { cache: "no-cache" })).then(function (res) {
      if (res && res.ok) cache.put(cacheKey || request, res.clone());
      return res;
    });
    const slow = new Promise(function (resolve) { setTimeout(resolve, 6000); }).then(function () { return cache.match(cacheKey || request); });
    return Promise.race([network, slow.then(function (saved) { return saved || network; })])
      .catch(function () { return cache.match(cacheKey || request).then(function (saved) { return saved || Response.error(); }); });
  });
}

self.addEventListener("fetch", function (event) {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(staleWhileRevalidate(req, FONT_CACHE));
    return;
  }
  if (url.origin !== self.location.origin) return;

  // Cloudflare opens auth.html as /auth and index.html as ./ so both spellings are handled here
  // the sign-in page only works online, and must never be saved in place of the main page
  if (/\/auth(\.html)?$/.test(url.pathname)) return;

  if (req.mode === "navigate") {
    event.respondWith(networkFirst(req, "./"));
    return;
  }
  if (/\.(js|css|webmanifest)$/.test(url.pathname)) {
    event.respondWith(networkFirst(req));
    return;
  }
  // pictures and icons: saved copy first
  event.respondWith(staleWhileRevalidate(req, VERSION));
});
