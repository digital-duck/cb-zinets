export function variantHtmlDir(level, lang, model) {
  return `output/${level}.${lang}/${model}/html`
}

// Parse { level, language, model } from a variant path segment.
// Path structure: output/{level}.{lang}/{model}/html/{filename}
export function parseVariant(file) {
  const parts = file.split('/')
  if (parts.length < 4) return null
  const m = parts[1]?.match(/^([^.]+)\.(.+)$/)
  if (!m) return null
  return { level: m[1], language: m[2], model: parts[2] }
}

// Relative URL for a shared canonical concept page under public/concepts/.
export function canonicalConceptRel(level, lang, model, concept) {
  return `concepts/${level}.${lang}/${model}/concept_${concept}.html`
}

// Relative URL for a book HTML file within a domain's output directory.
// phrase_X targets skip the redundant "book_" prefix (matches Python cb_paths.book_rel).
export function bookRel(level, lang, model, target) {
  const fname = target.startsWith('phrase_') ? target : `book_${target}`
  return `output/${level}.${lang}/${model}/html/${fname}.html`
}

// Rewrite a file path to a different (level, lang, model) variant.
// Path structure: output/{level}.{lang}/{model}/html/{filename}
export function relocalize(file, level, lang, model) {
  const parts = file.split('/')
  if (parts.length < 5) return file
  parts[1] = `${level}.${lang}`
  if (model) parts[2] = model
  return parts.join('/')
}
