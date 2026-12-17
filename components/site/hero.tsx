'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { hero } from '@/lib/content'
import { EASE, RevealLines } from './motion'
import { PrimaryButton, TextLink } from './links'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  return (
    <section
      ref={ref}
      id="top"
      aria-label="Introduction"
      className="relative isolate flex min-h-[640px] items-end overflow-hidden bg-ink text-ivory h-[100svh] [--eyebrow:var(--color-gold)]"
    >
      <motion.div style={{ y: reduce ? 0 : y }} className="absolute inset-0 -z-10">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.6, ease: EASE }}
        >
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_center]"
          />
        </motion.div>
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-ink/40 to-ink/0" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-ink/85 to-ink/0" />

      <div className="shell pb-20 md:pb-28">
        <div className="max-w-4xl">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
          >
            {hero.eyebrow}
          </motion.p>
          <RevealLines
            as="h1"
            onMount
            delay={0.35}
            lines={hero.headline}
            className="mt-6 font-serif text-[clamp(2.9rem,8.4vw,7.5rem)] font-light leading-[0.95] tracking-[-0.02em] text-balance"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 1 }}
            className="mt-8 flex flex-col gap-10 md:mt-10"
          >
            <p className="max-w-xl text-base leading-relaxed text-ivory/80 md:text-lg text-pretty">{hero.subheading}</p>
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
              <PrimaryButton href={hero.primary.href} variant="ivory">
                {hero.primary.label}
              </PrimaryButton>
              <TextLink href={hero.secondary.href} tone="light">
                {hero.secondary.label}
              </TextLink>
            </div>
          </motion.div>
        </div>
      </div>

      <div aria-hidden="true" className="absolute bottom-8 right-6 hidden flex-col items-center gap-3 md:right-10 md:flex lg:right-16">
        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-ivory/70 [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="relative h-16 w-px overflow-hidden bg-ivory/20">
          <span className="absolute inset-0 animate-scroll-line bg-gold" />
        </span>
      </div>
    </section>
  )
}
