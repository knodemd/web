import type { Lang } from '@/content/home'
import Button from './Button'

const text = {
  en: { get: 'Download for Mac', install: '/install' },
  es: { get: 'Descargar para Mac', install: '/es/install' },
}

export default function Cta({ lang, ink }: { lang: Lang; ink?: boolean }) {
  const t = text[lang]
  return (
    <Button href={t.install} primary ink={ink}>
      {t.get}
    </Button>
  )
}
