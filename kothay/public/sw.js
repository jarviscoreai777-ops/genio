// Keeps one page on the phone: the one that says there is no internet. Everything else always comes from the site, so nobody sees an old version
const OFF = "/offline", BOX = "offline-1";
addEventListener("install", (e) => { skipWaiting(); e.waitUntil(caches.open(BOX).then((c) => c.add(new Request(OFF, { cache: "reload" })))); });
addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== BOX) await caches.delete(k);
  await registration.navigationPreload?.enable();
  await clients.claim();
})()));
addEventListener("fetch", (e) => {
  if (e.request.mode !== "navigate" || e.request.method !== "GET") return;
  e.respondWith((async () => {
    try { return (await e.preloadResponse) || (await fetch(e.request)); } catch { return (await caches.match(OFF)) || Response.error(); }
  })());
});
