'use client'

import Image from 'next/image'
import { useRef, useSyncExternalStore } from 'react'
import { useScroll, useTransform } from 'framer-motion'
import * as m from 'framer-motion/m'
import { MessageCircle } from 'lucide-react'
import { hero, ui } from '@/lib/content'
import { RevealLines } from './motion'
import { PrimaryButton, TextLink } from './links'

// Parallax only for mouse/trackpad users who allow motion: on touch it costs main-thread work for little gain.
const PARALLAX_QUERY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
const subscribe = (onChange: () => void) => {
  const mq = window.matchMedia(PARALLAX_QUERY)
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}
const useParallax = () =>
  useSyncExternalStore(subscribe, () => window.matchMedia(PARALLAX_QUERY).matches, () => false)

// Phones: two equal buttons side by side (same pattern as the sticky contact bar), labels may wrap.
// From `sm`: one row, labels on a single line, wrapping the row instead of the text.
const button =
  'whitespace-nowrap max-sm:min-w-0 max-sm:whitespace-normal max-sm:px-3 max-sm:py-2 max-sm:text-center max-sm:text-[0.7rem] max-sm:leading-tight max-sm:tracking-[0.1em]'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const parallax = useParallax()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  return (
    <section
      ref={ref}
      id="top"
      aria-label={ui.heroLabel}
      className="relative isolate flex min-h-svh items-end overflow-hidden bg-ink pt-[calc(var(--header-h)+1.5rem)] text-ivory short:pt-[calc(var(--header-h)+0.75rem)] [--eyebrow:var(--color-gold)]"
    >
      {/* The image moves down while the page scrolls up, so the band it uncovers stays above the viewport. */}
      <m.div style={parallax ? { y } : undefined} className="absolute inset-0 -z-10">
        <div className="absolute inset-0 animate-settle">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            preload
            fetchPriority="high"
            // Portrait screens crop a 16:9 photo by height, so it renders ~178vh wide, not 100vw
            sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
            className="object-cover object-[72%_center] short:object-[72%_18%]"
          />
        </div>
      </m.div>
      {/* Keeps the navbar legible over the bright window before the header turns solid */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-ink/60 to-ink/0" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-ink/40 to-ink/0" />
      {/* Phones: text sits on the lower part of the photo, so the bottom scrim is taller and denser there */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-[70%] bg-gradient-to-t from-ink via-ink/85 via-45% to-ink/0 md:h-2/3 md:from-ink/85 md:via-ink/45"
      />

      <div className="shell pb-[max(1.5rem,env(safe-area-inset-bottom))] md:pb-16 lg:pb-20 short:pb-5">
        <div className="max-w-4xl">
          <p className="eyebrow">{hero.eyebrow}</p>
          <RevealLines
            as="h1"
            onMount
            delay={0.15}
            lines={hero.headline}
            className="mt-3 font-serif text-hero font-light tracking-[-0.02em] text-balance md:mt-6 short:mt-2"
          />
          <div className="mt-4 animate-rise md:mt-8 short:mt-3" style={{ animationDelay: '0.45s' }}>
            <p className="max-w-xl text-sm leading-relaxed text-ivory/90 text-pretty sm:hidden short:block">{hero.subheadingShort}</p>
            <p className="hidden max-w-xl text-base leading-relaxed text-ivory/90 text-pretty sm:block md:text-lg short:hidden">
              {hero.subheading}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-4 short:mt-4">
              <PrimaryButton href={hero.primary.href} variant="ivory" className={`border border-transparent ${button}`}>
                {hero.primary.label}
              </PrimaryButton>
              <PrimaryButton
                href={hero.secondary.href}
                variant="outline-light"
                className={`max-sm:gap-2 ${button}`}
                icon={<MessageCircle aria-hidden="true" strokeWidth={1.25} className="size-4 shrink-0" />}
              >
                <span aria-hidden="true" className="sm:hidden">
                  {ui.whatsappShort}
                </span>
                <span className="max-sm:sr-only">{hero.secondary.label}</span>
              </PrimaryButton>
              {/* Phones and short screens: the navbar menu already links to Brands; this row would push the CTAs down */}
              <TextLink href={hero.tertiary.href} tone="light" className="hidden sm:ml-2 sm:inline-flex short:hidden">
                {hero.tertiary.label}
              </TextLink>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-8 right-6 hidden flex-col items-center gap-3 md:right-10 lg:right-16 md:[@media(min-height:44rem)]:flex"
      >
        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-ivory/70 [writing-mode:vertical-rl]">
          {ui.scroll}
        </span>
        <span className="relative h-16 w-px overflow-hidden bg-ivory/20">
          <span className="absolute inset-0 animate-scroll-line bg-gold" />
        </span>
      </div>
    </section>
  )
}
