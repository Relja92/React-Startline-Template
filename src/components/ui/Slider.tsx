import { cn } from '../../lib/cn'

interface SliderProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  label?: string
  showValue?: boolean
  formatValue?: (value: number) => string
  color?: 'brand' | 'success' | 'purple'
  className?: string
}

const colorMap = {
  brand: 'accent-[var(--color-brand)]',
  success: 'accent-[var(--color-success)]',
  purple: 'accent-[var(--color-purple)]',
} as const

/**
 * Range slider input with label and value display.
 *
 * @example
 * <Slider value={price} onChange={setPrice} min={0} max={100} label="Price" showValue formatValue={(v) => `$${v}`} />
 */
export function Slider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  showValue = false,
  formatValue,
  color = 'brand',
  className,
}: SliderProps) {
  const displayValue = formatValue ? formatValue(value) : String(value)
  const pct = ((value - min) / (max - min)) * 100

  return (
    <div className={cn('w-full', className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between mb-2">
          {label && <span className="text-(length:--font-size-small) text-secondary">{label}</span>}
          {showValue && <span className="text-(length:--font-size-body-xs) font-medium text-primary">{displayValue}</span>}
        </div>
      )}
      <div className="relative">
        <div className="w-full h-2 bg-bg-subtle rounded-full overflow-hidden">
          <div
            className={cn('h-full rounded-full transition-all duration-(--duration-fast)', color === 'brand' ? 'bg-brand' : color === 'success' ? 'bg-success' : 'bg-purple')}
            style={{ width: `${pct}%` }}
          />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className={cn('absolute inset-0 w-full h-full opacity-0 cursor-pointer', colorMap[color])}
        />
        <div
          className={cn(
            'absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white border-2 shadow-(--shadow-sm) pointer-events-none transition-all duration-(--duration-fast)',
            color === 'brand' ? 'border-brand' : color === 'success' ? 'border-success' : 'border-purple'
          )}
          style={{ left: `calc(${pct}% - 10px)` }}
        />
      </div>
    </div>
  )
}
