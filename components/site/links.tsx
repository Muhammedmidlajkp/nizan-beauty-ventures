import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const isExternal = (href: string) => href.startsWith('http')

function externalProps(href: string) {
  return isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}

export function PrimaryButton({
  href,
  children,
  variant = 'ink',
  className,
}: {
  href: string
  children: ReactNode
  variant?: 'ink' | 'ivory'
  className?: string
}) {
  return (
    <a
      href={href}
      {...externalProps(href)}
      className={cn(
        'inline-flex items-center justify-center gap-3 rounded-[2px] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-colors duration-500',
        variant === 'ink' ? 'bg-ink text-ivory hover:bg-gold hover:text-ink' : 'bg-ivory text-ink hover:bg-gold',
        className,
      )}
    >
      {children}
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
        'group inline-flex items-center gap-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition-colors duration-500',
        tone === 'dark' ? 'text-foreground hover:text-gold-deep' : 'text-ivory hover:text-gold',
        className,
      )}
    >
      {icon}
      <span className="relative pb-1.5 before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-current before:opacity-30 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-700 after:ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:after:scale-x-100">
        {children}
      </span>
      <ArrowRight
        aria-hidden="true"
        strokeWidth={1.25}
        className="size-4 transition-transform duration-500 group-hover:translate-x-1"
      />
    </a>
  )
}
