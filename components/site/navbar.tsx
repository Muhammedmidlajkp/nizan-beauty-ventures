'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import * as m from 'framer-motion/m'
import { MessageCircle, Menu, X } from 'lucide-react'
import { nav, navCta, navWhatsapp, contact, ui } from '@/lib/content'
import { cn } from '@/lib/utils'
import { EASE } from './motion'
import { PrimaryButton } from './links'
import { useLenis } from './smooth-scroll'

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <a href="#top" onClick={onClick} className="flex min-h-11 flex-col items-start justify-center leading-none">
      {/* Logotype: fixed px sizes so it keeps its proportions under text zoom (logos are exempt from WCAG 1.4.4) */}
      <span className="font-serif text-[24px] font-normal tracking-[0.28em] md:text-[27px]">NIZAN</span>
      <span className="mt-1 text-[10px] font-semibold tracking-[0.42em]">BEAUTY VENTURES</span>
      {/* Says where the link goes; visible text stays the start of the name (label-in-name) */}
      <span className="sr-only">, {ui.homeSuffix}</span>
    </a>
  )
}

const FOCUSABLE = 'a[href], button:not([disabled])'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const lenisRef = useLenis()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const close = useCallback(() => setOpen(false), [])

  // Header style on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Active section highlight
  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1))
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el))
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    els.forEach((el) => io.observe(el))
    const top = () => window.scrollY < 200 && setActive(null)
    window.addEventListener('scroll', top, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', top)
    }
  }, [])

  // Menu: scroll lock, inert background, focus management and trap, Escape
  useEffect(() => {
    if (!open) return
    const toggle = toggleRef.current
    const background = document.querySelectorAll<HTMLElement>('main, footer, [data-sticky-cta]')
    const lenis = lenisRef.current
    lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    background.forEach((el) => (el.inert = true))
    menuRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        return
      }
      if (e.key !== 'Tab') return
      const items = [toggle, ...(menuRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])].filter(
        (el): el is HTMLElement => Boolean(el),
      )
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      const current = document.activeElement
      if (e.shiftKey && (current === first || !items.includes(current as HTMLElement))) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && current === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lenis?.start()
      document.documentElement.style.overflow = ''
      background.forEach((el) => (el.inert = false))
      toggle?.focus({ preventScroll: true })
    }
  }, [open, lenisRef])

  // Close the menu if the viewport grows past the mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 64rem)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const solid = scrolled || open

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b pt-[env(safe-area-inset-top)] transition-colors duration-(--dur-slow)',
          solid ? 'border-border bg-background text-foreground' : 'border-transparent bg-transparent text-ivory',
        )}
      >
        <div className="shell grid h-20 grid-cols-[minmax(0,1fr)_auto] items-center md:h-24 lg:grid-cols-[1fr_auto_1fr] short:h-16">
          <Wordmark onClick={close} />

          <nav aria-label={ui.primaryNavLabel} className="hidden lg:block">
            <ul className="flex items-center gap-10">
              {nav.map((item) => {
                const current = active === item.href.slice(1)
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={current ? 'location' : undefined}
                      className={cn(
                        'inline-flex min-h-11 items-center border-b border-transparent text-xs font-semibold uppercase tracking-[0.22em] transition-colors duration-(--dur-slow) hover:text-gold-deep',
                        solid ? 'hover:text-gold-deep' : 'hover:text-gold',
                        current && 'border-current',
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center justify-end gap-3">
            <PrimaryButton
              href={navCta.href}
              variant={solid ? 'ink' : 'ivory'}
              className="hidden min-h-11 px-6 py-3 md:inline-flex"
            >
              {navCta.label}
            </PrimaryButton>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex size-11 items-center justify-center lg:hidden"
            >
              <span className="sr-only">{open ? ui.menuClose : ui.menuOpen}</span>
              {open ? <X aria-hidden="true" strokeWidth={1.25} className="size-6" /> : <Menu aria-hidden="true" strokeWidth={1.25} className="size-6" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={ui.menuDialogLabel}
            data-lenis-prevent
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-background pt-[calc(var(--header-h)+1.5rem)] text-foreground lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <nav aria-label={ui.mobileNavLabel} className="shell flex-1">
              <ul className="flex flex-col border-t border-border">
                {nav.map((item, i) => (
                  <li key={item.href} className="overflow-hidden border-b border-border">
                    <m.a
                      href={item.href}
                      onClick={close}
                      aria-current={active === item.href.slice(1) ? 'location' : undefined}
                      className="flex items-baseline justify-between py-[clamp(0.75rem,2.4svh,1.25rem)] font-serif text-[clamp(2.25rem,6svh,3rem)] leading-none font-light transition-colors hover:text-gold-deep focus-visible:outline-offset-[-4px] focus-visible:shadow-none"
                      initial={{ y: '100%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.6, ease: EASE, delay: 0.05 + i * 0.06 }}
                    >
                      {item.label}
                      <span aria-hidden="true" className="font-sans text-xs tracking-[0.2em] text-gold-deep">
                        0{i + 1}
                      </span>
                    </m.a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="shell flex flex-col gap-4 py-8 pb-[max(2rem,env(safe-area-inset-bottom))]">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {contact.studio.address.join(', ')}
                <br />
                {contact.studio.hours}
              </p>
              <PrimaryButton href={navCta.href} onClick={close} className="w-full">
                {navCta.label}
              </PrimaryButton>
              <PrimaryButton
                href={navWhatsapp.href}
                onClick={close}
                variant="whatsapp"
                className="w-full"
                icon={<MessageCircle aria-hidden="true" strokeWidth={1.25} className="size-4" />}
              >
                {navWhatsapp.label}
              </PrimaryButton>
              <button
                type="button"
                onClick={close}
                className="mx-auto inline-flex min-h-11 items-center gap-2 px-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground"
              >
                <X aria-hidden="true" strokeWidth={1.25} className="size-4" />
                {ui.menuClose}
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
