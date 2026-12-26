import Button from '@/components/Button'
import { PageHead } from '@/components/Page'

const licenses = [
  {
    name: 'The code',
    license: 'Apache 2.0',
    covers: 'The apps, the command, the docs and the .knode format.',
    can: [
      'Use Knode for free, for anything',
      'Change it and publish your own version',
      'Make apps that read and write .knode files',
    ],
    cannot: ['Remove the notice that credits Knode', 'Call your version Knode, or use its logo'],
    href: 'https://www.apache.org/licenses/LICENSE-2.0',
    label: 'Read Apache 2.0',
  },
  {
    name: 'The brand',
    license: 'Knode Brand License',
    covers: 'The name, the logo, the icons and the letters Knode Block and Knode Line.',
    can: [
      'Use the logo, as it is, to talk about Knode',
      'Link to Knode with its logo',
      'Use the brand in what you contribute to Knode',
    ],
    cannot: ['Change or imitate it', 'Put it on another product', 'Present yourself as Knode'],
    href: 'https://github.com/knodemd/brand-license',
    label: 'Read the brand license',
  },
]

export default function LicensesPage() {
  return (
    <div className="page">
      <PageHead title={['Open code.', 'Our name.']} icon="license">
        <p>
          Anyone can use, change and build on Knode. Its name and logo stay with the project, so you
          always know what is really Knode.
        </p>
      </PageHead>
      <div className="page-body">
        <div className="page-wrap page-first">
          <div className="pair">
            {licenses.map((l) => (
              <section key={l.name} className="block licence">
                <h2>{l.name}</h2>
                <p>
                  <b>{l.license}.</b> {l.covers}
                </p>
                <h3>You can</h3>
                <ul className="ticks">
                  {l.can.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <h3>You cannot</h3>
                <ul className="ticks ticks-no">
                  {l.cannot.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <div className="page-actions">
                  <Button href={l.href}>{l.label}</Button>
                </div>
              </section>
            ))}
          </div>
          <p className="page-end">
            The letters Geist and Geist Mono are by Vercel, under the{' '}
            <a href="https://openfontlicense.org">SIL Open Font License</a>. The reasons for these
            licenses are in <a href="/handbook/decisions/0003-licences">the handbook</a>.
          </p>
        </div>
      </div>
    </div>
  )
}
