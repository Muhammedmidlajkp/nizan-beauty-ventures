import { why } from '@/lib/content'
import { Reveal, RevealLines } from './motion'

export function Why() {
  return (
    <section aria-labelledby="why-heading" className="py-24 md:py-32 lg:py-40">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">{why.eyebrow}</p>
        </Reveal>
        <h2 id="why-heading" className="sr-only">
          {why.heading.join(' ')}
        </h2>
        <RevealLines
          as="p"
          lines={why.heading}
          className="mt-6 max-w-4xl font-serif text-[clamp(2.75rem,6vw,5.75rem)] font-light leading-[0.95] tracking-[-0.02em]"
        />

        <ol className="mt-16 grid border-t border-border md:mt-24 md:grid-cols-5">
          {why.items.map((item, i) => (
            <li key={item.title} className="border-b border-border md:border-b-0 md:border-l md:first:border-l-0">
              <Reveal delay={i * 0.08} className="flex flex-col gap-4 py-8 md:gap-6 md:px-6 md:py-12 lg:px-8">
                <span className="font-serif text-lg text-gold-deep">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-serif text-3xl font-light lg:text-4xl">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground md:text-base">{item.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-20 grid gap-8 border-t border-border pt-10 md:mt-28 md:grid-cols-5">
          <Reveal className="md:col-span-1">
            <p className="eyebrow">{why.presence.label}</p>
          </Reveal>
          <ul className="grid grid-cols-2 gap-8 md:col-span-4 md:grid-cols-4">
            {why.presence.places.map((place, i) => (
              <li key={place.name}>
                <Reveal delay={i * 0.08} className="flex flex-col gap-2">
                  <span className="flex items-center gap-3 font-serif text-2xl">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />
                    {place.name}
                  </span>
                  <span className="pl-[1.125rem] text-xs uppercase tracking-[0.18em] text-muted-foreground">{place.coords}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
