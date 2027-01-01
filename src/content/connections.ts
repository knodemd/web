import type { MarkId } from '@/home/Mark'

// Everything Knode connects to, once each, with all the ways it does: some come in on their own,
// some when you bring them, some read the file, and several do two of the three.
export type Way = 'live' | 'import' | 'reads'
type Kind = keyof typeof kinds
type Example = { title: string; links: [Kind, string, string?][] }

export type Connection = {
  id: string
  /** Three of them have no logo in our set: their name is written instead. */
  mark: MarkId | null
  name: string
  ways: Way[]
  brings: string
  example: Example
  /** How many places it takes, so each group ends in a full row. */
  wide?: 2 | 3
}

/** The kinds of link of the .knode format, as they read from this end. */
export const kinds = {
  answers: 'answers',
  answered: 'answered by',
  part: 'part of',
  mentioned: 'mentioned in',
  derived: 'derived from',
  related: 'related to',
  finds: 'finds',
} as const

const trip = 'Trip to Lisbon'
const app = 'Workshop app'
const call = 'Call with Grace'
const hotel = 'Who books the hotel?'
const tram = 'Tram 28, sardines'
const flight = 'Your flight, 14 March'
const days = 'Three days in Lisbon'
const april = 'We start in April'

// The third part of a link is the connection the other end came from, so the page can show it.
const ex = {
  message: {
    title: hotel,
    links: [
      ['answered', call, 'meetings'],
      ['part', trip],
    ],
  },
  tip: {
    title: 'Take tram 28 early',
    links: [
      ['related', tram, 'obsidian'],
      ['part', trip],
    ],
  },
  team: {
    title: april,
    links: [
      ['mentioned', 'Whiteboard: 3 phases', 'photos'],
      ['part', app],
    ],
  },
  mail: {
    title: flight,
    links: [
      ['related', 'Fly to Lisbon', 'calendar'],
      ['part', trip],
    ],
  },
  event: {
    title: 'Fly to Lisbon',
    links: [
      ['related', flight, 'gmail'],
      ['part', trip],
    ],
  },
  person: {
    title: 'Grace',
    links: [
      ['mentioned', hotel, 'whatsapp'],
      ['mentioned', call, 'meetings'],
    ],
  },
  photo: {
    title: 'Whiteboard: 3 phases',
    links: [
      ['related', april, 'slack'],
      ['part', app],
    ],
  },
  voice: {
    title: 'Sintra on Saturday',
    links: [
      ['related', days, 'claude'],
      ['part', trip],
    ],
  },
  meeting: {
    title: call,
    links: [
      ['answers', hotel, 'whatsapp'],
      ['part', trip],
    ],
  },
  code: {
    title: 'We chose SQLite',
    links: [
      ['derived', 'How to store the notes', 'chatgpt'],
      ['part', app],
    ],
  },
  chat: {
    title: days,
    links: [
      ['related', tram, 'obsidian'],
      ['part', trip],
    ],
  },
  note: {
    title: tram,
    links: [
      ['mentioned', days, 'claude'],
      ['part', trip],
    ],
  },
  reading: {
    title: 'The tiles of Alfama',
    links: [
      ['related', tram, 'obsidian'],
      ['part', trip],
    ],
  },
  ask: {
    title: 'What is left to do for Lisbon?',
    links: [
      ['finds', hotel, 'whatsapp'],
      ['finds', call, 'meetings'],
    ],
  },
} satisfies Record<string, Example>

const c = (
  id: string,
  mark: MarkId | null,
  name: string,
  ways: Way[],
  brings: string,
  example: Example,
  wide?: 2 | 3,
): Connection => ({
  id,
  mark,
  name,
  ways,
  brings,
  example,
  wide,
})

const agent = (id: MarkId, name: string) =>
  c(
    id,
    id,
    name,
    ['live', 'reads'],
    `Your chats with ${name}. It can also search what you allow.`,
    ex.code,
  )
const reader = (id: MarkId, name: string, brings: string, wide?: 2 | 3) =>
  c(id, id, name, ['reads'], brings, ex.ask, wide)

export const connections: { title: string; items: Connection[] }[] = [
  {
    title: 'Your people and your days',
    items: [
      c(
        'whatsapp',
        'whatsapp',
        'WhatsApp',
        ['live', 'import'],
        'Your chats, from WhatsApp for Mac or an export, except the ones you leave out.',
        ex.message,
      ),
      c(
        'gmail',
        'gmail',
        'Gmail',
        ['live', 'import'],
        'Your mail, with who wrote it and when. Older mail, from a Takeout copy.',
        ex.mail,
      ),
      c('imessage', 'imessage', 'Messages', ['live'], 'Your iMessage chats.', ex.tip),
      c(
        'telegram',
        'telegram',
        'Telegram',
        ['live', 'import'],
        'Your chats, except the ones you leave out.',
        ex.tip,
      ),
      c(
        'slack',
        'slack',
        'Slack',
        ['live', 'import'],
        'Your channels and messages, except the ones you leave out.',
        ex.team,
      ),
      c('calendar', 'calendar', 'Calendar', ['live'], 'Your events and who is coming.', ex.event),
      c(
        'meetings',
        'meeting',
        'Meetings',
        ['live'],
        'The ones you choose to record, transcribed on your Mac.',
        ex.meeting,
        2,
      ),
      c(
        'granola',
        null,
        'Granola',
        ['live'],
        'The meetings you record with Granola, with their summary and transcript. It needs their Business or Enterprise plan.',
        ex.meeting,
        2,
      ),
      c(
        'voice',
        'voice',
        'Voice Memos',
        ['live'],
        'What you recorded, transcribed on your Mac.',
        ex.voice,
      ),
      c(
        'contacts',
        'contacts',
        'Contacts',
        ['live'],
        'Names instead of numbers in your messages.',
        ex.person,
      ),
      c(
        'photos',
        'photos',
        'Photos',
        ['live'],
        'The albums you choose, and the text in the photos.',
        ex.photo,
      ),
      c(
        'mail',
        'mail',
        'Apple Mail',
        ['live'],
        'Every account you already have in Mail.',
        ex.mail,
        2,
      ),
      c(
        'imap',
        'mail',
        'IMAP mail',
        ['live'],
        'Any other mail account, such as iCloud Mail.',
        ex.mail,
        3,
      ),
    ],
  },
  {
    title: 'Your AIs',
    items: [
      agent('claude-code', 'Claude Code'),
      c(
        'claude',
        'claude',
        'Claude',
        ['import', 'reads'],
        'Claude Desktop can search what you allow. Past chats come in from Claude’s export.',
        ex.chat,
      ),
      c(
        'chatgpt',
        'chatgpt',
        'ChatGPT',
        ['import'],
        'Your past chats, from its export. With remote access, it can also search what you allow.',
        ex.chat,
      ),
      agent('codex', 'Codex'),
      agent('cursor', 'Cursor'),
      c(
        'gemini',
        'gemini',
        'Gemini CLI',
        ['live', 'import', 'reads'],
        'Your chats with Gemini CLI. It can also search what you allow. Chats in the Gemini app come in from its export.',
        ex.code,
      ),
      c(
        'github-copilot',
        'github-copilot',
        'GitHub Copilot',
        ['live', 'reads'],
        'Your chats with Copilot CLI. In VS Code, it can search what you allow.',
        ex.code,
      ),
      reader('windsurf', 'Windsurf', 'It can search and write where you allow.'),
      agent('cline', 'Cline'),
      agent('roo-code', 'Roo Code'),
      agent('opencode', 'OpenCode'),
      agent('amp', 'Amp'),
      reader('vscode', 'VS Code', 'Its chat can search and write where you allow.'),
      reader('zed', 'Zed', 'Its assistant can search and write where you allow.'),
      c(
        't3-code',
        null,
        'T3 Code',
        ['reads'],
        'Connect it once and the agents you run in it can search and write where you allow.',
        ex.ask,
      ),
      c('aider', null, 'Aider', ['live'], 'Your chats with Aider.', ex.code),
      reader(
        'mcp',
        'Others with MCP',
        'MCP is an open way for AIs to use other tools. If your AI has it, it can use Knode.',
        2,
      ),
    ],
  },
  {
    title: 'Your notes and documents',
    items: [
      c(
        'obsidian',
        'obsidian',
        'Obsidian',
        ['import'],
        'Your notes, with their links and folders.',
        ex.note,
      ),
      c('notion', 'notion', 'Notion', ['import'], 'Your pages, from its export.', ex.note),
      c(
        'notes',
        'notes',
        'Apple Notes',
        ['import'],
        'The notes you already have on your Mac.',
        ex.note,
      ),
      c('evernote', 'evernote', 'Evernote', ['import'], 'Your notes, from its export.', ex.note),
      c('keep', 'googlekeep', 'Google Keep', ['import'], 'Your notes, from its export.', ex.note),
      c('bear', null, 'Bear', ['import'], 'The notes in Bear on your Mac.', ex.note),
      c(
        'kindle',
        'kindle',
        'Kindle',
        ['import'],
        'What you highlighted in your books.',
        ex.reading,
      ),
      c('readwise', null, 'Readwise', ['import'], 'Your highlights, from its export.', ex.reading),
      c('pdf', 'pdf', 'PDF', ['import'], 'The text of your documents.', ex.reading),
      c('web', 'web', 'Web pages', ['import'], 'The pages you want to keep.', ex.reading),
      c(
        'markdown',
        'markdown',
        'Markdown folders',
        ['import'],
        'A folder of notes, with its links.',
        ex.note,
        2,
      ),
    ],
  },
]
