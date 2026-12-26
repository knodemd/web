import type { ComponentType } from 'react'
import Layout from '@/components/Layout'
import { parse, type Page } from '@/pages'

export default function App({ page, View }: { page: Page; View: ComponentType<{ slug: string }> }) {
  return (
    <Layout>
      <View slug={parse(page).slug} />
    </Layout>
  )
}
