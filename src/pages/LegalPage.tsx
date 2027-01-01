import { PageHead } from '@/components/Page'
import { Prose } from '@/components/Reading'
import { privacy, support, terms } from '@/content/legal'

const pages = {
  privacy: { doc: privacy, icon: 'private' },
  terms: { doc: terms, icon: 'note' },
  support: { doc: support, icon: 'info' },
} as const

/** The privacy policy, the terms and the support page: the same page with other words. */
export default function LegalPage({ slug }: { slug: string }) {
  const { doc, icon } = pages[slug as keyof typeof pages] ?? pages.privacy
  return (
    <div className="page">
      <PageHead title={doc.title} icon={icon}>
        {doc.intro && (
          <p>
            {doc.intro}. Last updated {doc.updated}.
          </p>
        )}
      </PageHead>
      <div className="page-body">
        <div className="page-wrap page-first">
          <Prose>{doc.body}</Prose>
        </div>
      </div>
    </div>
  )
}
