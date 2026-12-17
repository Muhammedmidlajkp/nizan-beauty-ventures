'use client'

import { useReducedMotion } from 'framer-motion'
import * as m from 'framer-motion/m'
import { Sparkles } from 'lucide-react'
import { ImageReveal } from './motion'

export function WedeazyPhone() {
  const reduce = useReducedMotion()
  return (
    <ImageReveal className="aspect-[4/5] w-full bg-maroon">
      <div
        role="img"
        aria-label="Illustration of the Wedeazy app showing a 128-day wedding countdown, an AI assistant message and bridal service cards"
        className="absolute inset-0 flex items-center justify-center bg-maroon"
      >
        <span
          aria-hidden="true"
          className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-serif text-[9rem] font-light italic leading-none [--outline:color-mix(in_oklab,var(--ivory)_22%,transparent)] text-outline md:text-[12rem]"
        >
          Wedeazy
        </span>
        <m.div
          aria-hidden="true"
          className="relative w-[58%] max-w-[290px]"
          animate={reduce ? undefined : { y: [0, -14, 0] }}
          transition={{ duration: 7, ease: 'easeInOut', repeat: Infinity }}
        >
          <div className="aspect-[9/19] rounded-[2.6rem] bg-ink p-2">
            <div className="flex h-full flex-col gap-3 overflow-hidden rounded-[2.15rem] bg-ivory px-4 pb-4 pt-8 text-ink">
              <div className="flex items-center justify-between">
                <span className="font-serif text-lg italic">Wedeazy</span>
                <span className="size-6 rounded-full bg-stone" />
              </div>

              <div className="rounded-[2px] bg-maroon px-4 py-4 text-ivory">
                <p className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-gold-light">Your wedding</p>
                <p className="mt-1 font-serif text-5xl font-light leading-none">128</p>
                <p className="text-[0.7rem] text-ivory/80">days to go</p>
                <div className="mt-3 h-px w-full bg-ivory/20">
                  <div className="h-px w-2/3 bg-gold" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <p className="flex items-center gap-1 text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-gold-deep">
                  <Sparkles strokeWidth={1.25} className="size-3" /> Wedeazy AI
                </p>
                <p className="max-w-[90%] rounded-[2px] bg-stone px-3 py-2 text-[0.68rem] leading-snug">
                  Your bridal trial is next. Shall I hold Saturday, 11 AM?
                </p>
                <p className="ml-auto max-w-[70%] rounded-[2px] bg-ink px-3 py-2 text-[0.68rem] leading-snug text-ivory">
                  Yes, please.
                </p>
              </div>

              <div className="mt-auto flex flex-col gap-2">
                {[
                  ['Bridal makeup', 'Calicut'],
                  ['Photography', 'Kochi'],
                  ['Wellness', 'Online'],
                ].map(([title, place]) => (
                  <div key={title} className="flex items-center justify-between border-t border-stone pt-2">
                    <span className="font-serif text-sm">{title}</span>
                    <span className="text-[0.55rem] uppercase tracking-[0.18em] text-muted-foreground">{place}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </m.div>
      </div>
    </ImageReveal>
  )
}

export function TechVisual() {
  return (
    <ImageReveal className="aspect-[4/5] w-full border border-ivory/10 bg-ink">
      <div aria-hidden="true" className="absolute inset-0 bg-ink">
        <div className="absolute inset-0 tech-grid" />
        <div className="absolute inset-0 tech-glow" />
        <svg viewBox="0 0 400 500" className="absolute inset-0 size-full" fill="none">
          <g className="origin-[62%_42%] animate-spin-slow" style={{ transformBox: 'view-box' }}>
            <circle cx="248" cy="210" r="150" stroke="var(--gold)" strokeOpacity="0.45" strokeWidth="0.75" strokeDasharray="2 6" />
          </g>
          <circle cx="248" cy="210" r="96" stroke="var(--ivory)" strokeOpacity="0.18" strokeWidth="0.75" />
          <circle cx="248" cy="210" r="40" stroke="var(--gold)" strokeOpacity="0.7" strokeWidth="0.75" />
          <circle cx="248" cy="210" r="3" fill="var(--gold)" />
          <line x1="0" y1="210" x2="400" y2="210" stroke="var(--ivory)" strokeOpacity="0.12" strokeWidth="0.75" />
          <line x1="248" y1="0" x2="248" y2="500" stroke="var(--ivory)" strokeOpacity="0.12" strokeWidth="0.75" />
        </svg>
        <div className="absolute inset-x-6 bottom-6 flex items-end justify-between text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-ivory/60 md:inset-x-8 md:bottom-8">
          <span>Nizan / Tech</span>
          <span>06 — Studio</span>
        </div>
      </div>
    </ImageReveal>
  )
}
