import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Reveal, RevealLines } from './motion'

/** Shared section wrapper: consistent id, labelling, vertical rhythm and anchor offset. */
export function Section({
  id,
  labelledBy,
  className,
  style,
  children,
}: {
  id?: string
  labelledBy: string
  className?: string
  style?: CSSProperties
  children: ReactNode
}) {
  return (
    <section id={id} style={style} aria-labelledby={labelledBy} className={cn('section-y scroll-mt-(--header-h)', className)}>
      {children}
    </section>
  )
}

/** Eyebrow + large display heading (a real, visible heading element). */
export function SectionHeading({
  id,
  eyebrow,
  lines,
  className,
}: {
  id: string
  eyebrow: string
  lines: string[]
  className?: string
}) {
  return (
    <>
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
      </Reveal>
      <RevealLines
        id={id}
        as="h2"
        lines={lines}
        className={cn(
          'mt-6 font-serif text-[clamp(2.75rem,6vw,5.75rem)] font-light leading-[0.95] tracking-[-0.02em] text-balance',
          className,
        )}
      />
    </>
  )
}
