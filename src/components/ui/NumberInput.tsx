import { cn } from '../../lib/cn'

interface NumberInputProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  label?: string
  disabled?: boolean
  className?: string
}

/**
 * Numeric input with increment/decrement buttons.
 *
 * @example
 * <NumberInput value={quantity} onChange={setQuantity} min={1} max={99} />
 * <NumberInput value={seats} onChange={setSeats} min={1} step={5} label="Team seats" />
 */
export function NumberInput({
  value,
  onChange,
  min = 0,
  max = Infinity,
  step = 1,
  label,
  disabled = false,
  className,
}: NumberInputProps) {
  const decrement = () => onChange(Math.max(min, value - step))
  const increment = () => onChange(Math.min(max, value + step))

  const btnCls = cn(
    'w-9 h-9 flex items-center justify-center rounded-(--radius-default) border border-border text-secondary transition-colors',
    disabled
      ? 'opacity-(--opacity-disabled) cursor-not-allowed'
      : 'hover:bg-bg-hover hover:text-primary active:bg-bg-active'
  )

  return (
    <div className={cn('', className)}>
      {label && (
        <label className="block text-(length:--font-size-caption) font-medium text-primary mb-1.5">
          {label}
        </label>
      )}
      <div className="inline-flex items-center gap-1">
        <button type="button" onClick={decrement} disabled={disabled || value <= min} className={btnCls}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M3 7h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        <input
          type="text"
          inputMode="numeric"
          value={value}
          onChange={(e) => {
            const n = Number(e.target.value)
            if (!isNaN(n)) onChange(Math.max(min, Math.min(max, n)))
          }}
          disabled={disabled}
          className={cn(
            'w-14 h-9 text-center bg-(--color-bg) border border-border rounded-(--radius-default) text-(length:--font-size-body-xs) font-medium text-primary outline-none focus:border-brand focus:ring-2 focus:ring-brand-ring tabular-nums',
            disabled && 'opacity-(--opacity-disabled) cursor-not-allowed'
          )}
        />

        <button type="button" onClick={increment} disabled={disabled || value >= max} className={btnCls}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 3v8M3 7h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  )
}
