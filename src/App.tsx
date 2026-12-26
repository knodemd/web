import type { ComponentType } from 'react'
import Layout from '@/components/Layout'
import type { Lang } from '@/content/home'
import { parse, type Page } from '@/pages'

export default function App({
  page,
  View,
}: {
  page: Page
  View: ComponentType<{ lang: Lang; slug: string }>
}) {
  const { lang, slug } = parse(page)
  return (
    <Layout lang={lang}>
      <View lang={lang} slug={slug} />
    </Layout>
  )
}
