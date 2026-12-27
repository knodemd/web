// What each version brought, in the words of whoever uses it. The full list, change by change, is
// the CHANGELOG of knodemd/knode.
export type Version = { v: string; title: string; line: string; news: string[] }

export const versions: Version[] = [
  {
    v: '0.6',
    title: 'Together',
    line: 'Spaces shared with other people, and links anyone can open.',
    news: [
      'Invite someone to a space as an admin, editor or reader. Whoever leaves gets nothing that comes next.',
      'A link that shows one note, a project or a space in a browser, with nothing to install.',
      'Links end when you erase what they show.',
      'Move a project to another space, with its notes, links and history.',
      'In a shared space, no conversation is captured until each person says so.',
    ],
  },
  {
    v: '0.5',
    title: 'Sync and iPhone',
    line: 'The same spaces on all your devices, encrypted before they leave.',
    news: [
      'Knode for iPhone and iPad: read, search, write and record.',
      'Save into Knode from any iPhone app with Share.',
      'Knode for Apple Watch: record a voice note or a conversation from your wrist. Your iPhone turns it into text.',
      'Sync through iCloud, a folder you choose or a server you can host yourself.',
      'End-to-end encryption: whatever carries your spaces cannot read them.',
      'The apps for Mac, iPhone and Apple Watch, in English and Spanish.',
      'Recently Deleted: bring a note back, or erase it for good on every device.',
    ],
  },
  {
    v: '0.4',
    title: 'Everyday life',
    line: 'Mail, chats and calendar come in on their own. Meetings, when you record them.',
    news: [
      'Connect Apple Mail, Gmail, WhatsApp, Messages, Telegram and Slack. Knode only reads them.',
      'Meetings and voice memos turned into text on your Mac, in about 100 languages and with each voice apart.',
      'A private space for your mail and chats, if you want one, that no AI reads until you say so.',
      'Already using Granola? Connect it, and its meetings come in with their summary and transcript.',
      'Calendar events linked to the notes and meetings they belong to.',
      'Use Knode from claude.ai, Claude on your phone and ChatGPT.',
      'Photos, video and audio, with the original, a smaller copy or only the text.',
    ],
  },
  {
    v: '0.3',
    title: 'Map and search',
    line: 'See how things relate, and find them by what they mean.',
    news: [
      'Search by meaning, on your own Mac, together with search by words.',
      'A map of your notes, and canvases where you place them yourself.',
      'Links that say how two things relate: part of, answers, contradicts.',
      'You and your AIs can edit the same note at once.',
      'Import from ChatGPT, Claude, Gemini, Notion, Evernote, Bear, Apple Notes, Kindle, PDF and the web.',
    ],
  },
  {
    v: '0.2',
    title: 'Spaces',
    line: 'Work and personal apart, and each AI with its own permissions.',
    news: [
      'Several spaces, and what each AI may read or write in each one.',
      'Every change is kept with who made it, and can be undone.',
      'A folder of Markdown files that stays in step with a space.',
      'Cursor, Windsurf, Cline, Roo Code, GitHub Copilot, OpenCode, Amp and Zed.',
      'The knode command on Linux.',
    ],
  },
  {
    v: '0.1',
    title: 'The beginning',
    line: 'One memory on your Mac that your AIs share.',
    news: [
      'The Mac app, the knode command and the MCP server.',
      'The .knode format: one file, documented, with every note in Markdown.',
      'Conversations with Claude Code and Codex are kept as notes.',
      'Each AI gets its own key, kept in the Keychain.',
    ],
  },
]

export const next = [
  {
    title: 'Version 1.0',
    text: 'The .knode format closed as 1.0, so that any app can count on it for years.',
  },
  {
    title: 'Android and Windows',
    text: 'After 1.0, on the same core as the Mac and the iPhone.',
  },
]
