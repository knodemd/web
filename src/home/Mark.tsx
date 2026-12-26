import { icons } from '@/brand/icons'
import { platforms } from '@/brand/platforms'

// Logos are files (public/assets/logos), each with its own shape and colours. Apple's own apps and
// plain things such as a PDF have no logo here: they get a Knode pictogram, and their name.
export const pictograms = {
  mail: icons.mail,
  messages: icons.chat,
  contacts:
    'M1.5 0h4a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5v-6a.5.5 0 0 1 .5-.5ZM3 1.500a.5.5 0 0 0-.5.5v.500a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-.500a.5.5 0 0 0-.5-.5ZM2.500 4.250a.5.5 0 0 0-.5.5v.5a.5.5 0 0 0 .5.5h2a.5.5 0 0 0 .5-.5v-.5a.5.5 0 0 0-.5-.5Z',
  notes: icons.note,
  pdf: icons.file,
  web: icons.web,
  meeting:
    'M.5 1.250h3.750a.5.5 0 0 1 .5.5v1l1.450-1.050a.5.5 0 0 1 .8.4v2.800a.5.5 0 0 1-.8.4l-1.450-1.050v1a.5.5 0 0 1-.5.5h-3.750a.5.5 0 0 1-.5-.5v-3.500a.5.5 0 0 1 .5-.5Z',
  terminal: icons.terminal,
  calendar:
    'M.5 1H1V.5a.5.5 0 0 1 1 0V1h3V.5a.5.5 0 0 1 1 0V1h.5a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5h-6a.5.5 0 0 1-.5-.5v-5A.5.5 0 0 1 .5 1ZM1.500 3a.5.5 0 0 0-.5.5v2a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5v-2a.5.5 0 0 0-.5-.5Z',
  photos:
    'M.5 0h6a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-.5.5h-6a.5.5 0 0 1-.5-.5v-6A.5.5 0 0 1 .5 0ZM1.500 1a.5.5 0 0 0-.5.5v2a.5.5 0 0 0 .5.5a.5.5 0 0 0 .5-.5a.5.5 0 0 1 1 0a.5.5 0 0 0 .5.5a.5.5 0 0 1 .5.5a.5.5 0 0 0 1 0a.5.5 0 0 1 1 0V1.500a.5.5 0 0 0-.5-.5ZM4.500 1.500a.5.5 0 0 1 0 1a.5.5 0 0 1 0-1Z',
  voice:
    'M.5 2.500a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-1 0v-1a.5.5 0 0 1 .5-.5ZM2.500 1a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-1 0v-4a.5.5 0 0 1 .5-.5ZM4.500 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0v-6a.5.5 0 0 1 .5-.5ZM6.500 2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2a.5.5 0 0 1 .5-.5Z',
} as const

export type MarkId = keyof typeof pictograms | (typeof logoIds)[number]

const logoIds = [
  'whatsapp',
  'telegram',
  'slack',
  'imessage',
  'gmail',
  'obsidian',
  'notion',
  'evernote',
  'googlekeep',
  'kindle',
  'markdown',
  'chatgpt',
  'claude',
  'claude-code',
  'codex',
  'cursor',
  'gemini',
  'windsurf',
  'cline',
  'roo-code',
  'github-copilot',
  'vscode',
  'opencode',
  'amp',
  'zed',
  'mcp',
] as const

/** A logo on its own small light cell, the same everywhere, so each keeps its colours. The name is
 *  always written next to it, or in the text around it. `drawn` is the same logo drawn the Knode way,
 *  in one flat colour and without a cell, for where it is part of a drawing. */
export default function Mark({ id, lazy, drawn }: { id: MarkId; lazy?: boolean; drawn?: boolean }) {
  if (drawn) {
    const own = id in pictograms
    return (
      <span className="mark mark-drawn" aria-hidden="true">
        <svg viewBox={own ? '0 0 7 7' : '0 0 14 14'} className={own ? 'mark-own' : undefined}>
          <path
            d={
              own
                ? pictograms[id as keyof typeof pictograms]
                : platforms[id as keyof typeof platforms]
            }
            fill="currentColor"
            fillRule="evenodd"
          />
        </svg>
      </span>
    )
  }
  return (
    <span className="mark" aria-hidden="true">
      {id in pictograms ? (
        <svg viewBox="0 0 7 7" className="mark-own">
          <path d={pictograms[id as keyof typeof pictograms]} fillRule="evenodd" />
        </svg>
      ) : (
        <img
          src={`/assets/logos/${id}.svg`}
          alt=""
          width={24}
          height={24}
          decoding="async"
          loading={lazy ? 'lazy' : 'eager'}
        />
      )}
    </span>
  )
}
