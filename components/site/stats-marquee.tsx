'use client'

import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { marquee, stats, ui } from '@/lib/content'
import { CountUp, Reveal } from './motion'

export function StatsStrip() {
  return (
    <section aria-label={ui.statsLabel} className="border-b border-border">
      <div className="shell">
        <dl className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-px bg-border lg:grid-cols-[repeat(4,minmax(0,1fr))]">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 0.08}
              className="flex min-w-0 flex-col gap-3 bg-background px-3 py-10 md:px-8 md:py-16 lg:px-6"
            >
              <dt className="order-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground [overflow-wrap:anywhere] sm:text-xs sm:tracking-[0.18em]">{stat.label}</dt>
              <dd className="order-1 font-serif text-[clamp(1.75rem,8.5vw,3rem)] font-light leading-none tracking-tight md:text-[clamp(2.75rem,6vw,4.5rem)] lg:text-[clamp(2.25rem,4vw,4.5rem)]">
                {stat.value !== undefined ? <CountUp to={stat.value} suffix={stat.suffix} /> : stat.text}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function BrandMarquee() {
  const [paused, setPaused] = useState(false)
  const items = [...marquee, ...marquee]
  return (
    <div className="marquee-root relative overflow-hidden border-b border-border py-12 md:py-16">
      {/* Decorative repetition of the brand names (listed in text elsewhere), hidden from assistive tech */}
      <div aria-hidden="true" data-paused={paused} className="marquee-track flex w-max animate-marquee items-center">
        {items.map((name, i) => (
          <span key={i} className="flex items-center">
            <span className="whitespace-nowrap px-8 font-serif text-[clamp(3rem,7vw,6.5rem)] font-light uppercase leading-none tracking-tight text-outline md:px-12">
              {name}
            </span>
            <span className="text-2xl text-gold md:text-3xl">✦</span>
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? ui.marqueePlay : ui.marqueePause}
        className="absolute right-3 top-1 flex size-11 items-center justify-center rounded-full bg-background text-foreground md:right-6"
      >
        {paused ? <Play aria-hidden="true" strokeWidth={1.25} className="size-4" /> : <Pause aria-hidden="true" strokeWidth={1.25} className="size-4" />}
      </button>
    </div>
  )
}
