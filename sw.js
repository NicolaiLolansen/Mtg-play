// Offline shell for the installed app. Same-origin files (hashed, so immutable) are cached as they
// are used; the page itself is network-first so a new deploy shows up on the next visit. Card
// pictures are kept in their own small cache.
const SHELL = "table-shell-v1";
const PICTURES = "table-pictures-v1";
const MAX_PICTURES = 400;

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== SHELL && k !== PICTURES).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

async function trim(cache) {
  const keys = await cache.keys();
  for (const k of keys.slice(0, Math.max(0, keys.length - MAX_PICTURES))) await cache.delete(k);
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    const page = req.mode === "navigate";
    event.respondWith(
      (async () => {
        const cache = await caches.open(SHELL);
        if (page) {
          try {
            const fresh = await fetch(req);
            cache.put(req, fresh.clone());
            return fresh;
          } catch {
            return (await cache.match(req)) || (await cache.match("./")) || Response.error();
          }
        }
        const hit = await cache.match(req);
        if (hit) return hit;
        const fresh = await fetch(req);
        if (fresh.ok) cache.put(req, fresh.clone());
        return fresh;
      })(),
    );
  } else if (url.hostname.endsWith("scryfall.io")) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(PICTURES);
        const hit = await cache.match(req);
        // A picture saved for an <img> can't be read by the effects layer: fetch that one again.
        if (hit && !(req.mode === "cors" && hit.type === "opaque")) return hit;
        const fresh = await fetch(req);
        if (fresh.ok || fresh.type === "opaque") {
          cache.put(req, fresh.clone()).then(() => trim(cache));
        }
        return fresh;
      })(),
    );
  }
});
