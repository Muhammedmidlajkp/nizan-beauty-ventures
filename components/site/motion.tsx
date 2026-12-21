'use client'

import { useEffect, useRef, useSyncExternalStore, type ElementType, type ReactNode } from 'react'
import { animate, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import * as m from 'framer-motion/m'
import { cn } from '@/lib/utils'

export const EASE = [0.22, 1, 0.36, 1] as const

export function Reveal({
  children,
  className,
  delay = 0,
  y = 14,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.5, ease: EASE, delay }}
    >
      {children}
    </m.div>
  )
}

/**
 * Masked line-by-line reveal.
 * - `onMount` (above the fold, e.g. the hero h1): a CSS animation, so the text animates from first paint
 *   and never waits for hydration; `prefers-reduced-motion` turns it off in globals.css.
 * - otherwise: revealed on scroll with framer-motion, skipped entirely for reduced-motion users.
 */
export function RevealLines({
  lines,
  as: Tag = 'h2',
  className,
  delay = 0,
  onMount = false,
  id,
}: {
  lines: string[]
  as?: ElementType
  className?: string
  delay?: number
  onMount?: boolean
  id?: string
}) {
  const reduce = useReducedMotion()
  // Observe the heading, not each masked line: a line that wraps onto two rows (narrow phones, text zoom)
  // starts fully clipped by its own mask, so IntersectionObserver would never report it and it stayed hidden.
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  return (
    <Tag ref={ref} id={id} className={className}>
      {lines.map((line, i) => (
        // The mask is taller than the line box so descenders (y, g, p) are never clipped
        <span key={i} className="block overflow-hidden pb-[0.2em] -mb-[0.2em]">
          {onMount ? (
            <span className="block animate-line-up" style={{ animationDelay: `${delay + i * 0.1}s` }}>
              {line}{' '}
            </span>
          ) : (
            <m.span
              className="block"
              initial={reduce ? false : { y: '115%' }}
              animate={inView ? { y: '0%' } : undefined}
              transition={{ duration: 0.9, ease: EASE, delay: delay + i * 0.1 }}
            >
              {line}{' '}
            </m.span>
          )}
        </span>
      ))}
    </Tag>
  )
}

export function ImageReveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion()
  // Observe the unclipped outer frame: a target hidden by its own clip-path is not reliably
  // reported by IntersectionObserver after an instant scroll jump (e.g. scroll restoration).
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const shown = Boolean(reduce) || inView
  return (
    <div ref={ref} className={cn('relative overflow-hidden', className)}>
      <m.div
        className="absolute inset-0"
        initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={shown ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
        transition={{ duration: 1, ease: EASE }}
      >
        <m.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.06 }}
          animate={shown ? { scale: 1 } : undefined}
          transition={{ duration: 1.4, ease: EASE }}
        >
          {children}
        </m.div>
      </m.div>
    </div>
  )
}

// Parallax only with a fine pointer (mouse/trackpad): on touch screens scroll-linked motion
// competes with the finger and costs frames on mid-range phones (D3 motion reduction).
const FINE = '(pointer: fine)'
const subscribeFine = (cb: () => void) => {
  const mq = window.matchMedia(FINE)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
const useFinePointer = () =>
  useSyncExternalStore(subscribeFine, () => window.matchMedia(FINE).matches, () => false)

export function Parallax({
  children,
  amount = 8,
  className,
}: {
  children: ReactNode
  amount?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const fine = useFinePointer()
  const reduce = useReducedMotion() || !fine
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`])

  return (
    <div ref={ref} className={cn('absolute inset-0 overflow-hidden', className)}>
      <m.div style={{ y: reduce ? 0 : y }} className="absolute inset-x-0 -top-[10%] -bottom-[10%]">
        {children}
      </m.div>
    </div>
  )
}

export function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const reduce = useReducedMotion()
  const fmt = (n: number) => `${Math.round(n).toLocaleString('en-IN')}${suffix}`

  // The final value is rendered by default (visible without JS / with reduced motion);
  // the count-up writes straight to the DOM so React does not re-render every frame.
  useEffect(() => {
    if (!inView || reduce || !textRef.current) return
    const node = textRef.current
    const controls = animate(0, to, {
      duration: 1.8,
      ease: EASE,
      onUpdate: (n) => {
        node.textContent = fmt(n)
      },
    })
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, to, suffix])

  return (
    <span ref={ref}>
      <span className="sr-only">{fmt(to)}</span>
      <span ref={textRef} aria-hidden="true">
        {fmt(to)}
      </span>
    </span>
  )
}
