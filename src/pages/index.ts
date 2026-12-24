import type { ComponentType } from 'react'
import type { Lang } from '@/content/home'

// A handbook page is 'handbook' plus its slug: 'handbook', 'handbook/roadmap', 'handbook/decisions/0003-licences'.
// A docs page is 'docs' plus its slug: 'docs', 'docs/install'.
export type Page =
  | 'home'
  | 'es'
  | 'es/install'
  | 'changelog'
  | 'brand'
  | 'developers'
  | 'install'
  | 'licenses'
  | 'plan'
  | 'not-found'
  | `handbook${string}`
  | `docs${string}`

/** What a page is made of: the words of a page never travel with another one. */
export type View = { default: ComponentType<{ lang: Lang; slug: string }> }

export const load = {
  handbook: () => import('./HandbookPage'),
  docs: () => import('./DocsPage'),
  home: () => import('./HomePage'),
  changelog: () => import('./ChangelogPage'),
  brand: () => import('./BrandPage'),
  developers: () => import('./DevelopersPage'),
  install: () => import('./InstallPage'),
  plan: () => import('./PlanPage'),
  licenses: () => import('./LicensesPage'),
  'not-found': () => import('./NotFoundPage'),
} satisfies Record<string, () => Promise<unknown>>

/** The page, its language and what comes after its name: 'docs/install' is 'install' of 'docs'. */
export function parse(page: Page) {
  if (page === 'es') return { name: 'home', lang: 'es', slug: '' } as const
  const lang: Lang = page.startsWith('es/') ? 'es' : 'en'
  const [name, ...rest] = page.replace(/^es\//, '').split('/')
  return { name: name as keyof typeof load, lang, slug: rest.join('/') }
}

export const view = async (page: Page) => ((await load[parse(page).name]()) as View).default
