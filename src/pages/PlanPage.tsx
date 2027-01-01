import type { IconName } from '@/brand/icons'
import Button from '@/components/Button'
import Icon from '@/components/Icon'
import { PageHead, Part } from '@/components/Page'
import { next, versions } from '@/content/versions'
import Mark, { type MarkId } from '@/home/Mark'

const GH = 'https://github.com/knodemd'

const pillars: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'connect',
    title: 'One memory for all your AIs',
    text: 'What you tell one, the others you allow can find. Switch AI and it all stays.',
  },
  {
    icon: 'link',
    title: 'Everything in one place',
    text: 'Notes, mail, chats, meetings and conversations, linked to each other.',
  },
  {
    icon: 'private',
    title: 'You decide who reads what',
    text: 'Work and personal apart. An AI never knows a closed space exists.',
  },
  {
    icon: 'file',
    title: 'A file that is yours',
    text: 'On your Mac, in an open format, with every note in Markdown.',
  },
]

const ais: [MarkId, string][] = [
  ['claude', 'Claude'],
  ['codex', 'Codex'],
  ['cursor', 'Cursor'],
  ['mcp', 'Any AI with MCP'],
]
const spaces = ['Work.knode', 'Personal.knode', 'Health.knode']

const inside: [string, string][] = [
  ['manifest.json', 'Its name, its id and the version of the format'],
  ['knode.db', 'Notes, links, history, permissions and search, in SQLite'],
  ['blobs/', 'Photos, recordings and other files'],
  ['sync/', 'Edits, so that several can write at once'],
]

const promises: { title: string; text: string }[] = [
  {
    title: 'You can leave whenever you want',
    text: 'Your notes export to Markdown, and the format is public so other programs can read it.',
  },
  {
    title: 'You see what changed',
    text: 'Each change keeps the name of who made it, and can be undone.',
  },
  {
    title: 'You and your AIs, at once',
    text: 'Write in the same note as Claude or Codex: the edits merge.',
  },
]

const repositories: [string, string][] = [
  ['knode', 'The core, the Mac app, the iPhone app and the command'],
  ['format', 'The .knode format, with examples'],
  ['docs', 'How to use it'],
  ['handbook', 'How it is made, and why'],
  ['web', 'This site'],
  ['brand', 'The logo, the letters and the icons'],
]

export default function PlanPage() {
  return (
    <div className="page">
      <PageHead title={['One memory,', 'every AI.']} icon="map">
        <p>
          Each AI you use remembers its own part, or nothing. Knode gives all of them the same
          memory: yours, in a file on your Mac. This is how it works and where it is going.
        </p>
        <div className="page-actions">
          <Button href="/install" ink>
            Install Knode
          </Button>
          <Button href="#h-next">What comes next</Button>
        </div>
      </PageHead>
      <div className="page-body">
        <div className="page-wrap">
          <Part id="h-what" title="The idea">
            <ul className="cards cards-two">
              {pillars.map((p) => (
                <li key={p.title} className="block">
                  <Icon name={p.icon} className="block-icon" />
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ul>
          </Part>

          <Part
            id="h-how"
            title="How it works"
            text="Your AIs ask Knode, and Knode only gives each one what you allow."
          >
            <div className="flow">
              <ul>
                {ais.map(([mark, name]) => (
                  <li key={name}>
                    <Mark id={mark} drawn />
                    {name}
                  </li>
                ))}
              </ul>
              <div className="flow-knode">
                <Icon name="knode" className="" />
                <h3>Knode</h3>
                <p>It lives in the menu bar, finds the notes and applies your permissions.</p>
              </div>
              <ul>
                {spaces.map((s) => (
                  <li key={s}>
                    <Icon name="file" className="size-5" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Part>

          <Part id="h-file" title="Inside the file">
            <div className="pair">
              <div className="block block-deep">
                <h3>Work.knode</h3>
                <dl className="tree">
                  {inside.map(([name, text]) => (
                    <div key={name}>
                      <dt>
                        <code>{name}</code>
                      </dt>
                      <dd>{text}</dd>
                    </div>
                  ))}
                </dl>
                <p>
                  <a href="/docs/format">Read the format</a>
                </p>
              </div>
              <ul className="stacked">
                {promises.map((p) => (
                  <li key={p.title} className="block">
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Part>

          <Part id="h-next" title="Where it is going">
            <ol className="road">
              {versions
                .slice()
                .reverse()
                .map((v) => (
                  <li key={v.v} className="block">
                    <b>{v.v}</b>
                    <h3>{v.title}</h3>
                    <p>{v.line}</p>
                  </li>
                ))}
            </ol>
            <ul className="cards cards-two road-next">
              {next.map((n) => (
                <li key={n.title} className="block block-violet">
                  <h3>{n.title}</h3>
                  <p>{n.text}</p>
                </li>
              ))}
            </ul>
            <p className="page-links">
              <a href="/changelog">Everything that is in each version</a>
              <a href={`${GH}/knode/issues`}>What is being worked on</a>
            </p>
          </Part>

          <Part id="h-code" title="All of it is public">
            <ul className="rows">
              {repositories.map(([name, text]) => (
                <li key={name}>
                  <a href={`${GH}/${name}`}>
                    <b>{name}</b>
                    <span>{text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Part>
        </div>
      </div>
    </div>
  )
}
