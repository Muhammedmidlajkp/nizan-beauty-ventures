'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { Check } from 'lucide-react'
import { brands, brandsIntro, type Brand } from '@/lib/content'
import { cn } from '@/lib/utils'
import { ImageReveal, Parallax, Reveal, RevealLines } from './motion'
import { TextLink } from './links'
import { TechVisual, WedeazyPhone } from './brand-visuals'

function BrandVisual({ brand }: { brand: Brand }) {
  if (brand.visual.type === 'phone') return <WedeazyPhone />
  if (brand.visual.type === 'tech') return <TechVisual />
  return (
    <ImageReveal className="aspect-[4/5] w-full bg-stone">
      <Parallax amount={7}>
        <Image src={brand.visual.src} alt={brand.visual.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </Parallax>
    </ImageReveal>
  )
}

function BrandBlock({ brand, reverse, onActive }: { brand: Brand; reverse: boolean; onActive: () => void }) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' })
  const dark = brand.dark

  useEffect(() => {
    if (inView) onActive()
  }, [inView, onActive])

  return (
    <article
      ref={ref}
      id={brand.slug}
      aria-labelledby={`${brand.slug}-name`}
      className={cn(
        'scroll-mt-24 py-16 md:py-24',
        dark
          ? 'bg-ink px-6 py-16 text-ivory [--eyebrow:var(--color-gold)] md:px-12 md:py-20 lg:px-14'
          : 'border-t border-border first:border-t-0',
      )}
    >
      <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12 lg:gap-16">
        <div className={cn('md:col-span-7', reverse && 'md:order-2')}>
          <BrandVisual brand={brand} />
        </div>

        <div className={cn('flex flex-col md:col-span-5', reverse && 'md:order-1')}>
          <Reveal>
            <div className="flex items-center gap-4">
              <span className={cn('font-serif text-lg', dark ? 'text-gold' : 'text-gold-deep')}>{brand.index}</span>
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h3
              id={`${brand.slug}-name`}
              className="mt-6 font-serif text-[clamp(2.5rem,4.6vw,4.5rem)] font-light leading-[0.95] tracking-[-0.02em] text-balance"
            >
              {brand.name}
            </h3>
          </Reveal>
          <Reveal delay={0.1}>
            <p className={cn('mt-4 font-serif text-2xl italic md:text-[1.75rem]', dark ? 'text-ivory/75' : 'text-muted-foreground')}>
              {brand.tagline}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className={cn('mt-6 text-base leading-relaxed text-pretty', dark ? 'text-ivory/75' : 'text-muted-foreground')}>
              {brand.body}
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-8">
            <p className="eyebrow">{brand.highlightsLabel}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {brand.highlights.map((h) => (
                <li
                  key={h}
                  className={cn(
                    'rounded-[2px] border px-3 py-2 text-xs leading-snug tracking-wide',
                    dark ? 'border-ivory/20 text-ivory/85' : 'border-foreground/15 text-foreground/80',
                  )}
                >
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>

          {brand.promise && (
            <Reveal delay={0.25} className="mt-8">
              <p className="eyebrow">Our promise</p>
              <ul className="mt-4 flex flex-col">
                {brand.promise.map((p) => (
                  <li key={p} className="flex gap-3 border-t border-foreground/10 py-3 text-sm leading-relaxed">
                    <Check aria-hidden="true" strokeWidth={1.25} className="mt-0.5 size-4 shrink-0 text-gold-deep" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {brand.work && (
            <Reveal delay={0.25} className="mt-8">
              <p className="eyebrow">Selected work</p>
              <ol className="mt-4 flex flex-col">
                {brand.work.map((w, i) => (
                  <li key={w.name} className="grid grid-cols-[2rem_1fr] gap-x-2 border-t border-ivory/15 py-3 sm:grid-cols-[2rem_9rem_1fr]">
                    <span className="font-serif text-gold">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-serif text-lg leading-tight">{w.name}</span>
                    <span className="col-start-2 text-sm leading-relaxed text-ivory/65 sm:col-start-3">{w.description}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          )}

          <Reveal delay={0.3} className="mt-10">
            <TextLink href={brand.cta.href} tone={dark ? 'light' : 'dark'}>
              {brand.cta.label}
            </TextLink>
          </Reveal>
        </div>
      </div>
    </article>
  )
}

export function Brands() {
  const [active, setActive] = useState(0)
  const handlers = useRef(brands.map((_, i) => () => setActive(i)))

  return (
    <section
      id="brands"
      aria-labelledby="brands-heading"
      className="py-24 transition-colors duration-1000 ease-out md:py-32"
      style={{ backgroundColor: `var(--tone-${brands[active].tone})` }}
    >
      <div className="shell">
        <div className="flex flex-col gap-6 border-b border-border pb-14 md:flex-row md:items-end md:justify-between md:pb-20">
          <div>
            <Reveal>
              <p className="eyebrow">{brandsIntro.eyebrow}</p>
            </Reveal>
            <h2 id="brands-heading" className="sr-only">
              {brandsIntro.heading}
            </h2>
            <RevealLines
              as="p"
              lines={[brandsIntro.heading]}
              className="mt-6 font-serif text-[clamp(3.25rem,9vw,8.5rem)] font-light leading-[0.9] tracking-[-0.03em]"
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
              Beauty, fashion and technology — six houses, each with its own craft, sharing one standard of care.
            </p>
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-[190px_1fr] lg:gap-12 xl:gap-16">
          <aside aria-label="Brand index" className="hidden lg:sticky lg:top-36 lg:block lg:self-start lg:pt-24">
            <ol className="flex flex-col">
              {brands.map((b, i) => (
                <li key={b.slug}>
                  <a
                    href={`#${b.slug}`}
                    aria-current={active === i ? 'true' : undefined}
                    className={cn(
                      'group flex items-center gap-3 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-500',
                      active === i ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'h-px bg-gold transition-all duration-700',
                        active === i ? 'w-8' : 'w-3 opacity-50 group-hover:w-5',
                      )}
                    />
                    <span>{b.name}</span>
                  </a>
                </li>
              ))}
            </ol>
          </aside>

          <div>
            {brands.map((brand, i) => (
              <BrandBlock key={brand.slug} brand={brand} reverse={i % 2 === 1} onActive={handlers.current[i]} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
