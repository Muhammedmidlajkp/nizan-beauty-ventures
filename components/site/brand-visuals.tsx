'use client'

import { useReducedMotion } from 'framer-motion'
import * as m from 'framer-motion/m'
import Image from 'next/image'
import { CalendarHeart, LayoutGrid, ScanFace, Timer, Truck, type LucideIcon } from 'lucide-react'
import { ui, type WorkIcon } from '@/lib/content'
import { ImageReveal, Reveal } from './motion'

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

const workIcons: Record<WorkIcon, LucideIcon> = {
  fleet: Truck,
  timebox: Timer,
  booking: CalendarHeart,
  erp: LayoutGrid,
  face: ScanFace,
}

/** Nizan Tech: a "studio" browser window showcasing the products the agency has built. */
export function TechVisual({ work }: { work: { name: string; description: string; icon: WorkIcon }[] }) {
  return (
    <Reveal className="relative overflow-hidden rounded-[2px] border border-ivory/10 bg-ink px-2.5 py-6 sm:px-8 sm:py-8 md:px-5 md:py-12 xl:px-10">
      <div aria-hidden="true" className="absolute inset-0 tech-grid opacity-60" />
      <div aria-hidden="true" className="absolute inset-0 tech-glow" />

      <div className="relative overflow-hidden rounded-xl border border-ivory/12 bg-[color-mix(in_oklab,var(--ink)_94%,var(--ivory))] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]">
        <div aria-hidden="true" className="flex items-center gap-3 border-b border-ivory/10 px-4 py-3">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-ivory/20" />
            <span className="size-2.5 rounded-full bg-ivory/20" />
            <span className="size-2.5 rounded-full bg-gold/70" />
          </span>
          <span className="mx-auto rounded-full bg-ivory/[0.06] px-4 py-1 text-[0.7rem] tracking-wide text-ivory/60">
            {ui.techWindowUrl}
          </span>
          <span className="w-[42px]" />
        </div>

        <div className="p-3 sm:p-6">
          <p className="eyebrow">{ui.techWindowLabel}</p>
          <ol className="mt-4 flex flex-col gap-2">
            {work.map((w) => {
              const Icon = workIcons[w.icon]
              return (
                <li
                  key={w.name}
                  className="flex items-center gap-3 rounded-lg border border-ivory/10 bg-ivory/[0.03] px-3 py-3 sm:gap-3.5 sm:px-3.5"
                >
                  <span aria-hidden="true" className="flex size-9 shrink-0 items-center sm:size-10 justify-center rounded-md bg-gold/12 text-gold ring-1 ring-gold/25">
                    <Icon strokeWidth={1.4} className="size-[18px]" />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="font-serif text-lg leading-tight text-ivory [overflow-wrap:normal]">{w.name}</span>
                    <span className="text-[0.8125rem] leading-snug text-ivory/65 [overflow-wrap:normal]">{w.description}</span>
                  </span>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </Reveal>
  )
}
