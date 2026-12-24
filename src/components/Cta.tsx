import type { Lang } from '@/content/home'
import { released } from '@/content/releases'
import Button from './Button'

const text = {
  en: { get: 'Download for Mac', follow: 'Follow the first release', install: '/install' },
  es: { get: 'Descargar para Mac', follow: 'Sigue el primer lanzamiento', install: '/es/install' },
}

/** Offers the download only once there is one. */
export default function Cta({ lang, ink }: { lang: Lang; ink?: boolean }) {
  const t = text[lang]
  return (
    <Button
      href={released ? t.install : 'https://github.com/knodemd/knode/releases'}
      primary
      ink={ink}
    >
      {released ? t.get : t.follow}
    </Button>
  )
}
