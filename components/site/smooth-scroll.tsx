'use client'

import { createContext, useContext, useEffect, useRef, type MutableRefObject, type ReactNode } from 'react'
import type Lenis from 'lenis'
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'

// Context carries a stable ref (not state): consumers read `.current` when they need it.
const LenisContext = createContext<MutableRefObject<Lenis | null>>({ current: null })

export const useLenis = () => useContext(LenisContext)

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenis = useRef<Lenis | null>(null)

  useEffect(() => {
    // Smooth scrolling only for mouse/trackpad users who have not asked for reduced motion.
    // Touch devices keep native momentum scrolling (better feel, less main-thread work).
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return
    // Loaded on demand so phones (which never use it) do not download or parse it before first paint.
    let cancelled = false
    let instance: Lenis | null = null
    import('lenis').then(({ default: LenisClass }) => {
      if (cancelled) return
      instance = new LenisClass({
        duration: 1.1,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        anchors: true,
        autoRaf: true,
      })
      lenis.current = instance
    })
    return () => {
      cancelled = true
      instance?.destroy()
      lenis.current = null
    }
  }, [])

  return (
    <LenisContext.Provider value={lenis}>
      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </LazyMotion>
    </LenisContext.Provider>
  )
}
