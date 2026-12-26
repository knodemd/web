import { useEffect, type ReactNode } from 'react'
import type { Lang } from '@/content/home'
import { reveal } from '@/motion'
import Footer from './Footer'
import Navbar from './Navbar'

export default function Layout({ lang, children }: { lang: Lang; children: ReactNode }) {
  useEffect(reveal, [])
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <>
      <a
        href="#main"
        className="absolute top-2 -left-[999px] z-[60] rounded-lg bg-accent px-3 py-2 text-on-accent focus:left-2"
      >
        {lang === 'es' ? 'Saltar al contenido' : 'Skip to content'}
      </a>
      <Navbar lang={lang} />
      <main id="main">{children}</main>
      <Footer lang={lang} />
    </>
  )
}
