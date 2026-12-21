'use client'

import Image from 'next/image'
import { useState, type CSSProperties } from 'react'
import { Pause, Play } from 'lucide-react'
import { marquee, ui } from '@/lib/content'

// Client island: only the marquee needs state (its pause button). The stats strip stays a server component.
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
        aria-label={ui.marqueePause}
        className="absolute right-3 top-1 flex size-11 items-center justify-center rounded-full bg-background text-foreground md:right-6"
      >
        {paused ? <Play aria-hidden="true" strokeWidth={1.25} className="size-4" /> : <Pause aria-hidden="true" strokeWidth={1.25} className="size-4" />}
      </button>
    </div>
  )
}
