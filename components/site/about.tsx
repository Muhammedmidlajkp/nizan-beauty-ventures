import { about } from '@/lib/content'
import { Reveal, RevealLines } from './motion'

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-24 md:py-32 lg:py-40">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow">{about.eyebrow}</p>
            </Reveal>
            <h2 id="about-heading" className="sr-only">
              {about.heading.join(' ')}
            </h2>
            <RevealLines
              as="p"
              lines={about.heading}
              className="mt-6 font-serif text-[clamp(2.75rem,6vw,5.75rem)] font-light leading-[0.95] tracking-[-0.02em]"
            />
          </div>
          <div className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7 lg:pt-14">
            {about.body.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.1}>
                <p className="text-base leading-relaxed text-muted-foreground md:text-lg text-pretty">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <ul className="mt-20 grid border-t border-border md:mt-28 md:grid-cols-3">
          {about.pillars.map((pillar, i) => (
            <li key={pillar.title} className="border-b border-border md:border-b-0 md:border-l md:first:border-l-0">
              <Reveal delay={i * 0.12} className="flex h-full flex-col gap-10 py-10 md:px-8 md:py-14 md:first:pl-0">
                <div className="flex items-center gap-4">
                  <span className="font-serif text-lg text-gold-deep">{pillar.index}</span>
                  <span aria-hidden="true" className="h-px w-10 bg-gold" />
                </div>
                <h3 className="font-serif text-4xl font-light md:text-5xl">{pillar.title}</h3>
                <ul className="mt-auto flex flex-col">
                  {pillar.brands.map((b) => (
                    <li
                      key={b}
                      className="border-t border-border py-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
