// Writes each page as real HTML once the build is on disk, so the site reads
// without JavaScript and every page answers with its own title. GitHub Pages
// serves 404.html for any address it doesn't know.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { writeAgentPages } from './agents.mjs'
import { escape, slashed, titled } from './text.mjs'

const handbook = JSON.parse(
  readFileSync(path.resolve(import.meta.dirname, '../src/content/handbook.json'), 'utf8'),
)

const docs = JSON.parse(
  readFileSync(path.resolve(import.meta.dirname, '../src/content/docs.json'), 'utf8'),
)

const dist = path.resolve(import.meta.dirname, '../dist')
const ssr = path.resolve(import.meta.dirname, '../dist-ssr')
const { render } = await import(path.join(ssr, 'entry-server.js'))
const template = readFileSync(path.join(dist, 'index.html'), 'utf8')

// The home page has the script Vite put in the template; every other page has only the one that works
// its bar and its buttons, with its own styles.
const manifestFile = path.join(dist, '.vite/manifest.json')
const manifest = JSON.parse(readFileSync(manifestFile, 'utf8'))
const entry = manifest['src/static.ts']
const shared = entry.imports.map((key) => manifest[key])
const styles = [...shared, entry].flatMap((chunk) => chunk.css ?? [])
const page = template
  .replace(
    /\s*<(?:script type="module"|link rel="(?:modulepreload|stylesheet)")[^>]*\/assets\/[^>]*>(?:<\/script>)?/g,
    '',
  )
  .replace(
    '  </head>',
    () =>
      styles.map((file) => `    <link rel="stylesheet" href="/${file}" />\n`).join('') +
      shared.map((chunk) => `    <link rel="modulepreload" href="/${chunk.file}" />\n`).join('') +
      `    <script type="module" src="/${entry.file}"></script>\n  </head>`,
  )

const pages = [
  { page: 'home', file: 'index.html' },
  {
    page: 'changelog',
    file: 'changelog/index.html',
    title: 'Changelog - Knode',
    description:
      'What is new in each version of Knode, newest first: the apps and the knode command.',
  },
  {
    page: 'brand',
    file: 'brand/index.html',
    title: 'Brand - Knode',
    description: 'The Knode brand: logo, colour, type, icons and the brand kit to download.',
  },
  {
    page: 'press',
    file: 'press/index.html',
    title: 'Press kit - Knode',
    description:
      'The Knode press kit to download: logos, app icons, screenshots, descriptions and a fact sheet.',
  },
  {
    page: 'developers',
    file: 'developers/index.html',
    title: 'Developers - Knode',
    description:
      'The .knode format, the command line, the MCP server and the source code of Knode.',
  },
  {
    page: 'install',
    file: 'install/index.html',
    title: 'Install - Knode',
    description:
      'Give Claude Code, Codex, Cursor and your other AIs one shared memory. Free, with no account: ask your agent to set it up, on macOS and Linux.',
  },
  {
    page: 'plan',
    file: 'plan/index.html',
    title: 'How Knode works and what comes next',
    description:
      'How Knode works, what is inside a .knode file, what is ready and what comes next.',
  },
  {
    page: 'licenses',
    file: 'licenses/index.html',
    title: 'Licenses - Knode',
    description:
      'Knode is open source under Apache 2.0. Its name and logo are reserved under the Knode Brand License.',
  },
  {
    page: 'legal/privacy',
    file: 'privacy/index.html',
    title: 'Privacy policy - Knode',
    description:
      'What Knode keeps on your devices, what sync sends encrypted, what a server can see, and your rights.',
  },
  {
    page: 'legal/terms',
    file: 'terms/index.html',
    title: 'Terms of use - Knode',
    description: 'The terms of knode.md, of the builds of Knode and of Knode Cloud.',
  },
  {
    page: 'legal/support',
    file: 'support/index.html',
    title: 'Help - Knode',
    description:
      'How to get help with Knode: write to us, with no account, or read the documentation.',
  },
  ...handbook.pages.map((p) => ({
    page: p.slug ? `handbook/${p.slug}` : 'handbook',
    file: p.slug ? `handbook/${p.slug}/index.html` : 'handbook/index.html',
    title: p.slug
      ? titled(
          p.title,
          p.kind === 'decision' && p.number ? `Knode decision ${p.number}` : 'Knode Handbook',
        )
      : 'Handbook - Knode',
    description: p.slug
      ? p.summary
      : 'What Knode is, how it is made and why each decision was taken.',
  })),
  ...docs.pages.map((p) => ({
    page: p.slug ? `docs/${p.slug}` : 'docs',
    file: p.slug ? `docs/${p.slug}/index.html` : 'docs/index.html',
    title: p.slug ? titled(p.title, 'Knode Docs') : 'Docs - Knode',
    description: p.slug
      ? p.summary
      : 'How to install Knode, connect your AIs and bring in your notes.',
  })),
  {
    page: 'not-found',
    file: '404.html',
    title: 'Page not found - Knode',
    description: "This page doesn't exist.",
  },
]

const site = 'https://knode.md'
const known = new Set(pages.map((p) => p.page))
for (const { page: name, file, ...says } of pages) {
  const title = says.title && escape(says.title)
  const description = says.description && escape(says.description)
  const app = slashed(await render(name), known)
  let html = (name === 'home' ? template : page).replace('<!--app-->', () => app)
  if (title) html = html.replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
  if (description)
    html = html.replace(
      /(<meta\s+name="description"\s+content=")[^"]*/,
      (_, start) => start + description,
    )
  const url = site + '/' + file.replace(/index\.html$/, '')
  if (name === 'not-found') html = html.replace(/\s*<link rel="canonical"[^>]*>/, '')
  else {
    html = html
      .replace(/(<link rel="canonical" href=")[^"]*(" \/>)/, `$1${url}$2`)
      .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    if (title)
      html = html.replace(
        /(<meta\s+property="og:title"\s+content=")[^"]*/,
        (_, start) => start + title,
      )
    if (title && description)
      html = html.replace(
        /(<meta\s+property="og:description"\s+content=")[^"]*/,
        (_, start) => start + description,
      )
  }
  mkdirSync(path.dirname(path.join(dist, file)), { recursive: true })
  writeFileSync(path.join(dist, file), html)
}
// Every page but the 404, so a new page of the docs or the handbook is never left out.
const addresses = pages
  .filter((p) => p.page !== 'not-found')
  .map((p) => `  <url><loc>${site}/${p.file.replace(/index\.html$/, '')}</loc></url>\n`)
writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${addresses.join('')}</urlset>\n`,
)
writeAgentPages(dist)
rmSync(path.dirname(manifestFile), { recursive: true, force: true })
rmSync(ssr, { recursive: true, force: true })
console.log(`prerendered ${pages.length} pages`)
