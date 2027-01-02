import Button from './Button'
import Cta from './Cta'
import FooterMark from './FooterMark'

const GH = 'https://github.com/knodemd'

const columns = [
  {
    title: 'Knode',
    links: [
      ['Install', '/install'],
      ['Docs', '/docs'],
      ['Changelog', '/changelog'],
      ['Roadmap', '/plan'],
    ],
  },
  {
    title: 'Project',
    links: [
      ['GitHub', GH],
      ['Developers', '/developers'],
      ['Handbook', '/handbook'],
      ['Brand', '/brand'],
      ['Press', '/press'],
    ],
  },
  {
    title: 'Take part',
    links: [
      ['Contribute', `${GH}/.github/blob/main/CONTRIBUTING.md`],
      ['Help', '/support'],
      ['Report a problem', `${GH}/knode/issues/new/choose`],
      ['Code of conduct', `${GH}/.github/blob/main/CODE_OF_CONDUCT.md`],
    ],
  },
  {
    title: 'More',
    links: [
      ['Licenses', '/licenses'],
      ['Privacy', '/privacy'],
      ['Terms', '/terms'],
      ['oss@knode.md', 'mailto:oss@knode.md'],
    ],
  },
]

export default function Footer() {
  return (
    <footer className="site-footer" data-tone="deep">
      <div className="site-footer-blocks">
        <div className="site-footer-say">
          <p className="site-footer-title">
            <span>Say it </span>
            <span>once. </span>
          </p>
          <div>
            <p>Every AI you allow remembers it.</p>
            <div className="site-footer-actions">
              <Cta ink />
              <Button href={`${GH}/knode`}>See the code</Button>
            </div>
          </div>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2>{col.title}</h2>
            <ul>
              {col.links.map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="link-nav">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <FooterMark />
    </footer>
  )
}
