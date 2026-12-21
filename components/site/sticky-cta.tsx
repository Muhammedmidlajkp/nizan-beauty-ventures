'use client'

import { useEffect, useState } from 'react'
import { CalendarCheck, MessageCircle } from 'lucide-react'
import { navCta, navWhatsapp, ui } from '@/lib/content'
import { cn } from '@/lib/utils'
import { externalProps, NewTabHint } from './links'

/**
 * Persistent conversion bar. Phones/tablets: full-width bottom bar with both actions.
 * Desktop: a single floating WhatsApp pill. Appears after the hero's own buttons have scrolled away.
 */
export function StickyCta() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const base =
    'inline-flex min-h-12 min-w-0 items-center justify-center gap-2 rounded-(--radius-brand) px-2 text-center [overflow-wrap:anywhere] text-[0.7rem] font-semibold uppercase leading-tight tracking-[0.1em] sm:px-4 sm:text-xs sm:tracking-[0.16em] transition-colors duration-(--dur-slow)'

  return (
    <div
      data-sticky-cta
      role="region"
      aria-label={ui.stickyLabel}
      className={cn(
        // short:hidden: on landscape phones the bar would cover a large share of the screen (MR-02); the header and hero still offer both actions
        'fixed inset-x-0 bottom-0 z-30 flex gap-3 border-t border-border bg-background pt-3 pr-[max(1rem,env(safe-area-inset-right))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] shadow-(--shadow-bar) transition-[transform,opacity] duration-(--dur-slow) ease-(--ease-brand) lg:inset-x-auto lg:bottom-6 lg:right-6 lg:rounded-full lg:border lg:p-0 lg:shadow-lg short:hidden',
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0 lg:translate-y-4',
      )}
      inert={!show}
    >
      <a href={navWhatsapp.href} {...externalProps(navWhatsapp.href)} className={cn(base, 'flex-1 bg-maroon text-ivory hover:bg-gold hover:text-ink lg:size-14 lg:flex-none lg:rounded-full lg:p-0')}>
        <MessageCircle aria-hidden="true" strokeWidth={1.25} className="size-4" />
        <span aria-hidden="true" className="lg:hidden">{ui.whatsappShort}</span>
        <span className="sr-only">{ui.whatsappAria}</span>
        <NewTabHint href={navWhatsapp.href} />
      </a>
      <a href={navCta.href} {...externalProps(navCta.href)} className={cn(base, 'flex-1 bg-ink text-ivory hover:bg-gold hover:text-ink lg:hidden')}>
        <CalendarCheck aria-hidden="true" strokeWidth={1.25} className="size-4" />
        {navCta.label}
        <NewTabHint href={navCta.href} />
      </a>
    </div>
  )
}
