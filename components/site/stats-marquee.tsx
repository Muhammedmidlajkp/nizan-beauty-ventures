import { marquee, stats } from '@/lib/content'
import { CountUp, Reveal } from './motion'

export function StatsStrip() {
  return (
    <section aria-label="The group in numbers" className="border-b border-border">
      <div className="shell">
        <dl className="grid grid-cols-2 gap-px bg-border lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1} className="flex flex-col gap-3 bg-background px-2 py-12 md:px-8 md:py-16">
              <dt className="order-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{stat.label}</dt>
              <dd className="order-1 font-serif text-5xl font-light leading-none tracking-tight md:text-7xl">
                {stat.value !== undefined ? <CountUp to={stat.value} suffix={stat.suffix} /> : stat.text}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function BrandMarquee() {
  const items = [...marquee, ...marquee]
  return (
    <section aria-hidden="true" className="overflow-hidden border-b border-border py-12 md:py-16">
      <div className="flex w-max animate-marquee items-center">
        {items.map((name, i) => (
          <span key={i} className="flex items-center">
            <span className="whitespace-nowrap px-8 font-serif text-[clamp(3rem,7vw,6.5rem)] font-light uppercase leading-none tracking-tight text-outline md:px-12">
              {name}
            </span>
            <span className="text-2xl text-gold md:text-3xl">✦</span>
          </span>
        ))}
      </div>
    </section>
  )
}
