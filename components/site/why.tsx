import { why } from '@/lib/content'
import { Reveal } from './motion'
import { Section, SectionHeading } from './section'

export function Why() {
  return (
    <Section labelledBy="why-heading">
      <div className="shell">
        <SectionHeading id="why-heading" eyebrow={why.eyebrow} lines={why.heading} className="max-w-4xl" />

        {/* Five columns only once each one is wide enough for its title and text (xl).
            Tablets and small laptops: one full-width row per item (number · title · text). */}
        <ol className="mt-16 grid border-t border-border md:mt-24 xl:grid-cols-[repeat(5,minmax(0,1fr))]">
          {why.items.map((item, i) => (
            <li key={item.title} className="border-b border-border xl:border-b-0 xl:border-l xl:first:border-l-0">
              <Reveal
                delay={i * 0.08}
                className="flex flex-col gap-4 py-8 md:grid md:grid-cols-[3rem_minmax(0,2fr)_minmax(0,3fr)] md:items-baseline md:gap-8 md:py-10 xl:flex xl:gap-6 xl:px-8 xl:py-12"
              >
                <span className="font-serif text-lg text-gold-deep">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-serif text-3xl font-light lg:text-4xl">{item.title}</h3>
                <p className="text-base leading-relaxed text-muted-foreground">{item.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-20 grid grid-cols-[minmax(0,1fr)] gap-8 border-t border-border pt-10 md:mt-28 md:grid-cols-[repeat(5,minmax(0,1fr))]">
          <Reveal className="md:col-span-1">
            <p className="eyebrow">{why.presence.label}</p>
          </Reveal>
          {/* Four places side by side only from xl; below that two per row, so long names keep whole words */}
          <ul className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-x-6 gap-y-8 md:col-span-4 xl:grid-cols-[repeat(4,minmax(0,1fr))] xl:gap-8">
            {why.presence.places.map((place, i) => (
              <li key={place.name}>
                <Reveal delay={i * 0.08} className="flex flex-col gap-2">
                  <span className="flex items-center gap-3 font-serif text-[clamp(1.25rem,6vw,1.5rem)] leading-[calc(2/1.5)]">
                    <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-gold" />
                    {place.name}
                  </span>
                  <span className="pl-[1.125rem] text-xs uppercase tracking-[0.18em] text-muted-foreground">{place.coords}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
