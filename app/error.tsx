'use client'

import { MessageCircle } from 'lucide-react'
import { errorPage as copy, navWhatsapp } from '@/lib/content'
import { PrimaryButton } from '@/components/site/links'

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="flex min-h-svh items-center bg-ink text-ivory [--eyebrow:var(--color-gold)]">
      <div className="shell py-24">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1 className="mt-6 max-w-3xl font-serif text-[clamp(2.5rem,7vw,5.5rem)] font-light leading-[1] tracking-[-0.02em] text-balance">
          {copy.heading}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/85 text-pretty md:text-lg">{copy.body}</p>
        <div className="mt-10 flex flex-col items-stretch gap-4 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-12 items-center justify-center rounded-(--radius-brand) bg-ivory px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-colors duration-(--dur-slow) hover:bg-gold"
          >
            {copy.retry}
          </button>
          <PrimaryButton href={navWhatsapp.href} variant="outline-light" icon={<MessageCircle aria-hidden="true" strokeWidth={1.25} className="size-4" />}>
            {navWhatsapp.label}
          </PrimaryButton>
        </div>
      </div>
    </main>
  )
}
