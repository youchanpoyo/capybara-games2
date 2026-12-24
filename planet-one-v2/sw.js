const version=1798133256324,hashes={"LICENSES.txt":"3a9c80b466f364e237647a1e33aaed041d15443aaadcd097df8e4c2d2e7c6cd0","app.webmanifest":"14886073379f08d2e53aab2934649e20548fb78f8de0b477638909a6ad2b881d","apple-touch-icon.png":"c2984fd556b2d4cbf878cf87007dceb5d108a39f6bbed0ba82bf35dd6b11d76f","assets/arrival-BY5jrXin.webp":"caad3168aab6e5478cef809ff5d71a7250431e4fe4eebb8d02b73651cbc0865a","assets/first-light-BD5G7mtz.mp3":"3ee71af2900b4d958da95eeb86a9d19ecaa61c2241f6ece43f23bac35953eab8","assets/index-BBXMzrEm.js":"42920e6e379cc5ab386272ae5552bb5f71583374f29c96287e2cff6bbed4025a","assets/index-BxpM5qmT.css":"16749817468d00ff79a46f94624e206807573e9aba0272b10aa063ee119d5a34","icon.png":"6a4fb240d5f349315f5ef623631f5973a3bfbb0bfe0e91dd38f7d917fad19cd6","icon.svg":"a23ed594747b517089002843458423a7a4f3199121e596362d1f25da4b33563b","index.html":"8561e96dc574a212be64f61855afa25950a7c9c8fe143aad657d6a44ea9bacac","planet-192.png":"4a74b1191d63a0e332013a3d91e0be3db7c65ab8e27252285cc6fd5bb05792a5","planet-512.png":"65c64126b781474bce6416ec3791ec21c280386bd9231c72ead4002d248f2246"};
const scope = self.registration.scope,
  prefix = 'po2:' + scope + ':',
  key = prefix + version

// Stage a complete release in its own cache. A partial Pages rollout or
// interrupted download must never replace the currently playable version.
async function installRelease() {
  const release = await caches.open(key)
  try {
    const verified = await Promise.all(
      Object.entries(hashes).map(async ([file, expected]) => {
        const url = new URL(file, scope)
        const request = new URL(url)
        request.searchParams.set('build', String(version))
        const response = await fetch(request, { cache: 'no-store' })
        if (!response.ok) throw Error(file)
        const digest = await crypto.subtle.digest('SHA-256', await response.clone().arrayBuffer())
        const actual = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
        if (actual !== expected) throw Error('Incomplete release: ' + file)
        return [url.href, response]
      }),
    )
    await Promise.all(verified.map(([url, response]) => release.put(url, response)))
  } catch (error) {
    await caches.delete(key)
    throw error
  }
}
self.oninstall = (e) => e.waitUntil(installRelease())
self.onmessage = (e) => {
  if (e.data === 'activate') e.waitUntil(self.skipWaiting())
  if (e.data === 'build') e.source?.postMessage({ poBuild: version })
}
self.onactivate = (e) =>
  e.waitUntil(
    (async () => {
      await self.clients.claim()
      for (const k of await caches.keys()) {
        if (k.startsWith(prefix) && Number(k.slice(prefix.length)) < version) await caches.delete(k)
      }
    })(),
  )
// Mobile Safari requests byte ranges even when the track is cached in full.
async function mediaRange(response, range) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(range)
  if (!match || (!match[1] && !match[2])) return response
  const body = await response.blob()
  const total = body.size
  const from = match[1] ? Number(match[1]) : Math.max(0, total - Number(match[2]))
  const to = match[1] && match[2] ? Math.min(total - 1, Number(match[2])) : total - 1
  if (from > to || from >= total)
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } })
  return new Response(body.slice(from, to + 1), {
    status: 206,
    headers: {
      'Accept-Ranges': 'bytes',
      'Content-Type': 'audio/mpeg',
      'Content-Length': String(to - from + 1),
      'Content-Range': 'bytes ' + from + '-' + to + '/' + total,
    },
  })
}
self.onfetch = (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(scope)) return
  const path = new URL(e.request.url).pathname.slice(new URL(scope).pathname.length) || 'index.html'
  if (Object.hasOwn(hashes, path))
    e.respondWith(
      caches
        .open(key)
        .then((c) => c.match(new URL(path, scope).href))
        .then((r) => {
          if (!r) return fetch(e.request, { cache: 'reload' })
          const range = e.request.headers.get('Range')
          return range && path.endsWith('.mp3') ? mediaRange(r, range) : r
        }),
    )
}
