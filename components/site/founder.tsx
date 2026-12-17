import Image from 'next/image'
import { founder } from '@/lib/content'
import { ImageReveal, Parallax, Reveal } from './motion'
import { TextLink } from './links'

export function Founder() {
  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="section-y scroll-mt-(--header-h) bg-maroon text-ivory [--eyebrow:var(--color-gold-light)]"
    >
      <div className="shell grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[repeat(12,minmax(0,1fr))] lg:gap-8">
        <div className="lg:col-span-5">
          <ImageReveal className="aspect-[4/5] w-full bg-ink/20">
            <Parallax amount={6}>
              <Image src={founder.image.src} alt={founder.image.alt} fill sizes="(min-width: 1280px) 560px, (min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </Parallax>
          </ImageReveal>
        </div>

        <div className="flex flex-col lg:col-span-6 lg:col-start-7">
          <Reveal>
            <h2 id="founder-heading" className="eyebrow">
              {founder.eyebrow}
            </h2>
          </Reveal>
          <figure className="mt-6">
            <Reveal delay={0.05}>
              <span aria-hidden="true" className="block h-16 font-serif text-[8rem] leading-none text-gold md:h-20 md:text-[10rem]">
                {'\u201C'}
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <blockquote>
                <p className="font-serif text-[clamp(1.9rem,3.4vw,3.25rem)] font-light italic leading-[1.15] text-balance">
                  {founder.quote}
                </p>
              </blockquote>
            </Reveal>
            <Reveal delay={0.2}>
              <figcaption className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
                {founder.attribution}
              </figcaption>
            </Reveal>
          </figure>
          <Reveal delay={0.25}>
            <p className="mt-10 max-w-xl border-t border-ivory/15 pt-10 text-base leading-relaxed text-ivory/80 text-pretty">
              {founder.body}
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-8">
            <TextLink href={founder.instagram.href} tone="light">
              {founder.instagram.label}
            </TextLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
