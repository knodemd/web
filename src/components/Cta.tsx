import { released } from '@/content/releases'
import Button from './Button'

/** What the page asks for. Until there is a version to download, an agent builds it. A phone cannot install the app, so there it sends the page to the Mac. */
export default function Cta({ ink }: { ink?: boolean }) {
  if (!released)
    return (
      <span>
        <Button href="/install#h-agent" primary ink={ink}>
          Set it up with your agent
        </Button>
      </span>
    )
  return (
    <>
      <span className="on-computer">
        <Button href="/install" primary ink={ink}>
          Download for Mac
        </Button>
      </span>
      <button type="button" className={`send on-phone ${ink ? 'send-ink' : ''}`} data-send="">
        <span>Send to my Mac</span>
        <span>Link copied</span>
      </button>
    </>
  )
}
