import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface TimelineItem {
  title: string
  description?: string
  date?: string
  icon?: ReactNode
  color?: 'brand' | 'success' | 'warning' | 'purple' | 'neutral'
}

interface TimelineProps {
  items: TimelineItem[]
  className?: string
}

const dotColorMap = {
  brand: 'bg-brand',
  success: 'bg-success',
  warning: 'bg-warning',
  purple: 'bg-purple',
  neutral: 'bg-border-strong',
} as const

/**
 * Vertical timeline for activity feeds, changelogs, and event histories.
 *
 * @example
 * <Timeline items={[
 *   { title: 'Project created', date: 'Mar 15', color: "brand" },
 *   { title: 'First member joined', date: 'Mar 16', color: 'success' },
 *   { title: 'Payment received', description: '$49.99', date: 'Mar 17', color: 'success' },
 * ]} />
 */
export function Timeline({ items, className }: TimelineProps) {
  return (
    <div className={cn('relative', className)}>
      {/* Vertical line */}
      <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-border" />

      <div className="space-y-6">
        {items.map((item, i) => (
          <div key={i} className="flex gap-4 relative">
            {/* Dot */}
            <div className="flex-shrink-0 relative z-10">
              {item.icon ? (
                <div className={cn('w-6 h-6 rounded-full flex items-center justify-center', dotColorMap[item.color ?? 'brand'] + '/15')}>
                  {item.icon}
                </div>
              ) : (
                <div className={cn('w-6 h-6 rounded-full border-[3px] border-white flex items-center justify-center')}>
                  <div className={cn('w-2.5 h-2.5 rounded-full', dotColorMap[item.color ?? 'brand'])} />
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0 -mt-0.5">
              <div className="flex items-baseline gap-2">
                <span className="text-(length:--font-size-body-xs) font-medium text-primary">{item.title}</span>
                {item.date && (
                  <span className="text-(length:--font-size-tag) text-muted flex-shrink-0">{item.date}</span>
                )}
              </div>
              {item.description && (
                <p className="text-(length:--font-size-small) text-secondary mt-0.5">{item.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
