import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface DescriptionItem {
  label: string
  value: ReactNode
}

interface DescriptionListProps {
  items: DescriptionItem[]
  layout?: 'stacked' | 'horizontal' | 'grid'
  className?: string
}

/**
 * Key-value pair list for settings, order summaries, profiles.
 *
 * @example
 * <DescriptionList layout="horizontal" items={[
 *   { label: 'Name', value: 'John Doe' },
 *   { label: 'Email', value: 'john@example.com' },
 *   { label: 'Status', value: <Badge color="success">Active</Badge> },
 * ]} />
 */
export function DescriptionList({ items, layout = 'stacked', className }: DescriptionListProps) {
  if (layout === 'grid') {
    return (
      <dl className={cn('grid grid-cols-1 sm:grid-cols-2 gap-4', className)}>
        {items.map((item) => (
          <div key={item.label}>
            <dt className="text-(length:--font-size-small) text-muted mb-0.5">{item.label}</dt>
            <dd className="text-(length:--font-size-body-xs) font-medium text-primary">{item.value}</dd>
          </div>
        ))}
      </dl>
    )
  }

  if (layout === 'horizontal') {
    return (
      <dl className={cn('space-y-3', className)}>
        {items.map((item) => (
          <div key={item.label} className="flex items-center justify-between py-2 border-b border-border last:border-0">
            <dt className="text-(length:--font-size-small) text-secondary">{item.label}</dt>
            <dd className="text-(length:--font-size-body-xs) font-medium text-primary">{item.value}</dd>
          </div>
        ))}
      </dl>
    )
  }

  return (
    <dl className={cn('space-y-4', className)}>
      {items.map((item) => (
        <div key={item.label}>
          <dt className="text-(length:--font-size-small) text-muted mb-0.5">{item.label}</dt>
          <dd className="text-(length:--font-size-body-xs) text-primary">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
