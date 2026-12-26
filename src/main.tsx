import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import Layout from '@/components/Layout'
import HomePage from '@/pages/HomePage'
import '@/index.css'

// The script of the home page, the only one that needs React: the others are HTML that is already
// complete, with src/static.ts. In development every page is drawn here.
if (import.meta.env.DEV) import('@/dev')
else
  hydrateRoot(
    document.getElementById('root')!,
    <StrictMode>
      <Layout>
        <HomePage />
      </Layout>
    </StrictMode>,
  )
