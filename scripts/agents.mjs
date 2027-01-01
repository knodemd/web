// The pages for agents, as plain Markdown: /agents.md sets Knode up from a chat, /llms.txt lists the
// rest, and every page of the docs is also at its address with .md. Written after the HTML is.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const site = 'https://knode.md'

const fromRelease = {
  look: '',
  cost: 'one command of about 60 MB in `~/.local/bin`, and one line in the settings of each agent.',
  install: `Read the script first (it downloads the release from GitHub, checks it and puts \`knode\` in
\`~/.local/bin\`), and then run it:

\`\`\`sh
curl -fsSL https://knode.md/install.sh -o /tmp/knode-install.sh
sh /tmp/knode-install.sh
\`\`\``,
}

const fromBeta = {
  ...fromRelease,
  cost: `it is a beta, so things may change: one command of about 60 MB in
   \`~/.local/bin\`, and one line in the settings of each agent. There is no Mac app yet, and the
   command is not signed by Apple yet.`,
}

const fromSource = {
  look: 'git --version; rustc --version; cc --version\n',
  cost: `there is no published version yet, so you build it
   from its public source code. It takes about 5 minutes on a recent computer, more on an old one, and 2 GB while it builds. It needs Git, Rust
   and a C compiler (on a Mac, Apple's command line tools). If one is missing, say so and ask before
   installing it (Rust: https://rustup.rs). It is an early version: things may change.`,
  install: `Do not look for a download: build it. It needs Rust 1.88 or later.

\`\`\`sh
git clone --depth 1 https://github.com/knodemd/knode.git ~/.cache/knode-source
cd ~/.cache/knode-source/core
cargo build --release --locked -p knode-cli
mkdir -p ~/.local/bin && install target/release/knode ~/.local/bin/knode
~/.local/bin/knode --version
\`\`\`

Run the build in the background if you can, and tell the person it is going. When \`knode\`
answers, delete the copy of the code: \`rm -rf ~/.cache/knode-source\`.`,
}

const ways = { stable: fromRelease, beta: fromBeta, none: fromSource }

/** What there is to install: a stable version, only a beta of the command, or nothing. The same rule
 *  as src/content/releases.ts. */
export const stage = (releases) =>
  releases.some((r) => !r.prerelease) ? 'stable' : releases.length ? 'beta' : 'none'

export function agentsPage(template, out) {
  const parts = ways[out]
  const page = template.replace(/\{\{(\w+)\}\}/g, (_, name) => {
    if (parts[name] === undefined) throw new Error(`agents.md: nothing for {{${name}}}`)
    return parts[name]
  })
  return page
}

/** A page of the docs for an agent: links to other pages go to their Markdown. */
export function docPage(page, out) {
  const notice =
    out === 'stable'
      ? ''
      : page.slug === 'your-own-server'
        ? '> The server cannot be installed yet: its repository is private until the first stable version of Knode. Do not try these steps today.\n\n'
        : out === 'beta'
          ? `> Only a beta of the \`knode\` command is out: there is no Mac app and no Homebrew yet. To install it, follow ${site}/agents.md\n\n`
          : `> Knode has no published version yet: downloads and Homebrew do not work. To install it today, follow ${site}/agents.md\n\n`
  const body = page.body.replace(
    /\]\(\/docs(?:\/([a-z0-9-]+))?(#[^)]*)?\)/g,
    (_, slug, hash = '') => `](${site}/docs${slug ? `/${slug}` : '/index'}.md${hash})`,
  )
  return `# ${page.title}\n\n${notice}${body.trim()}\n`
}

const notes = {
  stable: '',
  beta: ' The command is in beta, and the Mac app is not out yet.',
  none: ' There is no published version yet: that page says how to install it today.',
}

export function llms(docs, out) {
  const list = docs.pages
    .filter((p) => p.slug)
    .map((p) => `- [${p.title}](${site}/docs/${p.slug}.md): ${p.summary}`)
  return `# Knode

> One shared memory for all your AI agents: notes in one \`.knode\` file on the person's own computer, which every agent they allow can search and write through MCP. Free, open source, no account. The npm package called \`knode\` is another project.

If a person asked you to install, set up or start using Knode, read ${site}/agents.md and follow it.${notes[out]}

## Set up

- [Set up Knode from a chat](${site}/agents.md): what to ask, install, connect the agents and try it

## Docs

${list.join('\n')}

## Optional

- [Source code](https://github.com/knodemd/knode): the core, the command and the apps
- [The .knode format](https://github.com/knodemd/format): the open specification
`
}

export function writeAgentPages(dist) {
  const read = (file) => readFileSync(new URL(`../src/content/${file}`, import.meta.url), 'utf8')
  const docs = JSON.parse(read('docs.json'))
  const out = stage(JSON.parse(read('releases.json')))
  const write = (file, text) => {
    mkdirSync(path.dirname(path.join(dist, file)), { recursive: true })
    writeFileSync(path.join(dist, file), text)
  }
  write('agents.md', agentsPage(read('agents.md'), out))
  write('llms.txt', llms(docs, out))
  for (const page of docs.pages) write(`docs/${page.slug || 'index'}.md`, docPage(page, out))
  console.log(`agents: ${docs.pages.length + 2} pages in Markdown`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  writeAgentPages(path.resolve(import.meta.dirname, '../dist'))
