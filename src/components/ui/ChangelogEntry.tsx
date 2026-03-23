import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Badge } from './Badge'

interface ChangelogEntryProps {
  version: string
  date: string
  type?: 'feature' | 'fix' | 'improvement' | 'breaking'
  title: string
  children: ReactNode
  className?: string
}

const typeMap = {
  feature: { label: 'Feature', color: "brand" as const },
  fix: { label: 'Fix', color: 'success' as const },
  improvement: { label: 'Improvement', color: 'purple' as const },
  breaking: { label: 'Breaking', color: 'warning' as const },
}

/**
 * Changelog release entry with version, date, type badge, and content.
 *
 * @example
 * <ChangelogEntry version="1.2.0" date="Mar 20, 2026" type="feature" title="Command Palette">
 *   Added a new ⌘K command palette with fuzzy search and keyboard navigation.
 * </ChangelogEntry>
 */
export function ChangelogEntry({ version, date, type, title, children, className }: ChangelogEntryProps) {
  const badge = type ? typeMap[type] : null

  return (
    <div className={cn('border-b border-border pb-8 mb-8 last:border-0 last:mb-0 last:pb-0', className)}>
      <div className="flex flex-wrap items-center gap-3 mb-2">
        <span className="text-(length:--font-size-body-xs) font-mono font-semibold text-primary bg-bg-subtle px-2 py-0.5 rounded">
          v{version}
        </span>
        <span className="text-(length:--font-size-tag) text-muted">{date}</span>
        {badge && <Badge color={badge.color} size="sm">{badge.label}</Badge>}
      </div>
      <h3 className="text-(length:--font-size-card-title) font-bold text-primary mb-2">{title}</h3>
      <div className="text-(length:--font-size-body-sm) text-secondary leading-relaxed">{children}</div>
    </div>
  )
}
