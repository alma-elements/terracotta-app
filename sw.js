/* Terracotta service worker — safe offline support.
 * - Pages: network-first, cached copy when offline, /offline/ fallback.
 * - Build assets (/_next/static, fonts, icons): cache-first (immutable).
 * - Original photos (static.wixstatic.com): stale-while-revalidate, capped.
 * - NEVER cached: Wix APIs (live availability, accounts, bookings), any
 *   request with Authorization, non-GET requests.
 */
const VERSION = "tc-v1";
const SHELL = `${VERSION}-shell`, PAGES = `${VERSION}-pages`, IMG = `${VERSION}-img`;
const SCOPE = new URL(self.registration.scope).pathname; // "/" or "/sub/"
const P = (p) => SCOPE + p;
const PRECACHE = ["", "offline/", "workshops/", "calendar/", "open-studio/", "manifest.webmanifest", "brand/logo.png", "icons/icon-192.png"].map(P);
const MAX_IMAGES = 120;

self.addEventListener("install", (e) => { e.waitUntil(caches.open(SHELL).then((c) => c.addAll(PRECACHE)).catch(() => {})); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("message", (e) => { if (e.data === "SKIP_WAITING") self.skipWaiting(); });

async function trim(name, max) {
  const c = await caches.open(name); const keys = await c.keys();
  for (let i = 0; i < keys.length - max; i++) await c.delete(keys[i]);
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || req.headers.has("authorization")) return;
  const url = new URL(req.url);
  if (/wixapis\.com|wix\.com\/_api|users\.wix\.com/.test(url.href)) return; // live data: network only

  if (url.hostname === "static.wixstatic.com") {
    e.respondWith(caches.open(IMG).then(async (c) => {
      const hit = await c.match(req);
      const net = fetch(req).then((r) => { if (r.ok || r.type === "opaque") { c.put(req, r.clone()); trim(IMG, MAX_IMAGES); } return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin !== location.origin) return;

  if (url.pathname.startsWith(P("_next/static/")) || url.pathname.startsWith(P("icons/")) || url.pathname.startsWith(P("brand/")) || /\.(woff2?|png|svg)$/.test(url.pathname)) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => { const cp = r.clone(); caches.open(SHELL).then((c) => c.put(req, cp)); return r; })));
    return;
  }
  if (req.mode === "navigate" || req.headers.get("accept")?.includes("text/html")) {
    e.respondWith(fetch(req).then((r) => { const cp = r.clone(); caches.open(PAGES).then((c) => c.put(req, cp)); return r; })
      .catch(async () => (await caches.match(req)) || (await caches.match(P("offline/"))) || Response.error()));
  }
});
