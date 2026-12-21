import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { privacy, site } from '@/lib/content'

export const metadata: Metadata = {
  title: `${privacy.title} | ${site.name}`,
  description: privacy.intro,
  alternates: { canonical: '/privacy' },
}

// Plain, factual description of the site's data handling. Text lives in lib/content.ts (needs owner / legal review).
export default function PrivacyPage() {
  return (
    <main id="main" className="min-h-svh bg-background text-foreground">
      <div className="shell max-w-3xl py-16 md:py-24">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft aria-hidden="true" strokeWidth={1.25} className="size-4" />
          {privacy.back}
        </Link>

        <h1 className="mt-10 font-serif text-[clamp(2.5rem,6vw,4.5rem)] font-light leading-[1] tracking-[-0.02em]">{privacy.title}</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Last updated <time dateTime={privacy.updatedIso}>{privacy.updated}</time>
        </p>
        <p className="mt-8 text-base leading-relaxed text-pretty md:text-lg">{privacy.intro}</p>

        {privacy.sections.map((section) => (
          <section key={section.heading} className="mt-12">
            <h2 className="font-serif text-2xl font-light md:text-3xl">{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <p className="mt-6">
          <a href={privacy.contact.href} className="inline-flex min-h-11 items-center text-base underline decoration-foreground/30 underline-offset-4 hover:decoration-gold">
            {privacy.contact.label}
          </a>
        </p>
      </div>
    </main>
  )
}
