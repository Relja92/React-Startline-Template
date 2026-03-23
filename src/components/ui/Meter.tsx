import { cn } from '../../lib/cn'

interface MeterProps {
  value: number
  max?: number
  label?: string
  /** Thresholds for color changes */
  low?: number
  high?: number
  showValue?: boolean
  formatValue?: (value: number, max: number) => string
  className?: string
}

/**
 * Meter/gauge for measuring values against a known range.
 * Changes color based on low/high thresholds.
 *
 * @example
 * <Meter value={75} label="Disk usage" showValue formatValue={(v, m) => `${v}GB / ${m}GB`} />
 * <Meter value={3} max={10} low={3} high={7} label="Password strength" />
 */
export function Meter({ value, max = 100, label, low = 33, high = 66, showValue, formatValue, className }: MeterProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  const pctThreshLow = (low / max) * 100
  const pctThreshHigh = (high / max) * 100

  const color = pct <= pctThreshLow ? 'bg-red-500' : pct <= pctThreshHigh ? 'bg-warning' : 'bg-success'
  const display = formatValue ? formatValue(value, max) : `${Math.round(pct)}%`

  return (
    <div className={cn('w-full', className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && <span className="text-(length:--font-size-small) text-secondary">{label}</span>}
          {showValue && <span className="text-(length:--font-size-tag) font-medium text-primary">{display}</span>}
        </div>
      )}
      <div className="w-full h-2.5 bg-bg-subtle rounded-full overflow-hidden">
        <div className={cn('h-full rounded-full transition-all duration-(--duration-slow)', color)} style={{ width: `${pct}%` }} role="meter" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} />
      </div>
    </div>
  )
}
