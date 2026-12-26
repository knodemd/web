import { pictograms } from '@/home/Mark'
import { logo } from '@/brand/logo'
import { platforms } from '@/brand/platforms'
import type { PieceId } from '@/content/home'
import { PIECES, shapes } from '@/home/shapes'

// What each piece brings, and where it sits in it: across, down and how large, in cells. The photo
// and the call are Knode's own icons, on 7 x 7; the rest are logos, on 14 x 14.
const inside: Record<PieceId, [d: string, grid: number, x: number, y: number, size: number]> = {
  message: [platforms.whatsapp, 14, 2.1, 1.1, 1.8],
  photo: [pictograms.photos, 7, 1.2, 1.2, 1.6],
  call: [pictograms.meeting, 7, 5.7, 1.2, 1.6],
  chat: [platforms.claude, 14, 2.1, 3.1, 1.9],
  mail: [platforms.gmail, 14, 4.1, 1.1, 1.8],
  note: [platforms.obsidian, 14, 4.1, 2.1, 1.8],
}

/** The logo as wide as the page. Its symbol is put together from the six pieces of the home page as
 *  they come into sight, each with the logo of where it came from. */
export default function FooterMark() {
  return (
    <svg className="footer-mark" viewBox={logo.viewBox} aria-hidden="true">
      <g transform="scale(.5)">
        {PIECES.map((id, i) => {
          const s = shapes[id]
          const [d, grid, x, y, size] = inside[id]
          return (
            <g key={id} transform={`translate(${s.x} ${s.y})`}>
              <g
                className={`footer-piece footer-${id}`}
                style={{ '--i': i } as React.CSSProperties}
              >
                <path d={s.path} />
                <path
                  d={d}
                  transform={`translate(${x} ${y}) scale(${size / grid})`}
                  fillRule="evenodd"
                  className="footer-logo"
                />
              </g>
            </g>
          )
        })}
      </g>
      <path d={logo.wordmark} fillRule="evenodd" className="footer-word" />
    </svg>
  )
}
