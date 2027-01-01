import { logo } from '@/brand/logo'

/** The logo as wide as the page. */
export default function FooterMark() {
  return (
    <svg className="footer-mark" viewBox={logo.viewBox} aria-hidden="true">
      <path d={logo.symbol} transform="scale(.5)" fillRule="evenodd" className="footer-symbol" />
      <path d={logo.wordmark} fillRule="evenodd" className="footer-word" />
    </svg>
  )
}
