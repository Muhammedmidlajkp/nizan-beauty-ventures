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

type Shot = { src: string; alt: string }

/** Nizan Tech: its real website in a browser window (with the phone version), then the products it has built. */
export function TechVisual({
  work,
  desktop,
  mobile,
}: {
  work: { name: string; description: string; icon: WorkIcon }[]
  desktop: Shot
  mobile: Shot
}) {
  const reduce = useReducedMotion()
  return (
    <Reveal className="relative overflow-hidden rounded-md border border-(--tech-blue)/25 bg-(--tech-navy-deep) px-2.5 py-6 sm:px-8 sm:py-8 md:px-5 md:py-12 xl:px-10">
      <div aria-hidden="true" className="absolute inset-0 tech-grid opacity-50" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_0%,color-mix(in_oklab,var(--tech-blue)_30%,transparent)_0%,transparent_60%)]"
      />

      {/* Browser window with the live site, phone version in front */}
      <div className="relative pb-8 sm:pb-10">
        <div className="overflow-hidden rounded-xl border border-ivory/12 bg-(--tech-navy-deep) shadow-[0_40px_80px_-30px_rgb(0_8_30/0.9)]">
          <div aria-hidden="true" className="flex items-center gap-3 border-b border-ivory/10 bg-ivory/[0.04] px-4 py-3">
            <span className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-ivory/20" />
              <span className="size-2.5 rounded-full bg-ivory/20" />
              <span className="size-2.5 rounded-full bg-(--tech-blue)" />
            </span>
            <span className="mx-auto rounded-full bg-ivory/[0.07] px-4 py-1 text-[0.7rem] tracking-wide text-ivory/70">
              {ui.techWindowUrl}
            </span>
            <span className="w-[42px]" />
          </div>
          <div className="relative aspect-[16/10]">
            <Image src={desktop.src} alt={desktop.alt} fill sizes="(min-width: 1280px) 600px, 92vw" className="object-cover object-top" />
          </div>
        </div>

        <m.div
          className="absolute bottom-0 right-3 w-[24%] max-w-[140px] sm:right-6"
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 7, ease: 'easeInOut', repeat: Infinity }}
        >
          <div className="aspect-[9/19] rounded-[1.4rem] bg-[#05080f] p-1 shadow-[0_25px_50px_-12px_rgb(0_8_30/0.95)] ring-1 ring-ivory/15 sm:p-1.5">
            <div className="relative h-full overflow-hidden rounded-[1.15rem]">
              <Image src={mobile.src} alt={mobile.alt} fill sizes="140px" className="object-cover object-top" />
            </div>
          </div>
        </m.div>
      </div>

      {/* Products built by Nizan Tech */}
      <div className="relative mt-6 sm:mt-8">
        <p className="eyebrow">{ui.techWindowLabel}</p>
        <ol className="mt-4 flex flex-col gap-2">
          {work.map((w) => {
            const Icon = workIcons[w.icon]
            return (
              <li
                key={w.name}
                className="flex items-center gap-3 rounded-lg border border-ivory/10 bg-ivory/[0.04] px-3 py-3 transition-colors duration-(--dur-slow) hover:border-(--tech-blue)/60 hover:bg-(--tech-blue)/10 sm:gap-3.5 sm:px-3.5"
              >
                <span
                  aria-hidden="true"
                  className="flex size-9 shrink-0 items-center justify-center rounded-md bg-(--tech-blue)/15 text-(--tech-blue-light) ring-1 ring-(--tech-blue)/35 sm:size-10"
                >
                  <Icon strokeWidth={1.4} className="size-[18px]" />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="font-serif text-lg leading-tight text-ivory [overflow-wrap:normal]">{w.name}</span>
                  <span className="text-[0.8125rem] leading-snug text-ivory/70 [overflow-wrap:normal]">{w.description}</span>
                </span>
              </li>
            )
          })}
        </ol>
      </div>
    </Reveal>
  )
}
