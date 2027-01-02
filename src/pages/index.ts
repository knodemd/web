import type { ComponentType } from 'react'

// A handbook page is 'handbook' plus its slug: 'handbook', 'handbook/roadmap', 'handbook/decisions/0003-licences'.
// A docs page is 'docs' plus its slug: 'docs', 'docs/install'.
export type Page =
  | 'home'
  | 'changelog'
  | 'brand'
  | 'press'
  | 'developers'
  | 'install'
  | 'licenses'
  | 'legal/privacy'
  | 'legal/terms'
  | 'legal/support'
  | 'plan'
  | 'not-found'
  | `handbook${string}`
  | `docs${string}`

/** What a page is made of: the words of a page never travel with another one. */
export type View = { default: ComponentType<{ slug: string }> }

export const load = {
  handbook: () => import('./HandbookPage'),
  docs: () => import('./DocsPage'),
  home: () => import('./HomePage'),
  changelog: () => import('./ChangelogPage'),
  brand: () => import('./BrandPage'),
  press: () => import('./PressPage'),
  developers: () => import('./DevelopersPage'),
  install: () => import('./InstallPage'),
  plan: () => import('./PlanPage'),
  licenses: () => import('./LicensesPage'),
  legal: () => import('./LegalPage'),
  'not-found': () => import('./NotFoundPage'),
} satisfies Record<string, () => Promise<unknown>>

/** The page, and what comes after its name: 'docs/install' is 'install' of 'docs'. */
export function parse(page: Page) {
  const [name, ...rest] = page.split('/')
  return { name: name as keyof typeof load, slug: rest.join('/') }
}

export const view = async (page: Page) => ((await load[parse(page).name]()) as View).default
