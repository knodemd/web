import type { Lang } from '@/content/home'
import type { MarkId } from '@/home/Mark'

// Everything Knode connects to, once each, with all the ways it does: some come in on their own,
// some when you bring them, some read the file, and several do two of the three.
export type Way = 'live' | 'import' | 'reads'
type Text = Record<Lang, string>
type Kind = keyof typeof kinds
type Example = { title: Text; links: [Kind, Text, string?][] }

export type Connection = {
  id: string
  /** Two of them have no logo in our set: their name is written instead. */
  mark: MarkId | null
  name: Text
  ways: Way[]
  brings: Text
  example: Example
  /** How many places it takes, so each group ends in a full row. */
  wide?: 2 | 3
}

const t = (en: string, es = en): Text => ({ en, es })

/** The kinds of link of the .knode format, as they read from this end. */
export const kinds = {
  answers: t('answers', 'responde a'),
  answered: t('answered by', 'respondida en'),
  part: t('part of', 'parte de'),
  mentioned: t('mentioned in', 'aparece en'),
  derived: t('derived from', 'sale de'),
  related: t('related to', 'relacionada con'),
  finds: t('finds', 'encuentra'),
} as const

const trip = t('Trip to Lisbon', 'Viaje a Lisboa')
const app = t('Workshop app', 'App del taller')
const call = t('Call with Grace', 'Llamada con Grace')
const hotel = t('Who books the hotel?', '¿Quién reserva el hotel?')
const tram = t('Tram 28, sardines', 'Tranvía 28, sardinas')
const flight = t('Your flight, 14 March', 'Tu vuelo, 14 de marzo')
const days = t('Three days in Lisbon', 'Tres días en Lisboa')
const april = t('We start in April', 'Empezamos en abril')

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
    title: t('Take tram 28 early', 'Coged pronto el tranvía 28'),
    links: [
      ['related', tram, 'obsidian'],
      ['part', trip],
    ],
  },
  team: {
    title: april,
    links: [
      ['mentioned', t('Whiteboard: 3 phases', 'Pizarra: 3 fases'), 'photos'],
      ['part', app],
    ],
  },
  mail: {
    title: flight,
    links: [
      ['related', t('Fly to Lisbon', 'Volar a Lisboa'), 'calendar'],
      ['part', trip],
    ],
  },
  event: {
    title: t('Fly to Lisbon', 'Volar a Lisboa'),
    links: [
      ['related', flight, 'gmail'],
      ['part', trip],
    ],
  },
  person: {
    title: t('Grace'),
    links: [
      ['mentioned', hotel, 'whatsapp'],
      ['mentioned', call, 'meetings'],
    ],
  },
  photo: {
    title: t('Whiteboard: 3 phases', 'Pizarra: 3 fases'),
    links: [
      ['related', april, 'slack'],
      ['part', app],
    ],
  },
  voice: {
    title: t('Sintra on Saturday', 'El sábado, a Sintra'),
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
    title: t('We chose SQLite', 'Elegimos SQLite'),
    links: [
      ['derived', t('How to store the notes', 'Cómo guardar las notas'), 'chatgpt'],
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
    title: t('The tiles of Alfama', 'Los azulejos de Alfama'),
    links: [
      ['related', tram, 'obsidian'],
      ['part', trip],
    ],
  },
  ask: {
    title: t('What is left to do for Lisbon?', '¿Qué falta para lo de Lisboa?'),
    links: [
      ['finds', hotel, 'whatsapp'],
      ['finds', call, 'meetings'],
    ],
  },
} satisfies Record<string, Example>

const c = (
  id: string,
  mark: MarkId | null,
  name: Text | string,
  ways: Way[],
  brings: Text,
  example: Example,
  wide?: 2 | 3,
): Connection => ({
  id,
  mark,
  name: typeof name === 'string' ? t(name) : name,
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
    t(
      `Your conversations with ${name}, and it can search all the rest.`,
      `Tus conversaciones con ${name}, que además puede buscar en todo lo demás.`,
    ),
    ex.code,
  )
const reader = (id: MarkId, name: Text | string, brings: Text, wide?: 2 | 3) =>
  c(id, id, name, ['reads'], brings, ex.ask, wide)

export const connections: { title: Text; items: Connection[] }[] = [
  {
    title: t('Your people and your days', 'Tu gente y tu día a día'),
    items: [
      c(
        'whatsapp',
        'whatsapp',
        'WhatsApp',
        ['live', 'import'],
        t(
          'The chats you choose, from WhatsApp for Mac or from an export.',
          'Los chats que elijas, desde WhatsApp para Mac o desde una copia.',
        ),
        ex.message,
      ),
      c(
        'gmail',
        'gmail',
        'Gmail',
        ['live', 'import'],
        t(
          'Your mail, with who wrote it and when. Older mail, from a Takeout copy.',
          'Tu correo, con quién lo escribió y cuándo. El antiguo, desde una copia de Takeout.',
        ),
        ex.mail,
      ),
      c(
        'imessage',
        'imessage',
        t('Messages', 'Mensajes'),
        ['live'],
        t('Your iMessage conversations.', 'Tus conversaciones de iMessage.'),
        ex.tip,
      ),
      c(
        'telegram',
        'telegram',
        'Telegram',
        ['live', 'import'],
        t(
          'The chats you choose, live or from an export.',
          'Los chats que elijas, al día o desde una copia.',
        ),
        ex.tip,
      ),
      c(
        'slack',
        'slack',
        'Slack',
        ['live', 'import'],
        t(
          'The channels and conversations you choose, live or from an export.',
          'Los canales y conversaciones que elijas, al día o desde una copia.',
        ),
        ex.team,
      ),
      c(
        'calendar',
        'calendar',
        t('Calendar', 'Calendario'),
        ['live'],
        t('Your events and who is coming.', 'Tus citas y quién va a cada una.'),
        ex.event,
      ),
      c(
        'meetings',
        'meeting',
        t('Meetings', 'Reuniones'),
        ['live'],
        t(
          'The ones you choose to record, transcribed on your Mac.',
          'Las que decidas grabar, transcritas en tu Mac.',
        ),
        ex.meeting,
      ),
      c(
        'contacts',
        'contacts',
        t('Contacts', 'Contactos'),
        ['live'],
        t(
          'The people behind your messages and mail.',
          'Las personas que hay detrás de tus mensajes y correos.',
        ),
        ex.person,
      ),
      c(
        'photos',
        'photos',
        t('Photos', 'Fotos'),
        ['live'],
        t(
          'Your photos, and the text that can be read in them.',
          'Tus fotos y el texto que se lee en ellas.',
        ),
        ex.photo,
      ),
      c(
        'voice',
        'voice',
        t('Voice Memos', 'Notas de voz'),
        ['live'],
        t('What you recorded, transcribed on your Mac.', 'Lo que grabaste, transcrito en tu Mac.'),
        ex.voice,
      ),
      c(
        'mail',
        'mail',
        'Apple Mail',
        ['live'],
        t('The mail you already have in the app.', 'El correo que ya tienes en la app.'),
        ex.mail,
      ),
      c(
        'imap',
        'mail',
        t('IMAP mail', 'Correo IMAP'),
        ['live'],
        t('Any other mail account that speaks IMAP.', 'Cualquier otra cuenta de correo con IMAP.'),
        ex.mail,
      ),
    ],
  },
  {
    title: t('Your AIs', 'Tus IA'),
    items: [
      agent('claude-code', 'Claude Code'),
      c(
        'claude',
        'claude',
        'Claude',
        ['import', 'reads'],
        t(
          'Claude Desktop can search your file. Past conversations come in from Claude’s export.',
          'Claude Desktop puede buscar en tu archivo. Las conversaciones anteriores entran con la exportación de Claude.',
        ),
        ex.chat,
      ),
      c(
        'chatgpt',
        'chatgpt',
        'ChatGPT',
        ['import'],
        t(
          'Your past conversations, from its export. With remote access it can search your file too.',
          'Tus conversaciones anteriores, desde su exportación. Con el acceso remoto también busca en tu archivo.',
        ),
        ex.chat,
      ),
      agent('codex', 'Codex'),
      agent('cursor', 'Cursor'),
      c(
        'gemini',
        'gemini',
        'Gemini CLI',
        ['live', 'import', 'reads'],
        t(
          'Your conversations with Gemini CLI, which can search the rest. The ones in the Gemini app come in from its export.',
          'Tus conversaciones con Gemini CLI, que puede buscar en el resto. Las de la app de Gemini entran con su exportación.',
        ),
        ex.code,
      ),
      agent('github-copilot', 'GitHub Copilot'),
      agent('windsurf', 'Windsurf'),
      agent('cline', 'Cline'),
      agent('roo-code', 'Roo Code'),
      agent('opencode', 'OpenCode'),
      agent('amp', 'Amp'),
      reader(
        'vscode',
        'VS Code',
        t(
          'Its chat can search your file and write in it.',
          'Su chat puede buscar en tu archivo y escribir en él.',
        ),
      ),
      reader(
        'zed',
        'Zed',
        t(
          'Its assistant can search your file and write in it.',
          'Su asistente puede buscar en tu archivo y escribir en él.',
        ),
      ),
      c(
        'aider',
        null,
        'Aider',
        ['live'],
        t('Your conversations with Aider.', 'Tus conversaciones con Aider.'),
        ex.code,
      ),
      reader(
        'mcp',
        t('Others with MCP', 'Otras con MCP'),
        t(
          'MCP is the open standard AIs use to reach other tools. If yours speaks it, it can use Knode.',
          'MCP es el estándar abierto con el que las IA usan otras herramientas. Si la tuya lo entiende, puede usar Knode.',
        ),
        3,
      ),
    ],
  },
  {
    title: t('Your notes and documents', 'Tus notas y documentos'),
    items: [
      c(
        'obsidian',
        'obsidian',
        'Obsidian',
        ['import'],
        t('Your notes, with their links and folders.', 'Tus notas, con sus enlaces y carpetas.'),
        ex.note,
      ),
      c(
        'notion',
        'notion',
        'Notion',
        ['import'],
        t('Your pages, from its export.', 'Tus páginas, desde su exportación.'),
        ex.note,
      ),
      c(
        'notes',
        'notes',
        t('Apple Notes', 'Notas de Apple'),
        ['import'],
        t('The notes you already have on your Mac.', 'Las notas que ya tienes en tu Mac.'),
        ex.note,
      ),
      c(
        'evernote',
        'evernote',
        'Evernote',
        ['import'],
        t('Your notes, from its export.', 'Tus notas, desde su exportación.'),
        ex.note,
      ),
      c(
        'keep',
        'googlekeep',
        'Google Keep',
        ['import'],
        t('Your notes, from its export.', 'Tus notas, desde su exportación.'),
        ex.note,
      ),
      c(
        'bear',
        null,
        'Bear',
        ['import'],
        t('Your notes, from its export.', 'Tus notas, desde su exportación.'),
        ex.note,
      ),
      c(
        'kindle',
        'kindle',
        'Kindle',
        ['import'],
        t('What you highlighted in your books.', 'Lo que subrayaste en tus libros.'),
        ex.reading,
      ),
      c(
        'readwise',
        null,
        'Readwise',
        ['import'],
        t('Your highlights, from its export.', 'Tus subrayados, desde su exportación.'),
        ex.reading,
      ),
      c(
        'pdf',
        'pdf',
        'PDF',
        ['import'],
        t('The text of your documents.', 'El texto de tus documentos.'),
        ex.reading,
      ),
      c(
        'web',
        'web',
        t('Web pages', 'Páginas web'),
        ['import'],
        t('The pages you want to keep.', 'Las páginas que quieras guardar.'),
        ex.reading,
      ),
      c(
        'markdown',
        'markdown',
        t('Markdown folders', 'Carpetas Markdown'),
        ['import'],
        t('A folder of notes, with its links.', 'Una carpeta de notas, con sus enlaces.'),
        ex.note,
        2,
      ),
    ],
  },
]
