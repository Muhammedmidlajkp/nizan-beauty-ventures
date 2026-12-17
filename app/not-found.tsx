import type { Metadata } from 'next'
import { MessageCircle } from 'lucide-react'
import { notFound as copy, site, navWhatsapp } from '@/lib/content'
import { PrimaryButton } from '@/components/site/links'

export const metadata: Metadata = { title: `Page not found | ${site.name}`, robots: { index: false } }

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-svh items-center bg-ink text-ivory [--eyebrow:var(--color-gold)]">
      <div className="shell py-24">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1 className="mt-6 max-w-3xl font-serif text-[clamp(2.5rem,7vw,5.5rem)] font-light leading-[1] tracking-[-0.02em] text-balance">
          {copy.heading}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/85 text-pretty md:text-lg">{copy.body}</p>
        <div className="mt-10 flex flex-col items-stretch gap-4 sm:flex-row">
          <PrimaryButton href="/" variant="ivory">{copy.home}</PrimaryButton>
          <PrimaryButton href={navWhatsapp.href} variant="outline-light" icon={<MessageCircle aria-hidden="true" strokeWidth={1.25} className="size-4" />}>
            {navWhatsapp.label}
          </PrimaryButton>
        </div>
      </div>
    </main>
  )
}
