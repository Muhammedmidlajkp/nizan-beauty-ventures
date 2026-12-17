'use client'

import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react'
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { cn } from '@/lib/utils'

export const EASE = [0.22, 1, 0.36, 1] as const

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

export function RevealLines({
  lines,
  as: Tag = 'h2',
  className,
  delay = 0,
  onMount = false,
}: {
  lines: string[]
  as?: ElementType
  className?: string
  delay?: number
  onMount?: boolean
}) {
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block"
            initial={{ y: '110%' }}
            {...(onMount
              ? { animate: { y: '0%' } }
              : { whileInView: { y: '0%' }, viewport: { once: true, margin: '-10% 0px' } })}
            transition={{ duration: 1.15, ease: EASE, delay: delay + i * 0.12 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

export function ImageReveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <div className={cn('relative overflow-hidden', className)}>
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        viewport={{ once: true, margin: '-15% 0px' }}
        transition={{ duration: 1.2, ease: EASE }}
      >
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.08 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: '-15% 0px' }}
          transition={{ duration: 1.8, ease: EASE }}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  )
}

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
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`])

  return (
    <div ref={ref} className={cn('absolute inset-0 overflow-hidden', className)}>
      <motion.div style={{ y: reduce ? 0 : y }} className="absolute inset-x-0 -top-[10%] -bottom-[10%]">
        {children}
      </motion.div>
    </div>
  )
}

export function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setValue(to)
      return
    }
    const controls = animate(0, to, {
      duration: 2.2,
      ease: EASE,
      onUpdate: (n) => setValue(Math.round(n)),
    })
    return () => controls.stop()
  }, [inView, reduce, to])

  const final = `${to.toLocaleString('en-IN')}${suffix}`
  return (
    <span ref={ref} aria-label={final}>
      <span aria-hidden="true">
        {value.toLocaleString('en-IN')}
        {suffix}
      </span>
    </span>
  )
}
