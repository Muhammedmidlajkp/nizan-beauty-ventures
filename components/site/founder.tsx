import Image from 'next/image'
import { founders, type FounderProfile } from '@/lib/content'
import { cn } from '@/lib/utils'
import { ImageReveal, Parallax, Reveal } from './motion'
import { TextLink } from './links'

// One founder: an equal 4:5 portrait and a full profile (role, name, quote, bio, Instagram).
// Feeniya's row comes first; the co-founder's row mirrors it, at the same size.
function Profile({ person, index, reverse }: { person: FounderProfile; index: number; reverse: boolean }) {
  const headingId = `founder-${index}-name`
  return (
    // Phones/tablets: role + name first, then the portrait, then the words (UX-13).
    // Desktop: portrait on one side spanning both rows; name above, words below on the other side.
    <article
      aria-labelledby={headingId}
      className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[repeat(12,minmax(0,1fr))] lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:gap-y-0"
    >
      <div className={cn('lg:col-span-6 lg:row-start-1 lg:self-end', reverse ? 'lg:col-start-1' : 'lg:col-start-7')}>
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">{person.role}</p>
          <h3
            id={headingId}
            className="mt-3 font-serif text-[clamp(2.25rem,3.6vw,3.25rem)] font-light leading-[1.05] tracking-[-0.01em] text-balance"
          >
            {person.name}
          </h3>
        </Reveal>
      </div>

      <div className={cn('max-lg:max-w-md lg:col-span-5 lg:row-span-2 lg:row-start-1 lg:self-center', reverse && 'lg:col-start-8')}>
        <div className="relative">
          <ImageReveal className="aspect-[4/5] w-full rounded-(--radius-brand) bg-ink/20">
            <Parallax amount={6}>
              <Image
                src={person.image.src}
                alt={person.image.alt}
                fill
                sizes="(min-width: 1280px) 528px, (min-width: 1024px) 40vw, (min-width: 480px) 448px, 100vw"
                className="object-cover"
                style={person.image.position ? { objectPosition: person.image.position } : undefined}
              />
            </Parallax>
          </ImageReveal>
          {/* Thin gold-light hairline inset: one frame shared by both portraits */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-2.5 border border-gold-light/35" />
        </div>
      </div>

      <div className={cn('flex flex-col lg:col-span-6 lg:row-start-2 lg:self-start', reverse ? 'lg:col-start-1' : 'lg:col-start-7')}>
        {/* Placeholder copy (demo: true in content.ts) is never shown: only confirmed facts go live */}
        {!person.demo && (
          <>
          <figure className="lg:mt-8">
            <Reveal delay={0.05}>
              <span aria-hidden="true" className="block h-12 font-serif text-[6rem] leading-none text-gold md:h-14 md:text-[7rem]">
                {'“'}
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <blockquote>
                <p className="font-serif text-[clamp(1.6rem,2.6vw,2.4rem)] font-light italic leading-[1.2] text-balance">
                  {person.quote}
                </p>
              </blockquote>
            </Reveal>
            <figcaption className="sr-only">{person.name}</figcaption>
          </figure>

          <Reveal delay={0.15}>
            <p className="mt-8 max-w-xl border-t border-ivory/15 pt-8 text-base leading-relaxed text-ivory/80 text-pretty">
              {person.bio}
            </p>
          </Reveal>
          </>
        )}

        {person.instagram && (
          <Reveal delay={0.2} className="mt-6">
            <TextLink href={person.instagram.href} tone="light">
              <span className="sr-only">
                {person.name} {founders.instagramSuffix}:{' '}
              </span>
              {person.instagram.label}
            </TextLink>
          </Reveal>
        )}
      </div>
    </article>
  )
}

export function Founder() {
  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="section-y scroll-mt-(--header-h) overflow-clip bg-maroon text-ivory [--eyebrow:var(--color-gold-light)]"
    >
      <div className="shell">
        <header className="max-w-5xl">
          <Reveal>
            <h2 id="founder-heading" className="eyebrow">
              {founders.eyebrow}
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-6 font-serif text-[clamp(2.25rem,5.2vw,4.75rem)] font-light leading-[1.05] tracking-[-0.015em] text-balance">
              {founders.display.lead}{' '}
              <em className="text-gold-light">{founders.display.accent}</em> {founders.display.tail}
            </p>
          </Reveal>
        </header>

        <div className="mt-16 flex flex-col gap-20 md:mt-20 lg:mt-24 lg:gap-28">
          {founders.people.map((person, i) => (
            <div key={person.name} className={cn(i > 0 && 'border-t border-ivory/15 pt-20 lg:pt-28')}>
              <Profile person={person} index={i} reverse={i % 2 === 1} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
