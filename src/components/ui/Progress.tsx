import { cn } from '../../lib/cn'

interface ProgressProps {
  value: number
  max?: number
  size?: 'sm' | 'md' | 'lg'
  color?: 'brand' | 'success' | 'warning' | 'purple'
  showLabel?: boolean
  label?: string
  className?: string
}

const sizeMap = {
  sm: 'h-1.5',
  md: 'h-2.5',
  lg: 'h-4',
} as const

const colorMap = {
  brand: 'bg-brand',
  success: 'bg-success',
  warning: 'bg-warning',
  purple: 'bg-purple',
} as const

/**
 * Progress bar with size, color, and label options.
 *
 * @example
 * <Progress value={65} showLabel />
 * <Progress value={3} max={5} color="success" size="lg" label="3 of 5 steps" />
 */
export function Progress({
  value,
  max = 100,
  size = 'md',
  color = 'brand',
  showLabel = false,
  label,
  className,
}: ProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))

  return (
    <div className={cn('w-full', className)}>
      {(showLabel || label) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && <span className="text-(length:--font-size-small) text-secondary">{label}</span>}
          {showLabel && (
            <span className="text-(length:--font-size-tag) font-medium text-primary">{Math.round(pct)}%</span>
          )}
        </div>
      )}
      <div className={cn('w-full rounded-full bg-bg-subtle overflow-hidden', sizeMap[size])}>
        <div
          className={cn('h-full rounded-full transition-all duration-(--duration-slow) ease-out', colorMap[color])}
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemax={max}
        />
      </div>
    </div>
  )
}
