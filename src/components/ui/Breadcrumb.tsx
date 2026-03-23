import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface BreadcrumbItem {
  label: string
  href?: string
  icon?: ReactNode
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
  separator?: ReactNode
  className?: string
}

const defaultSeparator = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-muted">
    <path d="M5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/**
 * Breadcrumb navigation for multi-level page hierarchies.
 *
 * @example
 * <Breadcrumb items={[
 *   { label: 'Home', href: '/' },
 *   { label: 'Settings', href: '/settings' },
 *   { label: 'Profile' },
 * ]} />
 */
export function Breadcrumb({ items, separator = defaultSeparator, className }: BreadcrumbProps) {
  return (
    <nav className={cn('flex items-center gap-1.5', className)} aria-label="Breadcrumb">
      {items.map((item, i) => {
        const isLast = i === items.length - 1
        return (
          <div key={i} className="flex items-center gap-1.5">
            {item.href && !isLast ? (
              <a
                href={item.href}
                className="flex items-center gap-1.5 text-(length:--font-size-small) text-secondary hover:text-brand transition-colors"
              >
                {item.icon}
                {item.label}
              </a>
            ) : (
              <span className={cn(
                'flex items-center gap-1.5 text-(length:--font-size-small)',
                isLast ? 'text-primary font-medium' : 'text-secondary'
              )}>
                {item.icon}
                {item.label}
              </span>
            )}
            {!isLast && <span className="flex-shrink-0">{separator}</span>}
          </div>
        )
      })}
    </nav>
  )
}
