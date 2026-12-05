importScripts("/uv/uv.bundle.js");
importScripts("/uv/uv.config.js");
importScripts(__uv$config.sw);
const uv = new UVServiceWorker();
self.addEventListener("fetch", (e) => e.respondWith(uv.fetch(e)));
