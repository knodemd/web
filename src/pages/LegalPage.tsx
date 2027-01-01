import { PageHead } from '@/components/Page'
import { Prose } from '@/components/Reading'
import { privacy, terms } from '@/content/legal'

/** The privacy policy and the terms: the same page with other words. */
export default function LegalPage({ slug }: { slug: string }) {
  const doc = slug === 'terms' ? terms : privacy
  return (
    <div className="page">
      <PageHead title={doc.title} icon={slug === 'terms' ? 'note' : 'private'}>
        <p>Last updated {doc.updated}</p>
      </PageHead>
      <div className="page-body">
        <div className="page-wrap page-first">
          {!doc.reviewed && (
            <p className="reading-notice">
              This page is a draft under review and may change before it takes effect.
            </p>
          )}
          <Prose>{doc.body}</Prose>
        </div>
      </div>
    </div>
  )
}
