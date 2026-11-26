// Service worker: funciona sin conexión y revisa noticias en segundo plano.
importScripts("fuentes.js");
const CACHE = "noticias-v1";
const ARCHIVOS = ["./", "index.html", "fuentes.js", "manifest.json", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS))); self.skipWaiting(); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});

self.addEventListener("periodicsync", e => { if (e.tag === "revisar-noticias") e.waitUntil(revisar()); });

async function revisar() {
  const c = await caches.open(CACHE);
  const prev = await c.match("__vistos").then(r => r ? r.json() : {}).catch(() => ({}));
  const ahora = {}; const nuevos = [];
  for (const f of self.FUENTES) {
    try {
      const j = await (await fetch("https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(f.feed))).json();
      const top = j.items && j.items[0]; if (!top) continue;
      ahora[f.id] = top.link;
      if (prev[f.id] && prev[f.id] !== top.link) nuevos.push({ f, top });
    } catch {}
  }
  await c.put("__vistos", new Response(JSON.stringify({ ...prev, ...ahora })));
  for (const { f, top } of nuevos.slice(0, 3)) {
    await self.registration.showNotification("📰 " + f.nombre, { body: top.title, icon: "icon-192.png", badge: "icon-192.png", data: { url: top.link }, tag: f.id });
  }
}

self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(clients.openWindow(e.notification.data?.url || "./"));
});
