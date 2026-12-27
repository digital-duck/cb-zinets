// Phone-only strip on the home page: save one content language for offline reading.
import { getLocale, t } from '../i18n.js'
import { LANGUAGES } from './LanguagePicker.js'
import { downloadLanguage, offlineState, offlineSupported, onProgress, progress } from '../lib/offline.js'

export function HomeTools() {
  const el = document.createElement('div')
  el.className = 'cb-home-tools cb-narrow-only'

  const download = document.createElement('button')
  download.type = 'button'
  download.className = 'cb-btn cb-home-tools__download'
  download.addEventListener('click', () => downloadLanguage(getLocale()))

  const status = document.createElement('span')
  status.className = 'cb-home-tools__status'
  status.setAttribute('role', 'status')

  const hint = document.createElement('p')
  hint.className = 'cb-home-tools__hint'
  hint.textContent = t('offline.hint')

  // The service worker, and so offline reading, exists only in a built site.
  if (import.meta.env.PROD && offlineSupported()) el.append(download, status, hint)

  function render() {
    const lang = getLocale()
    const label = LANGUAGES.find(l => l.code === lang)?.label.replace(/\s*\*$/, '') || lang
    const { run, done } = offlineState(lang)
    const { running, finished, total } = progress
    download.disabled = running
    download.textContent = t(running ? 'offline.downloading' : run ? 'offline.retry' : done ? 'offline.update' : 'offline.download', { lang: label })
    status.textContent = running ? `${finished} / ${total || '…'}`
      : run ? t('offline.incomplete')
      : done ? t('offline.done', { date: new Date(done).toLocaleString(lang, { dateStyle: 'medium', timeStyle: 'short' }) })
      : ''
  }
  render()
  window.addEventListener('storage', render)
  // The language picker changes the language this button saves.
  document.addEventListener('change', e => { if (el.isConnected && e.target.classList?.contains('cb-lang-picker')) render() })
  const stop = onProgress(() => (el.isConnected ? render() : stop()))
  return el
}
