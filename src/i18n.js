const translations = {
  en: {
    'app.title': 'Zinets',
    'app.tagline': 'Learn Chinese characters the LEGO way',
    'nav.about': 'About',
    'nav.settings': 'Settings',
    'home.subtitle': 'Explore the Chinese character graph',
    'home.filter.all': 'All',
    'home.filter.level': 'Level',
    'card.nodes': 'nodes',
    'card.edges': 'edges',
    'card.explore': 'Explore Concept-Graph',
    'card.read': 'Read book',
    'domain.back': '← Back',
    'domain.openFullscreen': 'Open fullscreen',
    'about.title': 'About Zinets',
    'view.graph': 'Graph',
    'view.read': 'Read',
    'offline.download': 'Download for offline ({lang})',
    'offline.downloading': 'Downloading…',
    'offline.update': 'Update offline copy ({lang})',
    'offline.retry': 'Retry download ({lang})',
    'offline.incomplete': 'Incomplete. Tap retry to continue.',
    'offline.done': 'Saved {date}',
    'offline.hint': 'Saves the graphs and pages in this language for reading without a network. Other languages are saved separately.',
    'panel.no_page': 'There is no page for this yet.',
    'loading': 'Loading…',
  },
}

let _locale = localStorage.getItem('cb-lang') || 'en'

export function t(key, vars) {
  const text = (translations[_locale] || translations.en)[key] ?? translations.en[key] ?? key
  return vars ? text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text
}

export function setLocale(lang) {
  _locale = lang
  localStorage.setItem('cb-lang', lang)
}

export function getLocale() {
  return _locale
}
