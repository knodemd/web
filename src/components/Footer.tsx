import type { Lang } from '@/content/home'
import Cta from './Cta'
import FooterMark from './FooterMark'

const GH = 'https://github.com/knodemd'

const text = {
  en: {
    title: ['Say it', 'once.'],
    line: 'One memory for the AIs you allow, in a file that is yours.',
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
    ],
    licenses: 'Licences',
    english: '',
  },
  es: {
    title: ['Cuéntalo', 'una vez.'],
    line: 'Una memoria para las IA que autorices, en un archivo que es tuyo.',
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
    ],
    licenses: 'Licencias',
    english: 'La documentación y las páginas del proyecto están en inglés.',
  },
}

export default function Footer({ lang }: { lang: Lang }) {
  const t = text[lang]
  return (
    <footer className="site-footer" data-tone="deep">
      <div className="site-footer-top">
        <div className="site-footer-say">
          <p className="site-footer-title">
            {t.title.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </p>
          <p>{t.line}</p>
          <Cta lang={lang} />
        </div>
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
      <div className="site-footer-end">
        <a href="/licenses" className="link-nav">
          {t.licenses}
        </a>
        <a href="mailto:oss@knode.md" className="link-nav">
          oss@knode.md
        </a>
        {t.english && <span>{t.english}</span>}
      </div>
      <FooterMark />
    </footer>
  )
}
