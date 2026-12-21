'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { Check, MessageCircle } from 'lucide-react'
import { brandWhatsappUrl, brands, brandsIntro, ui, type Brand } from '@/lib/content'
import { cn } from '@/lib/utils'
import { ImageReveal, Parallax, Reveal } from './motion'
import { Section, SectionHeading } from './section'
import { TextLink } from './links'
import { TechVisual, WedeazyPhone } from './brand-visuals'

function BrandVisual({ brand }: { brand: Brand }) {
  if (brand.visual.type === 'phone') return <WedeazyPhone screen={brand.visual.screen} />
  if (brand.visual.type === 'tech') return <TechVisual work={brand.work ?? []} />
  return (
    <ImageReveal className="aspect-[4/5] w-full bg-stone">
      <Parallax amount={7}>
        <Image src={brand.visual.src} alt={brand.visual.alt} fill sizes="(min-width: 1280px) 640px, (min-width: 768px) 55vw, 100vw" className="object-cover" />
      </Parallax>
    </ImageReveal>
  )
}

function BrandBlock({ brand, index, reverse, onActive }: { brand: Brand; index: number; reverse: boolean; onActive: (i: number) => void }) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' })
  const dark = brand.dark

  useEffect(() => {
    if (inView) onActive(index)
  }, [inView, index, onActive])

  return (
    <article
      ref={ref}
      id={brand.slug}
      aria-labelledby={`${brand.slug}-name`}
      className={cn(
        'scroll-mt-[calc(var(--header-h)+4rem)] py-16 md:py-24 xl:scroll-mt-(--header-h) short:scroll-mt-(--header-h)',
        dark
          ? 'bg-ink px-4 py-16 text-ivory sm:px-6 [--eyebrow:var(--color-gold)] md:px-12 md:py-20 lg:px-14'
          : 'border-t border-border first:border-t-0',
      )}
    >
      <div
        className={cn(
          'grid items-center gap-10 xl:gap-16',
          // The Nizan Tech showcase needs width: stack it under the text until there is room side by side
          dark ? 'xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]' : 'md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10 xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]',
        )}
      >
        <div className={cn('min-w-0', dark ? 'order-2' : reverse && 'md:order-2')}>
          <BrandVisual brand={brand} />
        </div>

        <div className={cn('flex min-w-0 flex-col', dark ? 'order-1' : reverse && 'md:order-1')}>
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
                    'rounded-[2px] border px-3 py-2 text-[0.8125rem] leading-snug tracking-wide',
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
              <p className="eyebrow">{ui.promiseLabel}</p>
              <ul className="mt-4 flex flex-col">
                {brand.promise.map((p) => (
                  <li key={p} className="flex gap-3 border-t border-foreground/10 py-3 text-sm leading-relaxed max-md:text-base">
                    <Check aria-hidden="true" strokeWidth={1.25} className="mt-0.5 size-4 shrink-0 text-gold-deep" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          <Reveal delay={0.3} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-2">
            {brand.cta && (
              <TextLink href={brand.cta.href} tone={dark ? 'light' : 'dark'}>
                {brand.cta.label}
              </TextLink>
            )}
            <TextLink
              href={brandWhatsappUrl(brand.name)}
              tone={dark ? 'light' : 'dark'}
              icon={<MessageCircle aria-hidden="true" strokeWidth={1.25} className="size-4" />}
            >
              {ui.brandEnquiry}
              <span className="sr-only"> – {brand.name}</span>
            </TextLink>
          </Reveal>
        </div>
      </div>
    </article>
  )
}

// Phones and tablets (< xl): a sticky, horizontally scrolling row of brand links under the header,
// so one brand is one tap away (council D2). Real anchors, 44px targets, aria-current; on short
// (landscape) screens it does not stick, to keep the viewport free.
function BrandChips({ active, tone }: { active: number; tone: Brand['tone'] }) {
  const listRef = useRef<HTMLUListElement>(null)

  // Keep the active chip in view by scrolling the row itself (never the page)
  useEffect(() => {
    const list = listRef.current
    const chip = list?.children[active] as HTMLElement | undefined
    if (!list || !chip) return
    const left = chip.offsetLeft - (list.clientWidth - chip.offsetWidth) / 2
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    list.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' })
  }, [active])

  return (
    <nav
      aria-label={ui.brandChipsLabel}
      className="sticky top-(--header-h) z-20 shell-bleed border-b border-border py-2 transition-colors duration-1000 ease-out xl:hidden short:static"
      style={{ backgroundColor: `var(--tone-${tone})` }}
    >
      <ul ref={listRef} className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {brands.map((b, i) => (
          <li key={b.slug} className="shrink-0">
            <a
              href={`#${b.slug}`}
              aria-current={active === i ? 'true' : undefined}
              className={cn(
                'inline-flex min-h-11 items-center whitespace-nowrap rounded-(--radius-brand) border px-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-(--dur-slow) focus-visible:outline-offset-[-4px] focus-visible:shadow-none',
                active === i ? 'border-ink bg-ink text-ivory' : 'border-foreground/20 text-foreground hover:border-foreground/50',
              )}
            >
              {b.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function Brands() {
  const [active, setActive] = useState(0)

  return (
    <Section
      id="brands"
      labelledBy="brands-heading"
      className="transition-colors duration-1000 ease-out"
      style={{ backgroundColor: `var(--tone-${brands[active].tone})` }}
    >
      <div className="shell">
        <div className="flex flex-col gap-6 border-b border-border pb-14 md:flex-row md:items-end md:justify-between md:pb-20">
          <div>
            <SectionHeading
              id="brands-heading"
              eyebrow={brandsIntro.eyebrow}
              lines={[brandsIntro.heading]}
              className="leading-[0.9] tracking-[-0.03em]"
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-base leading-relaxed text-muted-foreground text-pretty">{brandsIntro.body}</p>
          </Reveal>
        </div>

        <BrandChips active={active} tone={brands[active].tone} />

        <div className="grid xl:grid-cols-[190px_minmax(0,1fr)] xl:gap-16">
          <aside aria-label={ui.brandIndexLabel} className="hidden xl:sticky xl:top-36 xl:block xl:self-start xl:pt-24">
            <ol className="flex flex-col">
              {brands.map((b, i) => (
                <li key={b.slug}>
                  <a
                    href={`#${b.slug}`}
                    aria-current={active === i ? 'true' : undefined}
                    className={cn(
                      'group flex min-h-11 items-center gap-3 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-500',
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
              <BrandBlock key={brand.slug} brand={brand} index={i} reverse={i % 2 === 1} onActive={setActive} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
