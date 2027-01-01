import type { Way } from '@/content/connections'
import type { MarkId } from '@/home/Mark'

// What you know, as six pieces. The same six cross the first half of the home page.
export type PieceId = 'message' | 'photo' | 'call' | 'chat' | 'mail' | 'note'

// The AIs and spaces of the example: what each one may read of Work, Personal and Health.
export const AIS: { name: string; mark: MarkId; reads: boolean[] }[] = [
  { name: 'Claude', mark: 'claude', reads: [true, true, false] },
  { name: 'ChatGPT', mark: 'chatgpt', reads: [false, true, true] },
  { name: 'Codex', mark: 'codex', reads: [true, true, false] },
  { name: 'Cursor', mark: 'cursor', reads: [true, false, false] },
  { name: 'Gemini CLI', mark: 'gemini', reads: [true, true, true] },
  { name: 'GitHub Copilot', mark: 'github-copilot', reads: [true, false, false] },
  { name: 'Windsurf', mark: 'windsurf', reads: [true, false, false] },
  { name: 'VS Code', mark: 'vscode', reads: [false, false, false] },
]

type Copy = {
  meta: { title: string; description: string }
  hero: { title: string[]; lead: string; code: string; needs: string }
  pieces: Record<PieceId, { mark: MarkId; from: string; text: string }>
  /** Three moments of one scene: the file, its links, an AI that follows them. */
  file: { title: string[]; text: string; name: string }
  links: {
    title: string[]
    text: string
    project: string
    about: string
    answers: string
    part: string
    derived: string
  }
  reads: {
    title: string[]
    text: string
    question: string
    found: string
    wait: string
    replies: { ai: string; mark: MarkId; text: string }[]
  }
  statement: (string | { piece: PieceId; after?: string })[]
  connect: {
    title: string[]
    text: string
    pick: string
    every: string
    hint: string
    ways: Record<Way, { short: string; text: string; card: string }>
    becomes: string
    asks: string
    owners: string
  }
  access: {
    title: string[]
    text: string
    others: string
    spaces: { name: string; holds: string; week: string }[]
    sees: string
    nothing: string
    question: string
    none: string
    note: string
  }
  leaves: {
    stay: { title: string; text: string; items: string[] }
    go: { title: string; text: string; items: string[] }
  }
  app: {
    text: string
    alt: string
    note: string
  }
  start: {
    title: string[]
    steps: { title: string; text: string }[]
    agent: string
    guide: string
  }
  open: {
    title: string[]
    text: string
    links: { label: string; href: string }[]
    also: string
    items: { title: string; text: string }[]
  }
  faq: { title: string; items: { q: string; a: string; more?: { label: string; href: string } }[] }
}

export const home: Copy = {
  meta: {
    title: 'Knode: one shared memory for all your AI agents',
    description:
      'A free, open source app that gives Claude, Codex, Cursor and ChatGPT one shared memory on your Mac: your notes, mail, messages, meetings and past AI chats.',
  },
  hero: {
    title: ['Everything you know,', 'in one file.'],
    lead: 'Knode gives Claude, Codex and Cursor one shared memory on your Mac: your mail, messages, notes, meetings and past AI chats. You choose what each one reads.',
    code: 'See the code',
    needs: 'Free and open source. macOS 26 or later, no account.',
  },
  pieces: {
    message: { mark: 'whatsapp', from: 'WhatsApp, Grace', text: 'Who books the hotel?' },
    photo: { mark: 'photos', from: 'Photos', text: 'The bridge in Lisbon' },
    call: { mark: 'meeting', from: 'Call with Grace', text: '“I’ll do it this week”' },
    chat: { mark: 'claude', from: 'Chat with Claude', text: 'Three days in Lisbon' },
    mail: { mark: 'gmail', from: 'Mail', text: 'Your flight, 14 March' },
    note: { mark: 'obsidian', from: 'Note', text: 'Tram 28, sardines' },
  },
  file: {
    title: ['One file', 'for all of it.'],
    text: 'Everything you bring in becomes a note, with its date and source. The file is yours to copy or move.',
    name: 'Personal.knode',
  },
  links: {
    title: ['Related things', 'stay linked.'],
    text: 'The call answers Grace’s message. Both are part of the trip. You make the links, or an AI you allow does it for you.',
    project: 'Trip to Lisbon',
    about: 'Project',
    answers: 'answers',
    part: 'part of',
    derived: 'derived from',
  },
  reads: {
    title: ['Your AI follows', 'the links.'],
    text: 'It finds the message, follows the link to the call and answers. Switch to another AI and the memory is the same.',
    question: 'What is left to do for Lisbon?',
    found: 'It found it in',
    wait: 'Looking in Personal.knode',
    replies: [
      {
        ai: 'Claude',
        mark: 'claude',
        text: 'Book the hotel. Grace asked who would, and you said on the call that you’d do it this week.',
      },
      {
        ai: 'Codex',
        mark: 'codex',
        text: 'Only the hotel. You told Grace on the phone that you would book it this week.',
      },
    ],
  },
  statement: [
    'Your messages',
    { piece: 'message', after: ',' },
    'your mail',
    { piece: 'mail', after: ',' },
    'Tuesday’s call',
    { piece: 'call', after: ',' },
    'your photos',
    { piece: 'photo', after: ',' },
    'your notes',
    { piece: 'note' },
    'and what you told your AIs',
    { piece: 'chat' },
    'live together, on your Mac. Switch AI and it all stays.',
  ],
  connect: {
    title: ['Connect what', 'you already use.'],
    text: 'You connect each source yourself. Only your AI chats save on their own, and you can turn that off.',
    pick: 'Show the connections that',
    every: 'All',
    hint: 'Pick one to see what it brings in and what it links to.',
    ways: {
      live: {
        short: 'Automatic',
        text: 'Connect them once and they stay up to date. Knode never changes them.',
        card: 'Comes in on its own',
      },
      import: {
        short: 'You import',
        text: 'You import a file or a folder with what you already have, when you want.',
        card: 'You import it when you want',
      },
      reads: {
        short: 'AIs read',
        text: 'These AIs can search your notes and add to them. Only the ones you allow, only where you choose.',
        card: 'Reads and writes, if you allow it',
      },
    },
    becomes: 'In your file, for example',
    asks: 'When you ask, for example',
    owners: 'Names and logos belong to their owners. Knode is not affiliated with them.',
  },
  access: {
    title: ['You decide', 'who reads what.'],
    text: 'Keep work, personal and health in separate spaces. Open each one only to the AIs you want. The others never know it exists. Try it.',
    others: 'And any other AI that speaks MCP.',
    spaces: [
      {
        name: 'Work',
        holds: 'The launch, the budget',
        week: 'Monday: the launch meeting, at ten.',
      },
      {
        name: 'Personal',
        holds: 'Friends, the trip',
        week: 'Friday: Grace’s dinner. Bring dessert.',
      },
      {
        name: 'Health',
        holds: 'Test results',
        week: 'Thursday: the dentist, at five.',
      },
    ],
    sees: 'What * can see',
    nothing: 'Nothing. Every space is closed to it.',
    question: 'What do I have this week?',
    none: 'I can’t find anything about this week.',
    note: 'Invented data. These permissions cover what an AI asks Knode. A program that can open all your files could open this one too.',
  },
  leaves: {
    stay: {
      title: 'Stays',
      text: 'On your Mac, with no account and no server of ours.',
      items: [
        'Your memory, in a file you own',
        'Search, by words and by meaning',
        'Transcripts of meetings and recordings',
        'The history of who changed what',
      ],
    },
    go: {
      title: 'Leaves',
      text: 'Because you allow it.',
      items: [
        'What an AI reads goes to the company behind it, like anything you type to it',
        'The connections you turn on, such as Gmail or Slack, talk to their own servers',
        'The downloads you choose come in: the search model, about 490 MB, and 21 MB to tell voices apart in recordings',
      ],
    },
  },
  app: {
    text: 'See everything Knode remembers. Read it, correct it, or undo what an AI changed.',
    alt: 'The Knode app with a note open, Dinner with Grace, and its links to a call and a message.',
    note: 'A real screen of the app, with invented notes.',
  },
  start: {
    title: ['Ready in three steps.'],
    steps: [
      {
        title: 'Get Knode',
        text: 'Open it and start empty, or bring your notes from Obsidian, Notion or Apple Notes.',
      },
      {
        title: 'Connect your AIs',
        text: 'Knode finds the ones on your Mac. Click Connect and choose what each one can read.',
      },
      { title: 'Ask', text: 'In a new chat, ask one AI what you told another.' },
    ],
    agent: 'Or ask your agent:',
    guide: 'All the ways to install',
  },
  open: {
    title: ['Free, open', 'and yours.'],
    text: 'Knode costs nothing. You only pay for your AIs, if they charge you. And if Knode ever disappears, you keep your file: the format is public and your notes export to Markdown.',
    links: [
      { label: 'Read the code', href: 'https://github.com/knodemd/knode' },
      { label: 'Read the .knode format', href: 'https://github.com/knodemd/format' },
    ],
    also: 'Also included',
    items: [
      {
        title: 'iPhone, iPad and Apple Watch',
        text: 'Read, search and record on your phone, or record from your wrist.',
      },
      {
        title: 'Private sync',
        text: 'Free, with iCloud or a server you can host. Encrypted before it leaves your device.',
      },
      { title: 'Teams', text: 'Share a space, and choose who reads and who writes.' },
    ],
  },
  faq: {
    title: 'Questions',
    items: [
      {
        q: 'Does it save everything I do?',
        a: 'No. It saves your chats with the supported AIs on your Mac, past ones too, and you can turn that off. Mail and messages come in if you connect them. Meetings, if you record them.',
        more: { label: 'Search your past AI chats', href: '/docs/search-past-ai-chats' },
      },
      {
        q: 'I already record my meetings with Granola. Do I have to change?',
        a: 'No. Keep using it and connect it: each meeting comes in with its summary and transcript. It needs Granola’s Business or Enterprise plan. If you don’t use Granola, Knode records and transcribes your meetings on your Mac.',
        more: { label: 'Private meeting notes', href: '/docs/private-meeting-notes' },
      },
      {
        q: 'Can an AI change or delete my notes?',
        a: 'Only in the spaces where you let it write. Every change is kept, with who made it, and you can undo it.',
        more: { label: 'What each agent can read', href: '/docs/what-each-agent-can-read' },
      },
      {
        q: 'Do I need the app?',
        a: 'No. Ask your agent to set Knode up, and all your agents share one memory, with nothing else to open. The app is for you: to see that memory, write in it, bring in your mail and messages, and record meetings. Install it whenever you want: it opens the same file, with everything your agents saved.',
      },
      {
        q: 'Do I need to know how to code?',
        a: 'No. Your agent can set it up from a chat. In the app, click Connect next to each AI it finds.',
      },
      {
        q: 'Does it work with ChatGPT?',
        a: 'Yes. You can import your ChatGPT history. To let ChatGPT search too, turn on remote access: it takes a few steps, a free Tailscale account and your Mac on. Claude on your phone works that way too.',
        more: { label: 'Move from ChatGPT to Claude', href: '/docs/move-from-chatgpt-to-claude' },
      },
      {
        q: 'My AI already has memory. Why another?',
        a: 'Keep it. But it only works inside that AI. Knode works with all the ones you allow, and you can open it and correct it.',
        more: { label: 'How Knode compares', href: '/docs/compare' },
      },
      {
        q: 'Can anyone else open my file?',
        a: 'It stays on your Mac, which encrypts it if FileVault is on. Knode adds no encryption of its own on disk, but it encrypts your notes before they sync.',
      },
      {
        q: 'How do you say it?',
        a: 'Like “node”. The k is silent, as in “knowledge”.',
      },
    ],
  },
}
