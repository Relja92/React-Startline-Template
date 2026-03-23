import { type SelectHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  label?: string
  hint?: string
  error?: string
  options: SelectOption[]
  placeholder?: string
  className?: string
  wrapperClassName?: string
}

/**
 * Dropdown select with label, hint, and error state.
 *
 * @example
 * <Select
 *   label="Plan"
 *   placeholder="Choose a plan"
 *   options={[
 *     { value: 'basic', label: 'Basic — $9/mo' },
 *     { value: 'pro', label: 'Pro — $29/mo' },
 *   ]}
 * />
 */
export function Select({
  label,
  hint,
  error,
  options,
  placeholder,
  className,
  wrapperClassName,
  ...props
}: SelectProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', wrapperClassName)}>
      {label && (
        <label className="text-(length:--font-size-caption) font-medium text-primary">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          className={cn(
            'w-full bg-(--color-bg-input) border border-border rounded-(--radius-inner-sm) px-(--space-input-x) py-(--space-input-y) text-(length:--font-size-body-xs) text-primary outline-none transition-all duration-(--duration-default) focus:border-brand focus:ring-2 focus:ring-brand-ring appearance-none pr-10',
            error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
            className
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>
        <svg
          className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {error && <p className="text-(length:--font-size-tag) text-red-500">{error}</p>}
      {hint && !error && <p className="text-(length:--font-size-tag) text-muted">{hint}</p>}
    </div>
  )
}
