import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { ui } from '@/lib/content'
import { cn } from '@/lib/utils'

export const isExternal = (href: string) => href.startsWith('http')

/** Adds target/rel for external links. */
export function externalProps(href: string) {
  return isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}

/** Screen-reader hint appended to links that open a new tab. */
export function NewTabHint({ href }: { href: string }) {
  return isExternal(href) ? <span className="sr-only"> {ui.newTab}</span> : null
}

type ButtonVariant = 'ink' | 'ivory' | 'outline-light' | 'whatsapp'

const variants: Record<ButtonVariant, string> = {
  ink: 'bg-ink text-ivory hover:bg-gold hover:text-ink',
  ivory: 'bg-ivory text-ink hover:bg-gold',
  'outline-light': 'border border-ivory/70 text-ivory hover:bg-ivory hover:text-ink',
  whatsapp: 'bg-maroon text-ivory hover:bg-gold hover:text-ink',
}

export function PrimaryButton({
  href,
  children,
  variant = 'ink',
  className,
  icon,
  onClick,
}: {
  href: string
  children: ReactNode
  variant?: ButtonVariant
  className?: string
  icon?: ReactNode
  onClick?: () => void
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      {...externalProps(href)}
      className={cn(
        'inline-flex min-h-12 items-center justify-center gap-3 rounded-(--radius-brand) px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-colors duration-(--dur-slow)',
        variants[variant],
        className,
      )}
    >
      {icon}
      {children}
      <NewTabHint href={href} />
    </a>
  )
}

export function TextLink({
  href,
  children,
  tone = 'dark',
  icon,
  className,
}: {
  href: string
  children: ReactNode
  tone?: 'dark' | 'light'
  icon?: ReactNode
  className?: string
}) {
  return (
    <a
      href={href}
      {...externalProps(href)}
      className={cn(
        'group inline-flex min-h-11 items-center gap-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition-colors duration-(--dur-slow)',
        tone === 'dark' ? 'text-foreground hover:text-gold-deep' : 'text-ivory hover:text-gold',
        className,
      )}
    >
      {icon}
      <span className="relative pb-1.5 before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-current before:opacity-30 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-700 after:ease-(--ease-brand) group-hover:after:scale-x-100">
        {children}
        <NewTabHint href={href} />
      </span>
      <ArrowRight
        aria-hidden="true"
        strokeWidth={1.25}
        className="size-4 transition-transform duration-(--dur-slow) group-hover:translate-x-1"
      />
    </a>
  )
}
