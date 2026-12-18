import manifest from '../shared/docs-manifest.json'

type Locale = 'zh' | 'en'

export function docsSidebar(locale: Locale, linkPrefix = '') {
  return manifest.sidebar.map((section) => ({
    text: section.title[locale],
    items: section.pages.map((page) => ({
      text: page.title[locale],
      link: `${linkPrefix}/${page.route}`,
    })),
  }))
}
