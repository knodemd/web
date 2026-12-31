// Tells the search engines of IndexNow (Bing among them) which pages changed, so they do not wait to
// find out. The key is public: the file with its name on the site is what proves the site is ours.
//   node scripts/indexnow.mjs changed   before publishing: the pages of dist that differ from the site
//   node scripts/indexnow.mjs send      after publishing: sends the pages in the variable URLS
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const site = 'https://knode.md'
export const key = '303ca8fa12a86e183319cdc0bbf2b757'

export const addresses = (sitemap) => [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])

// Styles and scripts change name in every build: only a change in what the page says counts.
const says = (html) =>
  html.replace(/\s*<(?:script|link)\b[^>]*\/assets\/[^>]*>(?:<\/script>)?/g, '')
const print = (html) => createHash('sha256').update(says(html)).digest('hex').slice(0, 16)

/** A print of what each page says. It is published with the site, for the next build to compare with:
 *  Cloudflare changes the pages it serves, so they cannot be compared themselves. */
export const prints = (urls, page) => Object.fromEntries(urls.map((u) => [u, print(page(u))]))

/** The addresses that are new or say something else. */
export const changed = (now, before) => Object.keys(now).filter((url) => now[url] !== before[url])

async function published() {
  const answer = await fetch(`${site}/pages.json`, { signal: AbortSignal.timeout(20_000) })
  if (answer.status === 404) return {}
  if (!answer.ok) throw new Error(`pages.json answered ${answer.status}`)
  return answer.json()
}

async function send(urlList) {
  if (!urlList.length) return console.log('indexnow: nothing changed')
  const answer = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: 'knode.md', key, urlList }),
    signal: AbortSignal.timeout(20_000),
  })
  if (!answer.ok) throw new Error(`indexnow answered ${answer.status}: ${await answer.text()}`)
  console.log(`indexnow: ${urlList.length} pages sent (${answer.status})`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv[2] === 'send') await send(JSON.parse(process.env.URLS || '[]'))
  else {
    const dist = path.resolve(import.meta.dirname, '../dist')
    const page = (url) => readFileSync(path.join(dist, new URL(url).pathname, 'index.html'), 'utf8')
    const now = prints(addresses(readFileSync(path.join(dist, 'sitemap.xml'), 'utf8')), page)
    writeFileSync(path.join(dist, 'pages.json'), JSON.stringify(now))
    console.log(JSON.stringify(changed(now, await published())))
  }
}
