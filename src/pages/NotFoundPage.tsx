import Button from '@/components/Button'
import { PageHead } from '@/components/Page'

export default function NotFoundPage() {
  return (
    <div className="page page-lost">
      <PageHead title={['This page', 'is not here.']} icon="search">
        <p>It may have moved, or the address has a mistake.</p>
        <div className="page-actions">
          <Button href="/" ink>
            Go to the home page
          </Button>
          <Button href="/docs">Look in the docs</Button>
        </div>
      </PageHead>
    </div>
  )
}
