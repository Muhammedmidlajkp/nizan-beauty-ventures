'use client'

import Image from 'next/image'
import { useState, type CSSProperties } from 'react'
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
              className="flex min-w-0 flex-col gap-3 bg-background px-3 py-10 max-[22.5rem]:px-2.5 md:px-8 md:py-16 lg:px-6"
            >
              {/* Narrowest phones (< 360px): hyphenate long labels and step the figure down so "Worldwide" fits its cell */}
              <dt className="order-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground hyphens-auto [overflow-wrap:anywhere] max-[22.5rem]:tracking-[0.05em] sm:text-xs sm:tracking-[0.18em]">{stat.label}</dt>
              <dd className="order-1 font-serif text-[clamp(1.75rem,8.5vw,3rem)] max-[22.5rem]:text-2xl font-light leading-none tracking-tight md:text-[clamp(2.75rem,6vw,4.5rem)] lg:text-[clamp(2.25rem,4vw,4.5rem)]">
                {stat.value !== undefined ? <CountUp to={stat.value} suffix={stat.suffix} /> : stat.text}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}

// Rendered width = --logo-h (clamp(72px, 9vw, 120px)) x scale x aspect ratio
function logoSizes({ width, height, scale }: { width: number; height: number; scale: number }) {
  const r = (scale * width) / height
  return `(min-width: 1334px) ${Math.ceil(120 * r)}px, (min-width: 800px) ${(9 * r).toFixed(2)}vw, ${Math.ceil(72 * r)}px`
}

export function BrandMarquee() {
  const [paused, setPaused] = useState(false)
  const items = [...marquee, ...marquee]
  return (
    <div className="marquee-root relative overflow-hidden border-b border-border py-12 md:py-16">
      {/* Decorative repetition of the brand names (listed in text elsewhere), hidden from assistive tech */}
      <div
        aria-hidden="true"
        data-paused={paused}
        className="marquee-track flex w-max animate-marquee items-center [--logo-h:clamp(4.5rem,9vw,7.5rem)]"
      >
        {items.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="flex h-(--logo-h) items-center px-10 md:px-16">
              {item.logo ? (
                <Image
                  src={item.logo.src}
                  alt=""
                  width={item.logo.width}
                  height={item.logo.height}
                  sizes={logoSizes(item.logo)}
                  className="w-auto"
                  style={{ height: `calc(var(--logo-h) * ${item.logo.scale})` } as CSSProperties}
                />
              ) : (
                <span className="whitespace-nowrap font-serif text-[calc(var(--logo-h)*0.52)] font-light uppercase leading-none tracking-tight text-outline">
                  {item.name}
                </span>
              )}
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
