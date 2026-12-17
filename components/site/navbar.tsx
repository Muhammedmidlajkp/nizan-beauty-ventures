'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { nav, navCta, contact } from '@/lib/content'
import { cn } from '@/lib/utils'
import { EASE } from './motion'
import { PrimaryButton } from './links'
import { useLenis } from './smooth-scroll'

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <a href="#top" onClick={onClick} className="flex flex-col items-start leading-none" aria-label="Nizan Beauty Ventures, back to top">
      <span className="font-serif text-2xl font-normal tracking-[0.28em] md:text-[1.7rem]">NIZAN</span>
      <span className="mt-1 text-[0.6rem] font-semibold tracking-[0.42em]">BEAUTY VENTURES</span>
    </a>
  )
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const lenis = useLenis()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (open) {
      lenis?.stop()
      document.documentElement.style.overflow = 'hidden'
    } else {
      lenis?.start()
      document.documentElement.style.overflow = ''
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, lenis])

  const solid = scrolled || open
  const close = () => setOpen(false)

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-700',
          solid ? 'border-border bg-background text-foreground' : 'border-transparent bg-transparent text-ivory',
        )}
      >
        <div className="shell grid h-20 grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr] md:h-24">
          <Wordmark onClick={close} />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-10">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-xs font-semibold uppercase tracking-[0.22em] transition-colors duration-500 hover:text-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-end gap-4">
            <PrimaryButton
              href={navCta.href}
              variant={solid ? 'ink' : 'ivory'}
              className="hidden px-6 py-3.5 md:inline-flex"
            >
              {navCta.label}
            </PrimaryButton>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex size-11 items-center justify-center lg:hidden"
            >
              <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
              {open ? <X strokeWidth={1} className="size-6" /> : <Menu strokeWidth={1} className="size-6" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            data-lenis-prevent
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-background pt-28 text-foreground lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <nav aria-label="Mobile" className="shell flex-1">
              <ul className="flex flex-col border-t border-border">
                {nav.map((item, i) => (
                  <li key={item.href} className="overflow-hidden border-b border-border">
                    <motion.a
                      href={item.href}
                      onClick={close}
                      className="flex items-baseline justify-between py-5 font-serif text-5xl font-light transition-colors hover:text-gold-deep"
                      initial={{ y: '100%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.9, ease: EASE, delay: 0.1 + i * 0.08 }}
                    >
                      {item.label}
                      <span className="font-sans text-xs tracking-[0.2em] text-gold-deep">0{i + 1}</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="shell flex flex-col gap-6 py-10">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {contact.studio.address.join(', ')}
                <br />
                {contact.studio.hours}
              </p>
              <PrimaryButton href={navCta.href} className="w-full">
                {navCta.label}
              </PrimaryButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
