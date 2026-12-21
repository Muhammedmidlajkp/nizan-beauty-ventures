import { SmoothScroll } from '@/components/site/smooth-scroll'
import { Navbar } from '@/components/site/navbar'
import { Hero } from '@/components/site/hero'
import { StatsStrip } from '@/components/site/stats-marquee'
import { BrandMarquee } from '@/components/site/marquee'
import { About } from '@/components/site/about'
import { Brands } from '@/components/site/brands'
import { Founder } from '@/components/site/founder'
import { Why } from '@/components/site/why'
import { CallToAction } from '@/components/site/cta'
import { Footer } from '@/components/site/footer'
import { StickyCta } from '@/components/site/sticky-cta'
import { ui } from '@/lib/content'

export default function Page() {
  return (
    <SmoothScroll>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-3 focus:text-ivory focus:outline-ivory"
      >
        {ui.skipLink}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <StatsStrip />
        <BrandMarquee />
        <About />
        <Brands />
        <Founder />
        <Why />
        <CallToAction />
      </main>
      <Footer />
      <StickyCta />
    </SmoothScroll>
  )
}
