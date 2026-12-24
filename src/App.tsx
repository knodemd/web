import Layout from '@/components/Layout'
import ChangelogPage from '@/pages/ChangelogPage'
import BrandPage from '@/pages/BrandPage'
import DevelopersPage from '@/pages/DevelopersPage'
import DocsPage from '@/pages/DocsPage'
import HandbookPage from '@/pages/HandbookPage'
import HomePage from '@/pages/HomePage'
import InstallPage from '@/pages/InstallPage'
import LicensesPage from '@/pages/LicensesPage'
import PlanPage from '@/pages/PlanPage'
import { docsPages } from '@/content/docs'
import { handbookPages } from '@/content/handbook'
import NotFoundPage from '@/pages/NotFoundPage'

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

const routes: Record<string, Page> = {
  '/handbook': 'handbook',
  '/docs': 'docs',
  '/': 'home',
  '/es': 'es',
  '/es/install': 'es/install',
  '/changelog': 'changelog',
  '/brand': 'brand',
  '/developers': 'developers',
  '/install': 'install',
  '/licenses': 'licenses',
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

/** The pages with a translation, and where it is. */
const translated: Partial<Record<Page, string>> = {
  home: '/es/',
  es: '/',
  install: '/es/install',
  'es/install': '/install',
}

export default function App({ page }: { page: Page }) {
  const lang = page === 'es' || page === 'es/install' ? 'es' : 'en'
  return (
    <Layout lang={lang} other={translated[page] ?? '/es/'}>
      {page.startsWith('handbook') ? (
        <HandbookPage slug={page.replace(/^handbook\/?/, '')} />
      ) : page.startsWith('docs') ? (
        <DocsPage slug={page.replace(/^docs\/?/, '')} />
      ) : page === 'home' || page === 'es' ? (
        <HomePage lang={lang} />
      ) : page === 'changelog' ? (
        <ChangelogPage />
      ) : page === 'brand' ? (
        <BrandPage />
      ) : page === 'developers' ? (
        <DevelopersPage />
      ) : page === 'install' || page === 'es/install' ? (
        <InstallPage lang={lang} />
      ) : page === 'plan' ? (
        <PlanPage />
      ) : page === 'licenses' ? (
        <LicensesPage />
      ) : (
        <NotFoundPage />
      )}
    </Layout>
  )
}
