import { docsPages } from '@/content/docs'
import { handbookPages } from '@/content/handbook'
import type { Page } from '@/pages'

const routes: Record<string, Page> = {
  '/handbook': 'handbook',
  '/docs': 'docs',
  '/': 'home',
  '/changelog': 'changelog',
  '/brand': 'brand',
  '/press': 'press',
  '/developers': 'developers',
  '/install': 'install',
  '/licenses': 'licenses',
  '/privacy': 'legal/privacy',
  '/terms': 'legal/terms',
  '/support': 'legal/support',
  '/plan': 'plan',
}

export const handbookRoutes: Page[] = handbookPages.map((p) =>
  p.slug ? (`handbook/${p.slug}` as Page) : 'handbook',
)

export const docsRoutes: Page[] = docsPages.map((p) =>
  p.slug ? (`docs/${p.slug}` as Page) : 'docs',
)

export function pageForPath(path: string): Page {
  const clean = path.replace(/(.)\/$/, '$1')
  const handbook = clean.replace(/^\//, '')
  if (handbookRoutes.includes(handbook as Page)) return handbook as Page
  if (docsRoutes.includes(handbook as Page)) return handbook as Page
  return routes[clean] ?? 'not-found'
}
