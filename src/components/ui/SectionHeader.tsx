import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  badge?: ReactNode
  align?: 'center' | 'left'
  /** Animate on scroll (requires parent with useScrollReveal) */
  animated?: boolean
  className?: string
}

/**
 * Consistent section title + subtitle pattern used across the site.
 *
 * @example
 * <SectionHeader
 *   title="Everything you need to grow"
 *   subtitle="Powerful tools for modern creators."
 *   badge={<Badge color="brand">New</Badge>}
 *   animated
 * />
 */
export function SectionHeader({
  title,
  subtitle,
  badge,
  align = 'center',
  animated = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'mb-(--space-section-gap)',
        align === 'center' && 'text-center',
        className
      )}
    >
      {badge && (
        <div className={cn('mb-4', animated && 'reveal')}>
          {badge}
        </div>
      )}
      <h2
        className={cn(
          'text-(length:--font-size-h2-mobile) md:text-(length:--font-size-h2) font-extrabold text-primary tracking-tight mb-4',
          animated && 'reveal'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'text-(length:--font-size-body) text-secondary',
            align === 'center' && 'max-w-lg mx-auto',
            animated && 'reveal'
          )}
          style={animated ? { animationDelay: '0.1s' } : undefined}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
