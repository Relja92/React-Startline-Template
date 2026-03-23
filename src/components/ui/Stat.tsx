import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface StatProps {
  label: string
  value: string
  icon?: ReactNode
  change?: string
  trend?: 'up' | 'down' | 'neutral'
  className?: string
}

/**
 * Inline metric display — horizontal layout, lighter than StatCard.
 *
 * @example
 * <Stat label="Revenue" value="$48,295" change="+23%" trend="up" />
 */
export function Stat({ label, value, icon, change, trend, className }: StatProps) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      {icon && (
        <div className="w-10 h-10 rounded-(--radius-inner) bg-brand-soft flex items-center justify-center flex-shrink-0">
          {icon}
        </div>
      )}
      <div>
        <div className="text-(length:--font-size-small) text-muted">{label}</div>
        <div className="flex items-baseline gap-2">
          <span className="text-(length:--font-size-card-title-lg) font-bold text-primary">{value}</span>
          {change && (
            <span className={cn('text-(length:--font-size-tag) font-medium',
              trend === 'up' && 'text-success',
              trend === 'down' && 'text-red-500',
              trend === 'neutral' && 'text-muted'
            )}>{change}</span>
          )}
        </div>
      </div>
    </div>
  )
}
