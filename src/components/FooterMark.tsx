import { logo } from '@/brand/logo'
import { PIECES, shapes } from '@/home/shapes'

/** The logo as wide as the page. Its symbol is put together from the six pieces of the home page as
 *  they come into sight. */
export default function FooterMark() {
  return (
    <svg className="footer-mark" viewBox={logo.viewBox} aria-hidden="true">
      <g transform="scale(.5)">
        {PIECES.map((id, i) => {
          const s = shapes[id]
          return (
            <g key={id} transform={`translate(${s.x} ${s.y})`}>
              <path
                d={s.path}
                className={`footer-piece footer-${id}`}
                style={{ '--i': i } as React.CSSProperties}
              />
            </g>
          )
        })}
      </g>
      <path d={logo.wordmark} fillRule="evenodd" className="footer-word" />
    </svg>
  )
}
