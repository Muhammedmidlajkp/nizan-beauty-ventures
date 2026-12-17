import type { ReactNode } from 'react'
import { contact } from '@/lib/content'
import { Reveal } from './motion'

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="text-sm leading-relaxed text-ivory/85 underline-offset-4 transition-colors duration-500 hover:text-gold hover:underline"
    >
      {children}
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

function Groups({ groups }: { groups: { brand: string; links: { label: string; href: string }[] }[] }) {
  return (
    <div className="flex flex-col gap-6">
      {groups.map((g) => (
        <div key={g.brand} className="flex flex-col gap-1">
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
    <footer id="contact" className="overflow-hidden bg-ink pt-24 text-ivory md:pt-32 [--eyebrow:var(--color-gold)]">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">{contact.eyebrow}</p>
          <h2 className="mt-6 max-w-3xl font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[1] tracking-[-0.02em] text-balance">
            {contact.heading}
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 border-t border-ivory/15 pt-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <Column title={contact.studio.title}>
            <address className="text-sm not-italic leading-relaxed text-ivory/85">
              {contact.studio.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="text-sm leading-relaxed text-ivory/65">
              <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-ivory/60">Hours</span>
              {contact.studio.hours}
            </p>
          </Column>
          <Column title={contact.bookings.title}>
            <Groups groups={contact.bookings.groups} />
          </Column>
          <Column title={contact.tech.title}>
            <Groups groups={contact.tech.groups} />
          </Column>
          <Column title={contact.social.title}>
            <ul className="flex flex-col gap-1">
              {contact.social.links.map((l) => (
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
        className="mt-20 select-none text-center font-serif text-[27vw] font-light leading-[0.8] tracking-[-0.02em] [--outline:color-mix(in_oklab,var(--ivory)_30%,transparent)] text-outline md:mt-28"
      >
        NIZAN
      </p>

      <div className="shell mt-10 border-t border-ivory/15 py-8">
        <p className="text-xs leading-relaxed text-ivory/60">{contact.legal}</p>
      </div>
    </footer>
  )
}
