import type { IconName } from '@/brand/icons'
import Button from '@/components/Button'
import Icon from '@/components/Icon'
import { Command, PageHead, Part } from '@/components/Page'

const GH = 'https://github.com/knodemd'

const pieces: { icon: IconName; title: string; href: string; text: string }[] = [
  {
    icon: 'file',
    title: 'The format',
    href: '/docs/format',
    text: 'A folder with a SQLite database, your attachments and every note in Markdown. Documented, under Apache 2.0.',
  },
  {
    icon: 'connect',
    title: 'The MCP server',
    href: '/docs/mcp',
    text: 'It runs on your machine, over stdio. Each client has its own key and its own permissions.',
  },
  {
    icon: 'terminal',
    title: 'The command',
    href: '/docs/cli',
    text: 'Create, search, link, import, export and undo from a script, on macOS and Linux.',
  },
  {
    icon: 'cloud',
    title: 'The server',
    href: '/docs/your-own-server',
    text: 'Knode Cloud carries encrypted changes between devices. One program, that you can host.',
  },
]

const quick = [
  { title: 'Create a space', code: 'knode init Notes' },
  { title: 'Fill it with a folder of notes', code: 'knode import ~/my-notes' },
  { title: 'Search it', code: 'knode search launch budget' },
  { title: 'Give it to an AI', code: 'knode connect claude-code' },
]

const tools: { title: string; items: [string, string][] }[] = [
  {
    title: 'Find and read',
    items: [
      ['search', 'By words, by meaning or both.'],
      ['read_node', 'A note, with its links and its version.'],
      ['read_excerpt', 'Only a part of a long note.'],
      ['projects', 'The projects, and the notes of one.'],
      ['recent', 'What changed last.'],
      ['read_canvas', 'A canvas, with where each thing is.'],
      ['read_attachment', 'A file that is attached to a note.'],
    ],
  },
  {
    title: 'Write and link',
    items: [
      ['write_node', 'A new note, or a new version of one.'],
      ['link_nodes', 'Join two notes and say how they relate.'],
      ['unlink_nodes', 'Take a link away.'],
      ['link_kinds', 'The kinds of link this space has.'],
      ['attach_file', 'Attach a file to a note.'],
    ],
  },
  {
    title: 'Look back',
    items: [
      ['history', 'Who changed what, and when.'],
      ['undo', 'Take back a change of its own.'],
      ['delete_node', 'To Recently Deleted, where you can restore it.'],
      ['setup_guide', 'How to set up a memory for the first time.'],
    ],
  },
]

export default function DevelopersPage() {
  return (
    <div className="page">
      <PageHead title={['Build on', 'your memory.']} icon="code">
        <p>
          An open file, an MCP server and a command. Read and write your knowledge from your own
          tools.
        </p>
        <div className="page-actions">
          <Button href={`${GH}/knode`} ink>
            <Icon name="github" />
            See the code
          </Button>
          <Button href="/docs/mcp">Read the MCP docs</Button>
        </div>
      </PageHead>
      <div className="page-body">
        <div className="page-wrap">
          <Part
            id="h-quick"
            title="From zero to asking"
            text={
              <>
                First, <a href="/install">install the command</a>. Every step works without the app.
              </>
            }
          >
            <ol className="steps">
              {quick.map((q, i) => (
                <li key={q.code} className="block">
                  <span aria-hidden="true">{i + 1}</span>
                  <h3>{q.title}</h3>
                  <Command>{q.code}</Command>
                </li>
              ))}
            </ol>
          </Part>

          <Part id="h-tools" title="What there is">
            <ul className="cards cards-two">
              {pieces.map((p) => (
                <li key={p.title}>
                  <a href={p.href} className="block block-link">
                    <Icon name={p.icon} className="block-icon" />
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </a>
                </li>
              ))}
            </ul>
          </Part>

          <Part
            id="h-mcp"
            title="What an AI can do"
            text="The tools of the MCP server. They only reach the spaces you open to that client."
          >
            <div className="tools">
              {tools.map((g) => (
                <div key={g.title} className="block">
                  <h3>{g.title}</h3>
                  <dl>
                    {g.items.map(([name, text]) => (
                      <div key={name}>
                        <dt>
                          <code>{name}</code>
                        </dt>
                        <dd>{text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </Part>

          <Part id="h-help" title="Take part">
            <div className="block block-violet block-wide">
              <h3>Knode is built in public.</h3>
              <p>
                A Rust core with native apps around it. Every change starts as an issue, and every
                decision is written down with its reasons.
              </p>
              <div className="page-actions">
                <Button href={`${GH}/.github/blob/main/CONTRIBUTING.md`} ink>
                  How to contribute
                </Button>
                <Button href="/handbook">Read the handbook</Button>
              </div>
            </div>
          </Part>
        </div>
      </div>
    </div>
  )
}
