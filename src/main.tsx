import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from '@/App'
import { view, type Page } from '@/pages'
import '@/index.css'

// Each page is prerendered at build time (see scripts/prerender.mjs) and says
// which one it is; in development the root is empty and the path decides.
const root = document.getElementById('root')!
const page =
  (root.dataset.page as Page | undefined) ??
  (await import('@/routes')).pageForPath(location.pathname)
const View = await view(page)
const app = (
  <StrictMode>
    <App page={page} View={View} />
  </StrictMode>
)

if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
