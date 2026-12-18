'use client'

import { useReducedMotion } from 'framer-motion'
import * as m from 'framer-motion/m'
import Image from 'next/image'
import { ImageReveal } from './motion'

export function WedeazyPhone({ screen }: { screen: { src: string; alt: string } }) {
  const reduce = useReducedMotion()
  return (
    <ImageReveal className="aspect-[4/5] w-full bg-(--wedeazy-rose)">
      <div className="absolute inset-0 flex items-center justify-center wedeazy-bg">
        <span
          aria-hidden="true"
          className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-serif text-[9rem] font-light italic leading-none [--outline:color-mix(in_oklab,var(--ivory)_35%,transparent)] text-outline md:text-[12rem]"
        >
          Wedeazy
        </span>
        <m.div
          className="relative w-[58%] max-w-[290px]"
          animate={reduce ? undefined : { y: [0, -14, 0] }}
          transition={{ duration: 7, ease: 'easeInOut', repeat: Infinity }}
        >
          <div className="aspect-[9/19] rounded-[2.6rem] bg-ink p-2 shadow-[0_30px_60px_-15px_rgb(60_8_28/0.6)]">
            <div className="relative h-full overflow-hidden rounded-[2.15rem] bg-ink">
              <Image src={screen.src} alt={screen.alt} fill sizes="290px" className="object-cover object-top" />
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
