import { PageHead, Part } from '@/components/Page'
import Reading from '@/components/Reading'
import { handbookPage, handbookPages, handbookRepo } from '@/content/handbook'

const link = (p: { slug: string; title: string }) => ({
  href: `/handbook/${p.slug}`,
  name: p.title,
})
const chapters = handbookPages.filter((p) => p.kind === 'chapter')
const decisions = handbookPages.filter((p) => p.kind === 'decision' && p.number)
const groups = [
  { title: 'Chapters', items: chapters.map(link) },
  {
    title: 'Decisions',
    items: [{ href: '/handbook/decisions', name: 'All decisions' }, ...decisions.map(link)],
  },
]

export default function HandbookPage({ slug }: { slug: string }) {
  const page = slug ? handbookPage(slug) : undefined
  if (page)
    return (
      <Reading
        home={{ href: '/handbook', name: 'Handbook' }}
        title={page.title}
        body={page.body}
        groups={groups}
        current={`/handbook/${slug}`}
        source={`${handbookRepo}/blob/main/${page.file}`}
      />
    )
  return (
    <div className="page">
      <PageHead title={['How we', 'make it.']} icon="people">
        <p>
          What Knode is, how the work is done and why each decision was taken. All of it in public.
        </p>
      </PageHead>
      <div className="page-body">
        <div className="page-wrap">
          <Part id="h-chapters" title="Chapters">
            <ul className="cards">
              {chapters.map((p) => (
                <li key={p.slug}>
                  <a href={`/handbook/${p.slug}`} className="block block-link">
                    <h3>{p.title}</h3>
                    <p>{p.summary}</p>
                  </a>
                </li>
              ))}
            </ul>
          </Part>
          <Part id="h-decisions" title="Decisions" text="Each one with its reasons, in order.">
            <ol className="rows">
              {decisions.map((p) => (
                <li key={p.slug}>
                  <a href={`/handbook/${p.slug}`}>
                    <span>{Number(p.number)}</span>
                    <b>{p.title}</b>
                  </a>
                </li>
              ))}
            </ol>
          </Part>
        </div>
      </div>
    </div>
  )
}
