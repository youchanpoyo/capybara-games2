const version=1798071760708,files=["LICENSES.txt","app.webmanifest","icon.png","icon.svg","index.html","assets/arrival-BY5jrXin.webp","assets/index-D5xDomda.css","assets/index-DmgeV4gs.js"];
const scope = self.registration.scope,
  prefix = 'po2:' + scope + ':',
  key = prefix + version
self.oninstall = (e) =>
  e.waitUntil(
    caches
      .open(key)
      .then((c) => c.addAll(files.map((f) => new Request(new URL(f, scope), { cache: 'reload' })))),
  )
self.onmessage = (e) => {
  if (e.data === 'activate') self.skipWaiting()
}
self.onactivate = (e) =>
  e.waitUntil(
    (async () => {
      for (let k of await caches.keys()) if (k !== key && k.startsWith(prefix)) await caches.delete(k)
      await self.clients.claim()
    })(),
  )
self.onfetch = (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(scope)) return
  let path = new URL(e.request.url).pathname.slice(new URL(scope).pathname.length) || 'index.html'
  if (files.includes(path))
    e.respondWith(
      caches
        .open(key)
        .then((c) => c.match(new URL(path, scope).href))
        .then((r) => r || fetch(e.request)),
    )
}
