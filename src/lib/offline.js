// "Download for offline": saves the chapter graphs and the pages of ONE
// content language into the cache src/sw.js reads from. cb-zinets has far more
// pages than a phone should hold (150 phrases x 8 languages x 3 models), so the
// reader saves one language at a time.
//
// Concept pages are shared between phrases: the app asks for the copy under
// domains/<phrase>/ first and falls back to concepts/, so only the shared copy
// is saved here (and the fallback finds it offline).
import { canonicalConceptRel, parseVariant } from './paths.js'

const BASE = import.meta.env.BASE_URL
const CACHE = `cb-content:${BASE}` // same name in src/sw.js
const KEY = lang => `cb-offline:${BASE}:${lang}` // {run, done}: run = unfinished run's id, done = ISO date
const PARALLEL = 6

const _listeners = new Set()
export const progress = { running: false, finished: 0, total: 0, failed: false, lang: '' }

export const offlineSupported = () => 'serviceWorker' in navigator && 'caches' in window

export function registerServiceWorker() {
  if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    navigator.serviceWorker.register(`${BASE}sw.js`).catch(err => console.warn('Service worker:', err))
  }
}

export function offlineState(lang) {
  try { return JSON.parse(localStorage.getItem(KEY(lang))) || {} } catch (_) { return {} }
}
function _save(lang, state) {
  try { localStorage.setItem(KEY(lang), JSON.stringify(state)) } catch (_) { /* private mode */ }
}

export function onProgress(fn) {
  _listeners.add(fn)
  return () => _listeners.delete(fn)
}
const _emit = () => _listeners.forEach(fn => fn())

// Every page of `lang` in the catalog, once each. The `default` model folder is
// an alias of another model, so it is skipped.
export function pagesFor(catalog, lang) {
  const urls = new Set()
  // Encode each part of the path: a name may hold `?`, `#` or a space.
  const enc = rel => rel.split('/').map(encodeURIComponent).join('/')
  const add = rel => urls.add(new URL(`${BASE}${enc(rel)}`, location.href).href)
  for (const d of catalog) {
    if (d.has_navigator) add(`domains/${d.id}/output/graph.html`)
    for (const e of [...(d.generated_concepts || []), ...(d.books || [])]) {
      const v = e.file && parseVariant(e.file)
      if (!v || v.language !== lang || v.model === 'default') continue
      const name = e.file.split('/').pop()
      if (name.startsWith('concept_')) {
        add(canonicalConceptRel(v.level, v.language, v.model, decodeURIComponent(name.replace(/^concept_/, '').replace(/\.html$/, ''))))
      } else {
        add(`domains/${d.id}/${e.file}`)
      }
    }
  }
  return urls
}

// The header tells the service worker to stay out of the way: its fallback to
// a saved copy would make a failed download look like a success.
async function _fetch(url) {
  const res = await fetch(url, { cache: 'no-cache', headers: { 'x-cb-download': '1' } })
  // A page the catalog lists but the site does not publish is skipped, not a failure.
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  return res
}

async function _store(cache, url, res, run) {
  await cache.put(url, new Response(await res.blob(), {
    headers: { 'content-type': res.headers.get('content-type') || 'text/html', 'x-cb-run': run },
  }))
}

export async function downloadLanguage(lang) {
  if (progress.running) return
  const before = offlineState(lang)
  // Resuming an unfinished run keeps its id, so files it already saved are skipped.
  const run = before.run || String(Date.now())
  _save(lang, { ...before, run })
  Object.assign(progress, { running: true, finished: 0, total: 0, failed: false, lang })
  _emit()
  try {
    navigator.storage?.persist?.().catch(() => {})
    const cache = await caches.open(CACHE)
    const catalogUrl = new URL(`${BASE}domains/catalog.json`, location.href).href
    const catalogRes = await _fetch(catalogUrl)
    const catalog = await catalogRes.clone().json()

    const urls = pagesFor(catalog, lang)
    progress.total = urls.size
    const queue = [...urls]
    const worker = async () => {
      while (queue.length && !progress.failed) {
        const url = queue.shift()
        try {
          const saved = await cache.match(url)
          if (saved?.headers.get('x-cb-run') !== run) {
            const res = await _fetch(url)
            if (res) await _store(cache, url, res, run)
          }
          progress.finished++
        } catch (_) { progress.failed = true }
        _emit()
      }
    }
    await Promise.all(Array.from({ length: PARALLEL }, worker))
    if (!progress.failed) {
      await _store(cache, catalogUrl, catalogRes, run)
      _save(lang, { done: new Date().toISOString() })
    }
  } catch (_) {
    progress.failed = true
  }
  progress.running = false
  _emit()
}
