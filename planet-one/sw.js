const version="1798037945548", files=["manifest.webmanifest","planet-192.png","planet-512.png","assets/cover-AK3i4esi.webp","assets/facilities-CbvbSPqI.webp","assets/index-BJlK94Wu.css","assets/index-DDhEWP7K.js","assets/map-B22pmlv8.js","assets/three-core-BGsCbWmv.js"]
const root = self.registration.scope
const prefix = 'planet-one:' + root
const name = prefix + version
const url = (path) => new URL(path, root).href
const assets = new Set(files.map(url))
self.addEventListener('install', (event) =>
  event.waitUntil(
    (async () => {
      const cache = await caches.open(name)
      const page = await fetch(url('index.html?v=' + version), { cache: 'no-store' })
      if (!page.ok || !(await page.clone().text()).includes('name="planet-build" content="' + version + '"'))
        throw Error('Incomplete release')
      await cache.addAll([...assets])
      await cache.put(url('index.html'), page)
      await self.skipWaiting()
    })(),
  ),
)
self.addEventListener('activate', (event) =>
  event.waitUntil(
    (async () => {
      for (const k of await caches.keys()) if (k.startsWith(prefix) && k !== name) await caches.delete(k)
      await self.clients.claim()
    })(),
  ),
)
self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return
  const current = new URL(request.url)
  // Version probes must always reach the network.
  if (current.searchParams.has('check')) return
  current.search = ''
  if (request.mode === 'navigate' && (current.href === root || current.href === url('index.html'))) {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request, { cache: 'no-store' })
          if (response.ok) return response
        } catch {}
        return (await caches.open(name)).match(url('index.html'))
      })(),
    )
  } else if (assets.has(request.url)) {
    event.respondWith((async () => (await (await caches.open(name)).match(request)) ?? fetch(request))())
  }
})
