import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from '@/App'
import { parse, view, type Page } from '@/pages'

export async function render(page: Page) {
  const View = await view(page)
  return renderToString(
    <StrictMode>
      <App page={page} View={View} />
    </StrictMode>,
  )
}

export { parse }
