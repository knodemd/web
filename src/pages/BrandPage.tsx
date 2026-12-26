import { asciiLogotype, iconCategories } from '@/brand/kit'
import Button from '@/components/Button'
import { PageHead, Part } from '@/components/Page'

const KIT = 'https://github.com/knodemd/brand'
const ZIP = `${KIT}/archive/refs/heads/main.zip`
const GUIDE = `${KIT}/blob/main/01%20Brand%20Guidelines/Knode%20Brand%20Guidelines.pdf`

const inks = [
  {
    name: 'Ink',
    hex: '#0B0B14',
    rgb: '11 11 20',
    use: 'Backgrounds and text',
  },
  {
    name: 'Paper',
    hex: '#F3F2EE',
    rgb: '243 242 238',
    use: 'Backgrounds and text',
  },
  {
    name: 'Indigo',
    hex: '#818CF8',
    rgb: '129 140 248',
    use: 'The mark and accents, never text on paper',
  },
]

const logos = [
  { name: 'Horizontal', file: 'knode-horizontal', folder: 'Horizontal' },
  { name: 'Symbol', file: 'knode-symbol', folder: 'Symbol' },
  { name: 'Stacked', file: 'knode-stacked', folder: 'Stacked' },
]

const type = [
  {
    id: 'block',
    name: 'Knode Block',
    use: 'Headlines and the brand. Uppercase.',
    sample: 'Say it once',
  },
  {
    id: 'line',
    name: 'Knode Line',
    use: 'Labels and short interface text. Uppercase.',
    sample: 'Free and open source',
  },
  {
    id: 'sans',
    name: 'Geist',
    use: 'Everything you read.',
    sample: 'Everything you know, in one file that is yours.',
  },
  {
    id: 'mono',
    name: 'Geist Mono',
    use: 'Code, file names, data and the terminal.',
    sample: 'knode import ~/notes.md',
  },
]

export default function BrandPage() {
  return (
    <div className="page">
      <PageHead title={['One rule,', 'every shape.']} icon="knode">
        <p>
          Everything in Knode is drawn with square cells, and every corner is rounded by half a
          cell. The logo, the letters and the icons all follow it.
        </p>
        <div className="page-actions">
          <Button href={ZIP} ink>
            Download the brand kit
          </Button>
          <Button href={GUIDE}>Read the guidelines</Button>
        </div>
      </PageHead>
      <div className="page-body">
        <div className="page-wrap">
          <Part
            id="h-logo"
            title="Logo"
            text="Leave one cell of clear space around it. The symbol is never smaller than 16 px, nor the horizontal logo narrower than 88 px."
          >
            <ul className="cards">
              {logos.map((l) => (
                <li key={l.name} className="block brand-logo">
                  <div>
                    <img
                      src={`/assets/brand/${l.file}-primary.svg`}
                      alt={`Knode ${l.name.toLowerCase()} logo`}
                    />
                  </div>
                  <h3>{l.name}</h3>
                  <p>
                    <a href={`${KIT}/tree/main/02%20Logo/${l.folder}`}>SVG, PNG and PDF</a>
                  </p>
                </li>
              ))}
            </ul>
          </Part>

          <Part id="h-colour" title="Colour" text="Three inks, in shares of about 60, 30 and 10.">
            <ul className="cards">
              {inks.map((c) => (
                <li key={c.name} className="block brand-ink" data-ink={c.name.toLowerCase()}>
                  <h3>{c.name}</h3>
                  <p>
                    <code>{c.hex}</code>
                    <span>RGB {c.rgb}</span>
                    <span>{c.use}</span>
                  </p>
                </li>
              ))}
            </ul>
          </Part>

          <Part
            id="h-type"
            title="Letters"
            text="Knode Block and Knode Line are drawn on the grid of the logo. Geist and Geist Mono are by Vercel."
          >
            <ul className="brand-type">
              {type.map((t) => (
                <li key={t.name} className="block">
                  <p data-type={t.id}>{t.sample}</p>
                  <div>
                    <h3>{t.name}</h3>
                    <span>{t.use}</span>
                  </div>
                </li>
              ))}
            </ul>
          </Part>

          <Part
            id="h-icons"
            title="Icons"
            text={
              <>
                Seven cells by seven, with a stroke of one.{' '}
                <a href={`${KIT}/tree/main/05%20Icons`}>All of them are in the kit</a>.
              </>
            }
          >
            <div className="brand-icons">
              {iconCategories.map((c) => (
                <div key={c.name}>
                  <h3>{c.name}</h3>
                  <ul>
                    {c.icons.map((i) => (
                      <li key={i.id}>
                        <svg fill="currentColor" aria-hidden="true">
                          <use href={`/assets/brand/icons.svg#knode-${i.id}`} />
                        </svg>
                        <span>{i.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Part>

          <Part
            id="h-terminal"
            title="In the terminal"
            text="Where there are only characters, the same shapes are painted with them."
          >
            <div className="block block-deep brand-terminal">
              <pre role="img" aria-label="Knode, written with characters">
                {asciiLogotype}
              </pre>
            </div>
          </Part>

          <Part id="h-use" title="Using it">
            <div className="block block-violet block-wide">
              <h3>Talk about Knode with its logo, as it is.</h3>
              <p>
                Do not change it, put it on another product or present yourself as Knode.{' '}
                <a href="/licenses">What each license allows</a>.
              </p>
            </div>
          </Part>
        </div>
      </div>
    </div>
  )
}
