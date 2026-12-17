import Image from 'next/image'
import { MessageCircle } from 'lucide-react'
import { cta } from '@/lib/content'
import { Parallax, Reveal, RevealLines } from './motion'
import { PrimaryButton, TextLink } from './links'

export function CallToAction() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative isolate flex min-h-[85svh] items-center justify-center overflow-hidden bg-ink py-32 text-center text-ivory [--eyebrow:var(--color-gold)]"
    >
      <Parallax amount={9} className="-z-10">
        <Image src={cta.image.src} alt={cta.image.alt} fill sizes="100vw" className="object-cover" />
      </Parallax>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/60" />

      <div className="shell flex flex-col items-center">
        <Reveal>
          <p className="eyebrow">{cta.eyebrow}</p>
        </Reveal>
        <h2 id="cta-heading" className="sr-only">
          {cta.heading.join(' ')}
        </h2>
        <RevealLines
          as="p"
          lines={cta.heading}
          className="mt-6 font-serif text-[clamp(2.9rem,8vw,7.5rem)] font-light leading-[0.95] tracking-[-0.02em]"
        />
        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-lg text-base leading-relaxed text-ivory/85 md:text-lg text-pretty">{cta.body}</p>
        </Reveal>
        <Reveal delay={0.3} className="mt-12 flex flex-col items-center gap-6 sm:flex-row sm:gap-10">
          <PrimaryButton href={cta.primary.href} variant="ivory">
            {cta.primary.label}
          </PrimaryButton>
          <TextLink
            href={cta.secondary.href}
            tone="light"
            icon={<MessageCircle aria-hidden="true" strokeWidth={1.25} className="size-4" />}
          >
            {cta.secondary.label}
          </TextLink>
        </Reveal>
      </div>
    </section>
  )
}
