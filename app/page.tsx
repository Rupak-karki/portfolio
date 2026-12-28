import { Hero } from '@/components/hero'
import { Interactions } from '@/components/interactions'
import { Marquee } from '@/components/marquee'
import { About } from '@/components/sections/about'
import { Contact } from '@/components/sections/contact'
import { Journey } from '@/components/sections/journey'
import { Work } from '@/components/sections/work'
import { Writing } from '@/components/sections/writing'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { SkyCanvas } from '@/components/sky-canvas'

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SkyCanvas />
      <Interactions />
      <SiteHeader />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Journey />
        <Writing />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
