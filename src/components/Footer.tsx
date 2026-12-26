import type { Lang } from '@/content/home'
import Button from './Button'
import Cta from './Cta'
import FooterMark from './FooterMark'

const GH = 'https://github.com/knodemd'

const text = {
  en: {
    title: ['Say it', 'once.'],
    line: 'Every AI you allow remembers it.',
    code: 'See the code',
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
        ],
      },
    ],
  },
  es: {
    title: ['Cuéntalo', 'una vez.'],
    line: 'Y lo recordarán todas las IA que autorices.',
    code: 'Ver el código',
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
        ],
      },
    ],
  },
}

export default function Footer({ lang }: { lang: Lang }) {
  const t = text[lang]
  return (
    <footer className="site-footer" data-tone="deep">
      <div className="site-footer-blocks">
        <div className="site-footer-say">
          <p className="site-footer-title">
            {t.title.map((part) => (
              <span key={part}>{part} </span>
            ))}
          </p>
          <div>
            <p>{t.line}</p>
            <div className="site-footer-actions">
              <Cta lang={lang} ink />
              <Button href={`${GH}/knode`}>{t.code}</Button>
            </div>
          </div>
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
      <FooterMark />
    </footer>
  )
}
