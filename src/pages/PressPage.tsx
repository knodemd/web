import Button from '@/components/Button'
import { PageHead, Part } from '@/components/Page'

// The kit is made in knodemd/brand, in "13 Press Kit". Its README says how to bring a new one here.
const ZIP = '/assets/press/knode-press-kit.zip'
const KIT = 'https://github.com/knodemd/brand/tree/main/13%20Press%20Kit'
const CONTACT = 'oss@knode.md'

const descriptions = [
  { name: 'One line', text: 'One shared memory for all your AI agents.' },
  {
    name: 'One sentence',
    text: 'Knode is a free, open source app that gives Claude Code, Codex, Cursor and other AI agents one shared memory, in a file on your computer.',
  },
  {
    name: 'Short',
    text: 'Knode gives all your AI agents one shared memory. They read and write the same notes through MCP, in a file on your computer, and you choose what each one can read. You see that memory in a native app, correct it, and undo what an agent changed. Free, open source and with no account.',
  },
]

const facts = [
  ['Name', 'Knode. Say it like “node”: the k is silent, as in “knowledge”.'],
  ['Who makes it', 'A project by aaangelmartin, built in public.'],
  ['Cost', 'Free, with no account.'],
  ['License', 'The code is open source, under Apache 2.0. The name and the logo are reserved.'],
  [
    'Ready today',
    'The knode command, in beta, for macOS and Linux. The apps for Mac, iPhone, iPad and Apple Watch are built and not released yet.',
  ],
  ['The memory', 'A .knode file on your computer: SQLite, with every note in Markdown.'],
  ['Telemetry', 'None.'],
]

const shots = [
  { file: 'mac-note', name: 'A note, on the Mac', w: 1280, h: 800 },
  { file: 'mac-history', name: 'Who changed what', w: 1280, h: 800 },
  { file: 'mac-graph', name: 'The notes and their links', w: 1280, h: 800 },
  { file: 'mac-links', name: 'The links of a note', w: 1280, h: 800 },
]

const phones = [
  { file: 'iphone-notes', name: 'The notes, on the iPhone' },
  { file: 'iphone-note', name: 'A note' },
  { file: 'iphone-search', name: 'Search' },
]

export default function PressPage() {
  return (
    <div className="page">
      <PageHead title={['Write about', 'Knode.']} icon="file">
        <p>Logos, app icons, screenshots, descriptions and a fact sheet, in one download.</p>
        <div className="page-actions">
          <Button href={ZIP} ink>
            Download the press kit
          </Button>
          <Button href={`mailto:${CONTACT}`}>Ask us something</Button>
        </div>
      </PageHead>
      <div className="page-body">
        <div className="page-wrap">
          <Part id="h-words" title="In a few words" text="Ready to copy, by length.">
            <ul className="stacked">
              {descriptions.map((d) => (
                <li key={d.name} className="block press-words">
                  <h3>{d.name}</h3>
                  <p>{d.text}</p>
                </li>
              ))}
            </ul>
          </Part>

          <Part id="h-facts" title="Facts">
            <div className="block">
              <dl className="press-facts">
                {facts.map(([name, text]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Part>

          <Part
            id="h-screens"
            title="Screenshots"
            text="The real apps, with invented notes. They are in the download at full size."
          >
            <ul className="cards cards-two press-shots">
              {shots.map((s) => (
                <li key={s.file}>
                  <img
                    src={`/assets/press/${s.file}.webp`}
                    alt={`Knode for Mac: ${s.name.toLowerCase()}`}
                    width={s.w}
                    height={s.h}
                    loading="lazy"
                  />
                  <p>{s.name}</p>
                </li>
              ))}
            </ul>
            <ul className="press-shots press-phones">
              {phones.map((s) => (
                <li key={s.file}>
                  <img
                    src={`/assets/press/${s.file}.webp`}
                    alt={`Knode for iPhone: ${s.name.toLowerCase()}`}
                    width={603}
                    height={1311}
                    loading="lazy"
                  />
                  <p>{s.name}</p>
                </li>
              ))}
            </ul>
          </Part>

          <Part id="h-use" title="Using it">
            <div className="block block-violet block-wide">
              <h3>Talk about Knode with its logo, as it is.</h3>
              <p>
                Do not change it or present yourself as Knode.{' '}
                <a href="/licenses">What each license allows</a>. The colours, letters and icons are
                in <a href="/brand">the brand</a>, and the source of this kit is{' '}
                <a href={KIT}>on GitHub</a>.
              </p>
            </div>
          </Part>
        </div>
      </div>
    </div>
  )
}
