// Offline shell for the installed app. Built files (hashed) and pictures (named by card) never
// change, so they are answered from the cache; src/offline.ts fetches and clears the built ones.
// The page and its data (prices, combos) are network-first, so a new deploy shows up on the next
// visit. Scryfall's pictures are kept in their own small cache.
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
    const fixed = /\/(assets|pictures|icons)\//.test(url.pathname);
    event.respondWith(
      (async () => {
        const cache = await caches.open(SHELL);
        if (!fixed) {
          try {
            const fresh = await fetch(req);
            if (fresh.ok) cache.put(req, fresh.clone());
            return fresh;
          } catch {
            return (
              (await cache.match(req)) || (page && (await cache.match("./"))) || Response.error()
            );
          }
        }
        // The same bytes whoever asks, so what the server says it varies by doesn't matter.
        const hit = await cache.match(req, { ignoreVary: true });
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
