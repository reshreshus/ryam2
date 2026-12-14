import type { ArticlesCollectionItem, ProjectsCollectionItem } from '@nuxt/content'

export type ArticleCategory =
  | 'dev-log'
  | 'tutorial'
  | 'discovery'
  | 'philosophy'
  | 'reflection'
  | 'creative'

export function formatChronicleDate(date: string, locale = 'en') {
  return new Intl.DateTimeFormat(locale === 'ru' ? 'ru-RU' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(`${date}T00:00:00`))
}

/** Match frontmatter slugs to Content items by file basename (or full stem). */
export function resolveBySlugs<T extends { stem?: string }>(
  items: T[] | null | undefined,
  slugs: string[],
) {
  if (!items?.length || !slugs.length) return [] as T[]
  const wanted = new Set(slugs)
  return items.filter((item) => {
    const stem = item.stem ?? ''
    const base = stem.includes('/') ? stem.slice(stem.lastIndexOf('/') + 1) : stem
    return wanted.has(stem) || wanted.has(base)
  })
}

export type RelatedProject = Pick<ProjectsCollectionItem, 'path' | 'title' | 'stem' | 'tagline'>
export type RelatedArticle = Pick<ArticlesCollectionItem, 'path' | 'title' | 'stem' | 'date' | 'category'>
