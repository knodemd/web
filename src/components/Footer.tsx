import type { Lang } from '@/content/home'
import { Logo } from './Logo'

const GH = 'https://github.com/knodemd'

const text = {
  en: {
    home: '/',
    label: 'Knode, home',
    line: 'One memory for the AIs you allow, in a file that is yours.',
    by: 'A project by',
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
    home: '/es/',
    label: 'Knode, inicio',
    line: 'Una memoria para las IA que autorices, en un archivo que es tuyo.',
    by: 'Un proyecto de',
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
    <footer className="site-footer">
      <div className="site-footer-top">
        <div>
          <a href={t.home} aria-label={t.label} className="inline-block text-fg">
            <Logo className="h-5" />
          </a>
          <p>{t.line}</p>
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
        <span>
          {t.by}{' '}
          <a href="https://aaangelmartin.com" className="link-sign">
            aaangelmartin
          </a>
          , 2026
        </span>
        <a href="/licenses" className="link-nav">
          {t.licenses}
        </a>
        <a href="mailto:oss@knode.md" className="link-nav">
          oss@knode.md
        </a>
        {t.english && <span>{t.english}</span>}
      </div>
    </footer>
  )
}
