import { createRoot } from 'react-dom/client'
import App from '@/App'
import { view } from '@/pages'
import { pageForPath } from '@/routes'
import '@/pages/page.css'

// Development only: there is no prerendered HTML, so the address says which page to draw.
const page = pageForPath(location.pathname)
const View = await view(page)
createRoot(document.getElementById('root')!).render(<App page={page} View={View} />)
