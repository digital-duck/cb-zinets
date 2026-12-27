const _cache = new Map()

export function clearCache() {
  _cache.clear()
}

export function markKnown(urls) {
  for (const url of urls) _cache.set(url, true)
}

export async function contentExists(url) {
  if (_cache.has(url)) return _cache.get(url)
  try {
    // HEAD is unreliable in Vite dev mode: the SPA history-fallback returns 200
    // for every unmatched path. Use a partial GET and check for the SPA shell
    // marker (id="app") which real concept pages never contain.
    const res = await fetch(url, { headers: { Range: 'bytes=0-511' } })
    if (!res.ok && res.status !== 206) { _cache.set(url, false); return false }
    const text = await res.text()
    const exists = !text.includes('id="app"')
    _cache.set(url, exists)
    return exists
  } catch {
    _cache.set(url, false)
    return false
  }
}
