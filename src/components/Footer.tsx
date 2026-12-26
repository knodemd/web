import type { Lang } from '@/content/home'
import Cta from './Cta'
import FooterMark from './FooterMark'

const GH = 'https://github.com/knodemd'

const text = {
  en: {
    title: ['Say it', 'once.'],
    columns: [
      {
        title: 'Knode',
        links: [
          ['Install', '/install'],
          ['Docs', '/docs'],
          ['Changelog', '/changelog'],
          ['The plan', '/plan'],
        ],
      },
      {
        title: 'Project',
        links: [
          ['GitHub', GH],
          ['Developers', '/developers'],
          ['Handbook', '/handbook'],
          ['Brand', '/brand'],
        ],
      },
      {
        title: 'Take part',
        links: [
          ['How to contribute', `${GH}/.github/blob/main/CONTRIBUTING.md`],
          ['Report a problem', `${GH}/knode/issues/new/choose`],
          ['Code of conduct', `${GH}/.github/blob/main/CODE_OF_CONDUCT.md`],
        ],
      },
      {
        title: 'More',
        links: [
          ['Licences', '/licenses'],
          ['oss@knode.md', 'mailto:oss@knode.md'],
          ['Español', '/es/'],
        ],
      },
    ],
  },
  es: {
    title: ['Cuéntalo', 'una vez.'],
    columns: [
      {
        title: 'Knode',
        links: [
          ['Instalar', '/es/install'],
          ['Documentación', '/docs'],
          ['Novedades', '/changelog'],
          ['El plan', '/plan'],
        ],
      },
      {
        title: 'Proyecto',
        links: [
          ['GitHub', GH],
          ['Desarrolladores', '/developers'],
          ['Cómo trabajamos', '/handbook'],
          ['Marca', '/brand'],
        ],
      },
      {
        title: 'Participar',
        links: [
          ['Cómo contribuir', `${GH}/.github/blob/main/CONTRIBUTING.md`],
          ['Avisar de un fallo', `${GH}/knode/issues/new/choose`],
          ['Código de conducta', `${GH}/.github/blob/main/CODE_OF_CONDUCT.md`],
        ],
      },
      {
        title: 'Más',
        links: [
          ['Licencias', '/licenses'],
          ['oss@knode.md', 'mailto:oss@knode.md'],
          ['English', '/'],
        ],
      },
    ],
  },
}

export default function Footer({ lang }: { lang: Lang }) {
  const t = text[lang]
  return (
    <footer className="site-footer" data-tone="deep">
      <div className="site-footer-say">
        <p className="site-footer-title">
          {t.title.map((part) => (
            <span key={part}>{part} </span>
          ))}
        </p>
        <Cta lang={lang} />
      </div>
      <div className="site-footer-links">
        {t.columns.map((col) => (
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
