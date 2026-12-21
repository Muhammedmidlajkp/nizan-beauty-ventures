import { stats, ui } from '@/lib/content'
import { CountUp, Reveal } from './motion'

export function StatsStrip() {
  return (
    <section aria-label={ui.statsLabel} className="border-b border-border">
      <div className="shell">
        <dl className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-px bg-border lg:grid-cols-[repeat(4,minmax(0,1fr))]">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 0.08}
              className="flex min-w-0 flex-col gap-3 bg-background px-3 py-10 max-[22.5rem]:px-2.5 md:px-8 md:py-16 lg:px-6"
            >
              {/* Narrowest phones (< 360px): hyphenate long labels and step the figure down so "Worldwide" fits its cell */}
              <dt className="order-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground hyphens-auto [overflow-wrap:anywhere] max-[22.5rem]:tracking-[0.05em] sm:text-xs sm:tracking-[0.18em]">{stat.label}</dt>
              <dd className="order-1 font-serif text-[clamp(1.75rem,8.5vw,3rem)] max-[22.5rem]:text-2xl font-light leading-none tracking-tight md:text-[clamp(2.75rem,6vw,4.5rem)] lg:text-[clamp(2.25rem,4vw,4.5rem)]">
                {stat.value !== undefined ? <CountUp to={stat.value} suffix={stat.suffix} /> : stat.text}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
