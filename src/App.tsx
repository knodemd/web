import type { ComponentType } from 'react'
import Layout from '@/components/Layout'
import type { Lang } from '@/content/home'
import { parse, type Page } from '@/pages'

/** The pages with a translation, and where it is. */
const translated: Partial<Record<Page, string>> = {
  home: '/es/',
  es: '/',
  install: '/es/install',
  'es/install': '/install',
}

export default function App({
  page,
  View,
}: {
  page: Page
  View: ComponentType<{ lang: Lang; slug: string }>
}) {
  const { lang, slug } = parse(page)
  return (
    <Layout lang={lang} other={translated[page] ?? '/es/'}>
      <View lang={lang} slug={slug} />
    </Layout>
  )
}
