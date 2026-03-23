import { cn } from '../../lib/cn'

interface StatCardProps {
  label: string
  value: string
  change?: string
  trend?: 'up' | 'down' | 'neutral'
  className?: string
}

/**
 * Compact metric card showing a KPI with optional trend indicator.
 *
 * @example
 * <StatCard label="Revenue" value="$12,458" change="+23%" trend="up" />
 * <StatCard label="Churn" value="2.1%" change="-0.3%" trend="down" />
 */
export function StatCard({
  label,
  value,
  change,
  trend = 'neutral',
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        'bg-bg-alt rounded-(--radius-inner) p-3 border border-border',
        className
      )}
    >
      <div className="text-(length:--font-size-micro) text-muted mb-1">{label}</div>
      <div className="text-(length:--font-size-card-title-lg) font-bold text-primary">{value}</div>
      {change && (
        <div
          className={cn(
            'text-(length:--font-size-micro) font-medium',
            trend === 'up' && 'text-success',
            trend === 'down' && 'text-red-500',
            trend === 'neutral' && 'text-muted'
          )}
        >
          {change}
        </div>
      )}
    </div>
  )
}
