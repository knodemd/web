import Button from '@/components/Button'
import { Command, PageHead, Part } from '@/components/Page'
import { ask, askToRemove, install as t } from '@/content/install'
import { beta, download, released } from '@/content/releases'
import Mark, { type MarkId } from '@/home/Mark'

const ais: [MarkId, string, string][] = [
  ['claude-code', 'Claude Code', 'claude-code'],
  ['claude', 'Claude Desktop', 'claude-desktop'],
  ['codex', 'Codex', 'codex'],
  ['cursor', 'Cursor', 'cursor'],
]

export default function InstallPage() {
  return (
    <div className="page">
      <PageHead title={['Install', 'Knode.']} icon="import">
        <p>
          {released
            ? 'Free, with no account. macOS 26 or later. Most people only need the app; if you prefer the terminal, the command works on its own.'
            : 'Free, with no account. The Mac app is coming soon. Your agents can have their memory today, on macOS and Linux.'}
        </p>
        <div className="page-actions">
          {released ? (
            <>
              <span className="on-computer">
                <Button href={download} ink>
                  Download for Mac
                </Button>
              </span>
              <button type="button" className="send send-ink on-phone" data-send="">
                <span>Send to my Mac</span>
                <span>Link copied</span>
              </button>
            </>
          ) : (
            <Button href="#h-agent" ink>
              Set it up with your agent
            </Button>
          )}
        </div>
      </PageHead>
      <div className="page-body">
        <div className="page-wrap">
          <Part id="h-agent" title={t.agent.title} text={t.agent.text}>
            <Command>{ask}</Command>
            <p className="page-end">
              {t.agent.needs} <a href="/agents.md">Read what it will do</a>.
            </p>
          </Part>

          <Part
            id="h-ways"
            title={released || beta ? 'Or do it yourself' : 'Downloads, coming soon'}
          >
            <div className="pair">
              <section className="block block-violet">
                <h3>{t.app.title}</h3>
                <p>{t.app.text}</p>
                {released && (
                  <div className="way">
                    <p>With Homebrew</p> <Command>brew install --cask knodemd/tap/knode</Command>
                  </div>
                )}
                <p className="needs">
                  {beta && 'Coming soon. '}
                  {t.app.needs}
                </p>
              </section>
              <section className="block">
                <h3>{t.cli.title}</h3>
                <p>{t.cli.text}</p>
                {released && (
                  <>
                    <div className="way">
                      <p>With Homebrew</p>
                      <Command>brew install knodemd/tap/knode</Command>
                    </div>
                    <div className="way">
                      <p>On Linux, without Homebrew</p>
                      <Command>curl -fsSL https://knode.md/install.sh | sh</Command>
                    </div>
                  </>
                )}
                {beta && (
                  <div className="way">
                    <p>The beta, on macOS and Linux</p>
                    <Command>curl -fsSL https://knode.md/install.sh | sh</Command>
                  </div>
                )}
                <p className="needs">{t.cli.needs}</p>
              </section>
              <section className="block block-wide">
                <h3>{t.phone.title}</h3>
                <p>
                  {t.phone.text} <a href="/docs/ios-app">See what it does</a>.
                </p>
                <p className="needs">
                  {beta && 'Coming soon. '}
                  {t.phone.needs}
                </p>
              </section>
            </div>
          </Part>

          <Part
            id="h-connect"
            title="Connect your AIs"
            text={
              released
                ? 'In Settings, open Agents and click Connect next to each one. Or use the terminal:'
                : 'Your agent connects itself. To add another one later, ask it, or use the terminal:'
            }
          >
            <ul className="cards cards-two">
              {ais.map(([mark, name, id]) => (
                <li key={id} className="block block-ai">
                  <h3>
                    <Mark id={mark} drawn />
                    {name}
                  </h3>
                  <Command>{`knode connect ${id}`}</Command>
                </li>
              ))}
            </ul>
            <p className="page-end">
              <code>knode connect --list</code> shows the AIs Knode works with and which ones are on
              your computer. For any other that supports MCP,{' '}
              <a href="/docs/mcp#connect">add it by hand</a>.
            </p>
          </Part>

          <Part
            id="h-remove"
            title="Remove it"
            text={
              <>
                Your memory is not deleted. Your .knode files stay where you saved them. If you ran{' '}
                <code>knode service install</code>, first run <code>knode service uninstall</code>.
              </>
            }
          >
            {released ? (
              <div className="pair">
                <div className="way">
                  <p>The app</p>
                  <Command>brew uninstall --cask knode</Command>
                </div>
                <div className="way">
                  <p>Only the command</p>
                  <Command>brew uninstall knode</Command>
                </div>
              </div>
            ) : (
              <>
                <p>Ask the agent that installed it, or any other:</p>
                <Command>{askToRemove}</Command>
              </>
            )}
            <p className="page-links">
              <a href="/docs/install">Every detail, in the docs</a>
              <a href="/changelog">What is new</a>
            </p>
          </Part>
        </div>
      </div>
    </div>
  )
}
