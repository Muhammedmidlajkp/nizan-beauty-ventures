import type { ReactNode } from 'react'
import Link from 'next/link'
import { contact, hasHref, ui } from '@/lib/content'
import { Reveal } from './motion'
import { externalProps, NewTabHint } from './links'

const EMAIL = /^([^\s@]+)(@[^\s@]+)$/

/** A long email may wrap before its "@" instead of mid-word (4-column footer at 1024px). */
function breakable(children: ReactNode) {
  const match = typeof children === 'string' ? EMAIL.exec(children) : null
  if (!match) return children
  return (
    <>
      {match[1]}
      <wbr />
      {match[2]}
    </>
  )
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      {...externalProps(href)}
      className="inline-flex min-h-11 items-center text-sm leading-relaxed text-ivory/90 underline-offset-4 transition-colors duration-(--dur-slow) hover:text-gold hover:underline"
    >
      {breakable(children)}
      <NewTabHint href={href} />
    </a>
  )
}

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-5">
      <h3 className="eyebrow">{title}</h3>
      {children}
    </div>
  )
}

type Group = { brand: string; links: { label: string; href?: string }[] }

function Groups({ groups }: { groups: Group[] }) {
  return (
    <div className="flex flex-col gap-6">
      {groups
        .map((g) => ({ ...g, links: g.links.filter(hasHref) }))
        .filter((g) => g.links.length > 0)
        .map((g) => (
          <div key={g.brand} className="flex flex-col">
            <p className="font-serif text-xl">{g.brand}</p>
            {g.links.map((l) => (
              <FooterLink key={l.label} href={l.href}>
                {l.label}
              </FooterLink>
            ))}
          </div>
        ))}
    </div>
  )
}

export function Footer() {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-(--header-h) overflow-hidden bg-ink pt-24 pb-[env(safe-area-inset-bottom)] text-ivory md:pt-32 max-lg:pb-[calc(5.5rem+env(safe-area-inset-bottom))] max-lg:short:pb-[env(safe-area-inset-bottom)] [--eyebrow:var(--color-gold)]"
    >
      <div className="shell">
        <Reveal>
          <p className="eyebrow">{contact.eyebrow}</p>
          <h2
            id="contact-heading"
            className="mt-6 max-w-3xl font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[1] tracking-[-0.02em] text-balance"
          >
            {contact.heading}
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-[minmax(0,1fr)] gap-12 border-t border-ivory/15 pt-12 md:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-[repeat(4,minmax(0,1fr))] lg:gap-10">
          <Column title={contact.studio.title}>
            <address className="text-sm not-italic leading-relaxed text-ivory/90">
              {contact.studio.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="text-sm leading-relaxed text-ivory/75">
              <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-ivory/70">{ui.hoursLabel}</span>
              {contact.studio.hours}
            </p>
            <a
              href={contact.studio.maps.href}
              {...externalProps(contact.studio.maps.href)}
              className="inline-flex min-h-11 items-center text-sm text-ivory underline decoration-ivory/40 underline-offset-4 hover:decoration-gold"
            >
              {contact.studio.maps.label}
              <NewTabHint href={contact.studio.maps.href} />
            </a>
          </Column>
          <Column title={contact.bookings.title}>
            <Groups groups={contact.bookings.groups} />
          </Column>
          <Column title={contact.tech.title}>
            <Groups groups={contact.tech.groups} />
          </Column>
          <Column title={contact.social.title}>
            <ul className="flex flex-col">
              {contact.social.links.filter(hasHref).map((l) => (
                <li key={l.label}>
                  <FooterLink href={l.href}>{l.label}</FooterLink>
                </li>
              ))}
            </ul>
          </Column>
        </div>
      </div>

      <p
        aria-hidden="true"
        data-word="NIZAN"
        // Pure decoration, drawn as generated content: a solid low-contrast fill (a text stroke drew
        // the font's inner contours, F-51) that is not text for assistive tech or contrast checks
        className="mt-20 select-none text-center font-serif text-[27vw] font-light leading-[0.8] tracking-[-0.02em] text-ivory/[0.07] before:content-[attr(data-word)] md:mt-28"
      />

      <div className="shell mt-10 border-t border-ivory/15 py-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-ivory/75">
            © {new Date().getFullYear()} {contact.legal}
          </p>
          <Link href="/privacy" className="inline-flex min-h-11 min-w-11 items-center text-xs text-ivory/75 underline decoration-ivory/30 underline-offset-4 hover:text-ivory">
            {ui.privacyLink}
          </Link>
        </div>
      </div>
    </footer>
  )
}
