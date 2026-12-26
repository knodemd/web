// Writes each page as real HTML once the build is on disk, so the site reads
// without JavaScript and every page answers with its own title. GitHub Pages
// serves 404.html for any address it doesn't know.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const handbook = JSON.parse(
  readFileSync(path.resolve(import.meta.dirname, '../src/content/handbook.json'), 'utf8'),
)

const docs = JSON.parse(
  readFileSync(path.resolve(import.meta.dirname, '../src/content/docs.json'), 'utf8'),
)

const dist = path.resolve(import.meta.dirname, '../dist')
const ssr = path.resolve(import.meta.dirname, '../dist-ssr')
const { render, parse } = await import(path.join(ssr, 'entry-server.js'))
const template = readFileSync(path.join(dist, 'index.html'), 'utf8')

// Each page has its own script and styles. The HTML asks for them at once, so nothing is painted
// without its styles and the script does not wait for another one to name it.
const manifestFile = path.join(dist, '.vite/manifest.json')
const manifest = JSON.parse(readFileSync(manifestFile, 'utf8'))
const views = { docs: 'Docs', handbook: 'Handbook', 'not-found': 'NotFound' }
function assets(page) {
  const { name } = parse(page)
  const view = views[name] ?? name[0].toUpperCase() + name.slice(1)
  const seen = new Set()
  const css = new Set()
  const walk = (key) => {
    if (seen.has(key)) return
    seen.add(key)
    manifest[key].css?.forEach((file) => css.add(file))
    manifest[key].imports?.forEach(walk)
  }
  walk(`src/pages/${view}Page.tsx`)
  const files = [...seen].filter((key) => !manifest[key].isEntry).map((key) => manifest[key].file)
  return [
    ...[...css].map((file) => `<link rel="stylesheet" crossorigin href="/${file}" />`),
    ...files.map((file) => `<link rel="modulepreload" crossorigin href="/${file}" />`),
  ]
    .filter((tag) => !template.includes(tag.match(/href="([^"]+)"/)[1]))
    .map((tag) => `    ${tag}\n`)
    .join('')
}

const pages = [
  { page: 'home', file: 'index.html' },
  {
    page: 'changelog',
    file: 'changelog/index.html',
    title: 'Changelog - Knode',
    description:
      'Release notes for Knode, newest first: the app, command line and shared memory for your agents.',
  },
  {
    page: 'brand',
    file: 'brand/index.html',
    title: 'Brand - Knode',
    description: 'The Knode brand: logo, colour, type, icons and the brand kit to download.',
  },
  {
    page: 'developers',
    file: 'developers/index.html',
    title: 'Developers - Knode',
    description:
      'The .knode format, a library to read it, a CLI and an MCP server. Designed in public.',
  },
  {
    page: 'install',
    file: 'install/index.html',
    title: 'Install - Knode',
    description: 'Install the Knode app for Mac or the knode command, and connect your AIs.',
  },
  {
    page: 'plan',
    file: 'plan/index.html',
    title: 'The plan - Knode',
    description:
      'Your second brain for AI: what Knode is, how it works, the .knode file, sync, the repositories and the roadmap.',
  },
  {
    page: 'licenses',
    file: 'licenses/index.html',
    title: 'Licenses - Knode',
    description:
      'Knode is open source under Apache 2.0. Its name and logo are reserved under the Knode Brand License.',
  },
  ...handbook.pages.map((p) => ({
    page: p.slug ? `handbook/${p.slug}` : 'handbook',
    file: p.slug ? `handbook/${p.slug}/index.html` : 'handbook/index.html',
    title: p.slug ? `${p.title} - Knode Handbook` : 'Handbook - Knode',
    description: p.summary || 'How Knode works and how we build it in public.',
  })),
  ...docs.pages.map((p) => ({
    page: p.slug ? `docs/${p.slug}` : 'docs',
    file: p.slug ? `docs/${p.slug}/index.html` : 'docs/index.html',
    title: p.slug ? `${p.title} - Knode Docs` : 'Docs - Knode',
    description: p.summary || 'How to install and use Knode.',
  })),
  {
    page: 'not-found',
    file: '404.html',
    title: 'Page not found - Knode',
    description: "This page doesn't exist.",
  },
]

const site = 'https://knode.md'
for (const { page, file, title, description } of pages) {
  let html = template
    .replace('  </head>', () => `${assets(page)}  </head>`)
    .replace(
      '<div id="root"><!--app--></div>',
      `<div id="root" data-page="${page}">${await render(page)}</div>`,
    )
  if (title) html = html.replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
  if (description)
    html = html.replace(/(<meta\s+name="description"\s+content=")[^"]*/, `$1${description}`)
  const url = site + '/' + file.replace(/index\.html$/, '')
  if (page === 'not-found') html = html.replace(/\s*<link rel="canonical"[^>]*>/, '')
  else {
    html = html
      .replace(/(<link rel="canonical" href=")[^"]*(" \/>)/, `$1${url}$2`)
      .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    if (title) html = html.replace(/(<meta\s+property="og:title"\s+content=")[^"]*/, `$1${title}`)
    if (title && description)
      html = html.replace(
        /(<meta\s+property="og:description"\s+content=")[^"]*/,
        `$1${description}`,
      )
  }
  mkdirSync(path.dirname(path.join(dist, file)), { recursive: true })
  writeFileSync(path.join(dist, file), html)
}
// The site was also in Spanish: its old addresses go to the same page in English.
for (const [from, to] of [
  ['es', '/'],
  ['es/install', '/install'],
]) {
  mkdirSync(path.join(dist, from), { recursive: true })
  writeFileSync(
    path.join(dist, from, 'index.html'),
    `<!doctype html><html lang="en"><meta charset="utf-8"><title>Knode</title><link rel="canonical" href="${site}${to}"><meta http-equiv="refresh" content="0; url=${to}"><a href="${to}">Knode</a></html>\n`,
  )
}
rmSync(path.dirname(manifestFile), { recursive: true, force: true })
rmSync(ssr, { recursive: true, force: true })
console.log(`prerendered ${pages.length} pages`)
