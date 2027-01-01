// The docs pages, generated at build time by scripts/docs.mjs from knodemd/docs.
import type { IconName } from '@/brand/icons'
import data from './docs.json'

export type DocsPage = {
  slug: string
  file: string
  number: string | null
  title: string
  summary: string
  body: string
}

export const docsRepo: string = data.repo
export const docsPages = data.pages as DocsPage[]
export const docsPage = (slug: string) => docsPages.find((p) => p.slug === slug)

/** The order in which the site shows them, with a short name for each. A page that is new in the docs
 *  and is not here yet goes at the end, with its own title. */
type Entry = { slug: string; name: string; text: string; icon: IconName }
const groups: { title: string; items: Entry[] }[] = [
  {
    title: 'Start',
    items: [
      {
        slug: 'install',
        name: 'Install',
        text: 'The Mac app, or only the command on macOS and Linux.',
        icon: 'import',
      },
      {
        slug: 'mac-app',
        name: 'Mac app',
        text: 'Spaces, notes, the map, meetings and everything you connect.',
        icon: 'node',
      },
      {
        slug: 'ios-app',
        name: 'iPhone and iPad',
        text: 'Read, search, write, save from any app, and record, also from an Apple Watch.',
        icon: 'note',
      },
      {
        slug: 'migrate-from-obsidian',
        name: 'Move from Obsidian',
        text: 'Try it on part of your vault first. The vault is never changed.',
        icon: 'folder',
      },
    ],
  },
  {
    title: 'Your AIs',
    items: [
      {
        slug: 'mcp',
        name: 'Agents and MCP',
        text: 'Connect each AI, and what it can do once it is in.',
        icon: 'connect',
      },
      {
        slug: 'remote-access',
        name: 'Remote access',
        text: 'Use your memory from claude.ai, ChatGPT and your phone.',
        icon: 'web',
      },
      {
        slug: 'project-workflow',
        name: 'Project memory',
        text: 'What to write down so the next session picks up the work.',
        icon: 'history',
      },
    ],
  },
  {
    title: 'Common questions',
    items: [
      {
        slug: 'shared-memory',
        name: 'One shared memory',
        text: 'The same memory in Claude Code, Codex, Cursor and ChatGPT.',
        icon: 'group',
      },
      {
        slug: 'compare',
        name: 'Compared with others',
        text: 'Basic Memory, claude-mem, Mem0 and Supermemory, and when to choose them.',
        icon: 'search',
      },
      {
        slug: 'search-past-ai-chats',
        name: 'Your past AI chats',
        text: 'ChatGPT, Claude, Gemini, Claude Code, Codex and Cursor, searched together.',
        icon: 'history',
      },
      {
        slug: 'move-from-chatgpt-to-claude',
        name: 'From ChatGPT to Claude',
        text: 'Bring your memory and your chats, and what stays behind.',
        icon: 'import',
      },
      {
        slug: 'search-mail-and-messages',
        name: 'Mail and messages',
        text: 'Let your AIs search your mail, WhatsApp and Messages on a Mac.',
        icon: 'note',
      },
      {
        slug: 'obsidian-notion-or-knode',
        name: 'Obsidian, Notion or Knode',
        text: 'Which one for your agents, and how to use Obsidian and Knode together.',
        icon: 'folder',
      },
      {
        slug: 'private-meeting-notes',
        name: 'Private meeting notes',
        text: 'Recorded and written down on your Mac, for your AIs to search.',
        icon: 'note',
      },
      {
        slug: 'knowledge-graph-memory',
        name: 'A graph you can edit',
        text: 'What your agents link, and how you see it and correct it.',
        icon: 'node',
      },
      {
        slug: 'what-each-agent-can-read',
        name: 'What each agent can read',
        text: 'A key and a level for each AI, in each space.',
        icon: 'connect',
      },
    ],
  },
  {
    title: 'Organise and share',
    items: [
      {
        slug: 'organise-your-memory',
        name: 'Organise it',
        text: 'One space for each audience, with projects inside.',
        icon: 'group',
      },
      {
        slug: 'sync-and-teams',
        name: 'Sync and teams',
        text: 'The same spaces on all your devices, and with other people.',
        icon: 'people',
      },
      {
        slug: 'your-own-server',
        name: 'Your own server',
        text: 'Run Knode Cloud yourself, back it up and restore it.',
        icon: 'cloud',
      },
    ],
  },
  {
    title: 'Reference',
    items: [
      {
        slug: 'cli',
        name: 'Command line',
        text: 'Every command, with examples.',
        icon: 'terminal',
      },
      {
        slug: 'format',
        name: 'The .knode format',
        text: 'What is inside a space, and where to read the full specification.',
        icon: 'file',
      },
    ],
  },
]

const known = new Set(groups.flatMap((g) => g.items.map((i) => i.slug)))
const others: Entry[] = docsPages
  .filter((p) => p.slug && !known.has(p.slug))
  .map((p) => ({ slug: p.slug, name: p.title, text: p.summary, icon: 'note' }))

export const docsGroups = [...groups, { title: 'More', items: others }]
  .map((g) => ({ ...g, items: g.items.filter((i) => docsPage(i.slug)) }))
  .filter((g) => g.items.length > 0)
