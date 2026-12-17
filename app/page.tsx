import { SmoothScroll } from '@/components/site/smooth-scroll'
import { Navbar } from '@/components/site/navbar'
import { Hero } from '@/components/site/hero'
import { BrandMarquee, StatsStrip } from '@/components/site/stats-marquee'
import { About } from '@/components/site/about'
import { Brands } from '@/components/site/brands'
import { Founder } from '@/components/site/founder'
import { Why } from '@/components/site/why'
import { CallToAction } from '@/components/site/cta'
import { Footer } from '@/components/site/footer'

export default function Page() {
  return (
    <SmoothScroll>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-3 focus:text-ivory"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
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
    </SmoothScroll>
  )
}
