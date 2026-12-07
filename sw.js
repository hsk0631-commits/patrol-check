const CACHE = "patrol-v1.2.4";
const SHELL = ["./", "./index.html", "./manifest.json", "./css/app.css", "./js/app.js", "./vendor/exceljs.min.js"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || !req.url.startsWith(self.location.origin)) return;
  const url = new URL(req.url);
  const appFile = /\.(?:js|css|html|json|svg)$/.test(url.pathname) || url.pathname.endsWith("/") || /\/sw\.js$/.test(url.pathname);
  const netReq = appFile ? new Request(req, { cache: "no-store" }) : req;
  e.respondWith(
    fetch(netReq).then((res) => {
      if (res && res.ok && (res.type === "basic" || res.type === "cors")) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match("./index.html")))
  );
});
