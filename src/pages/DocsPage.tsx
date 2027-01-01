import Icon from '@/components/Icon'
import { PageHead, Part } from '@/components/Page'
import Reading from '@/components/Reading'
import { docsGroups, docsPage, docsRepo } from '@/content/docs'
import { beta, released } from '@/content/releases'

const groups = docsGroups.map((g) => ({
  title: g.title,
  items: g.items.map((i) => ({ href: `/docs/${i.slug}`, name: i.name })),
}))
const all = docsGroups.flatMap((g) => g.items)

export default function DocsPage({ slug }: { slug: string }) {
  const page = slug ? docsPage(slug) : undefined
  if (page)
    return (
      <Reading
        home={{ href: '/docs', name: 'Docs' }}
        title={all.find((i) => i.slug === slug)?.name ?? page.title}
        body={page.body}
        groups={groups}
        current={`/docs/${slug}`}
        source={`${docsRepo}/blob/main/${page.file}`}
        notice={
          !released &&
          (slug === 'your-own-server' ? (
            <>
              You cannot install the server yet: its code opens with the first stable version of
              Knode, and these steps work from then on.
            </>
          ) : beta ? (
            <>
              Only a beta of the knode command is out: there is no Mac app and no Homebrew yet.{' '}
              <a href="/install#h-agent">Ask your agent to set it up</a>.
            </>
          ) : (
            <>
              There is no version to download yet, so the Homebrew and install commands do not work.
              Today, <a href="/install#h-agent">ask your agent to set it up</a>.
            </>
          ))
        }
      />
    )
  return (
    <div className="page">
      <PageHead title={['Learn', 'Knode.']} icon="search">
        <p>Install it, connect your AIs and decide what each one may read.</p>
      </PageHead>
      <div className="page-body">
        <div className="page-wrap">
          {docsGroups.map((g, i) => (
            <Part key={g.title} id={`docs-${i}`} title={g.title}>
              <ul className="cards">
                {g.items.map((x) => (
                  <li key={x.slug}>
                    <a href={`/docs/${x.slug}`} className="block block-link">
                      <Icon name={x.icon} className="block-icon" />
                      <h3>{x.name}</h3>
                      <p>{x.text}</p>
                    </a>
                  </li>
                ))}
              </ul>
            </Part>
          ))}
          <p className="page-end">
            Something wrong or missing? <a href={`${docsRepo}/issues`}>Tell us on GitHub</a>.
          </p>
        </div>
      </div>
    </div>
  )
}
