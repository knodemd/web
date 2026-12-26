import Button from '@/components/Button'
import { PageHead } from '@/components/Page'
import { Prose } from '@/components/Reading'
import { releases } from '@/content/releases'
import { versions } from '@/content/versions'

const FULL = 'https://github.com/knodemd/knode/blob/main/CHANGELOG.md'
const day = (date: string) =>
  new Date(date).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })

export default function ChangelogPage() {
  return (
    <div className="page">
      <PageHead title={["What's", 'new.']} icon="history">
        <p>Newest first. The Mac app, the iPhone app and the command share one version number.</p>
        <div className="page-actions">
          <Button href={FULL} ink>
            See every change
          </Button>
        </div>
      </PageHead>
      <div className="page-body">
        <div className="page-wrap versions">
          {releases.map((r) => (
            <article key={r.tag} id={r.tag}>
              <div className="version-name">
                <h2>
                  <a href={r.url}>{r.name}</a>
                </h2>
                <time dateTime={r.date}>{day(r.date)}</time>
                {r.prerelease && <p>Preview</p>}
              </div>
              <Prose>{r.body || `[Read this release on GitHub](${r.url})`}</Prose>
            </article>
          ))}
          {versions.map((v) => (
            <article key={v.v} id={`v${v.v}`}>
              <div className="version-name">
                <h2>{v.v}</h2>
              </div>
              <div className="block">
                <h3>{v.title}</h3>
                <p>{v.line}</p>
                <ul className="ticks">
                  {v.news.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
