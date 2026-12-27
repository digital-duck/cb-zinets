import { isNarrow } from '../../lib/narrow.js'
// Variant parsing, content-URL resolution, and iframe plumbing for the
// Book Content page. Extracted from pages/BookContent.js (né BookPage.js).
import { parseVariant, variantHtmlDir, canonicalConceptRel } from '../../lib/paths.js'
import { contentExists, markKnown } from '../../lib/contentExists.js'

export function parseLevelLang(file) {
  const v = parseVariant(file)
  if (v) return { level: v.level, lang: v.language }
  // Legacy layout without a model segment
  const m = file.match(/output\/([^.]+)\.([^/]+)\//)
  return m ? { level: m[1], lang: m[2] } : { level: 'college', lang: 'en' }
}

export function parseModel(file) {
  return parseVariant(file)?.model ?? ''
}

export function conceptFilename(file) {
  return file.replace(/^.*\//, '')
}

export function conceptFromFile(file) {
  return decodeURIComponent(conceptFilename(file).replace(/^concept_/, '').replace(/\.html$/, ''))
}

export function buildUrl(domain, file, level, lang, model) {
  const fname = conceptFilename(file)
  const dir = model
    ? variantHtmlDir(level, lang, model)
    : `output/${level}.${lang}/html`  // legacy layout without a model segment
  return `${import.meta.env.BASE_URL}domains/${domain}/${dir}/${fname}`
}

export function markKnownUrls(domain, files) {
  markKnown(files.map(f => `${import.meta.env.BASE_URL}domains/${encodeURIComponent(domain)}/${f.file}`))
}

export function notFoundHtml(fname, model, lang, level) {
  const conceptName = decodeURIComponent(fname).replace(/^(?:concept|book)_/, '').replace(/_/g, ' ').replace(/\.html$/, '')
  const modelLabel = model || 'default'
  return `<!DOCTYPE html><html><body style="font-family:system-ui,sans-serif;padding:48px 40px;color:#374151;background:#fafafa;min-height:100vh">
    <h2 style="color:#1e3a5f;margin:0 0 16px;font-size:1.3rem">Content Not Available</h2>
    <p style="margin:0 0 12px;font-size:0.9rem;color:#6b7280">No page exists for this combination:</p>
    <div style="background:#fff;border:1px solid #e0e3e8;border-radius:8px;padding:16px 20px;margin-bottom:24px;display:inline-block">
      <div style="margin-bottom:6px"><span style="font-weight:600;color:#374151;min-width:80px;display:inline-block">Model:</span><span style="color:#2563eb">${modelLabel}</span></div>
      <div style="margin-bottom:6px"><span style="font-weight:600;color:#374151;min-width:80px;display:inline-block">Level:</span><span style="color:#2563eb">${level}</span></div>
      <div><span style="font-weight:600;color:#374151;min-width:80px;display:inline-block">Language:</span><span style="color:#2563eb">${lang}</span></div>
    </div>
    <p style="color:#6b7280;font-size:0.88rem;line-height:1.6">Please generate the concept book for <strong style="color:#1e3a5f">${conceptName}</strong> first — use the Generate bar above.</p>
  </body></html>`
}

// Priority order to try when the selected model has no content for a book/phrase file.
const _MODEL_FALLBACKS = ['sonnet', 'gemma4', 'gemma3', 'gemma4_27b']

// Resolve a viewable URL for a file: domain-local first, then the shared
// canonical under public/concepts/. Concept pages are keyed on (level, lang,
// model) and shared across domains via symlinks — but a page reached through
// another page's baked TOC may belong to a domain that never symlinked it
// here, and its content still exists canonically. With no domain at all
// (standalone --chars primitives, or any concept opened as a last resort
// without a domain context) domain-local resolution is skipped entirely and
// the canonical page is the only candidate.
export async function resolveContentUrl(domain, file, level, lang, model) {
  const fname = conceptFilename(file)
  if (domain) {
    // A phrase's book is `phrase_X.html` in some languages and `book_phrase_X.html`
    // in the rest, so look for both.
    const files = fname.startsWith('phrase_') ? [file, file.replace(/[^/]+$/, `book_${fname}`)] : [file]
    for (const f of files) {
      const url = buildUrl(domain, f, level, lang, model)
      if (await contentExists(url)) return url

      // For book/phrase files (no canonical fallback), try other models in priority order.
      if (!fname.startsWith('concept_')) {
        for (const m of _MODEL_FALLBACKS) {
          if (m === model) continue
          const fallbackUrl = buildUrl(domain, f, level, lang, m)
          if (await contentExists(fallbackUrl)) return fallbackUrl
        }
      }
    }
  }
  if (model && fname.startsWith('concept_')) {
    const concept = conceptFromFile(fname)
    const canonical = `${import.meta.env.BASE_URL}${canonicalConceptRel(level, lang, model, concept)}`
    if (await contentExists(canonical)) return canonical
  }
  return null
}

export function hideTocInFrame(frame) {
  try {
    const doc = frame.contentDocument
    if (!doc) return
    const style = doc.createElement('style')
    // One reading column for every book (same as the other cb-* sites): pages
    // made from the book template have a sidebar, 64px side padding and a 2rem
    // title that repeats as a heading.
    style.textContent = `
      nav.toc{display:none!important}
      .page{display:block!important;max-width:780px!important;margin:0 auto!important;padding:40px 32px!important;width:auto!important}
      .page main,article,.content,main{padding:0!important;max-width:none!important}
      h1.book-title{font-size:1.45rem!important;margin:0 0 12px!important}
      .subtitle{margin-bottom:24px!important}
      .cb-narrow .page{padding:20px 16px!important}
      .cb-narrow body{overflow-wrap:break-word}
      .cb-narrow table,.cb-narrow pre{display:block;max-width:100%;overflow-x:auto}
      .cb-narrow mjx-container{max-width:100%;overflow-x:auto;overflow-y:hidden}
    `
    doc.head.appendChild(style)
    doc.documentElement.classList.toggle('cb-narrow', isNarrow())
    // The title repeats as later headings: hide the repeats.
    const key = el => (el?.textContent || '').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase()
    const heads = [...doc.querySelectorAll('h1.book-title, h2')]
    const title = heads.find(h => h.matches('h1.book-title'))
    if (title) heads.forEach(h => { if (h !== title && key(h) && key(h) === key(title)) h.style.display = 'none' })
  } catch (_) {}
}
