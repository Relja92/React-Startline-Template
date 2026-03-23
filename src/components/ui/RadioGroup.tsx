import { cn } from '../../lib/cn'

interface RadioOption {
  value: string
  label: string
  description?: string
  disabled?: boolean
}

interface RadioGroupProps {
  name: string
  value: string
  onChange: (value: string) => void
  options: RadioOption[]
  /** Stack options vertically or display as cards */
  variant?: 'default' | 'cards'
  className?: string
}

/**
 * Radio button group for single selection.
 *
 * @example
 * <RadioGroup
 *   name="plan"
 *   value={plan}
 *   onChange={setPlan}
 *   options={[
 *     { value: 'monthly', label: 'Monthly', description: '$29/mo' },
 *     { value: 'annual', label: 'Annual', description: '$24/mo billed yearly' },
 *   ]}
 *   variant="cards"
 * />
 */
export function RadioGroup({
  name,
  value,
  onChange,
  options,
  variant = 'default',
  className,
}: RadioGroupProps) {
  if (variant === 'cards') {
    return (
      <div className={cn('grid gap-3', className)} role="radiogroup">
        {options.map((opt) => (
          <label
            key={opt.value}
            className={cn(
              'flex items-start gap-3 p-4 rounded-(--radius-inner) border cursor-pointer transition-all duration-(--duration-default)',
              value === opt.value
                ? 'border-brand bg-brand-soft/50 shadow-(--shadow-sm)'
                : 'border-border hover:border-border-strong',
              opt.disabled && 'opacity-(--opacity-disabled) cursor-not-allowed'
            )}
          >
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={() => !opt.disabled && onChange(opt.value)}
              className="sr-only"
              disabled={opt.disabled}
            />
            <div
              className={cn(
                'w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors',
                value === opt.value ? 'border-brand' : 'border-border-strong'
              )}
            >
              {value === opt.value && <div className="w-2.5 h-2.5 rounded-full bg-brand" />}
            </div>
            <div>
              <div className="text-(length:--font-size-body-xs) font-medium text-primary">{opt.label}</div>
              {opt.description && (
                <div className="text-(length:--font-size-small) text-secondary mt-0.5">{opt.description}</div>
              )}
            </div>
          </label>
        ))}
      </div>
    )
  }

  return (
    <div className={cn('space-y-2.5', className)} role="radiogroup">
      {options.map((opt) => (
        <label
          key={opt.value}
          className={cn(
            'flex items-center gap-2.5 cursor-pointer',
            opt.disabled && 'opacity-(--opacity-disabled) cursor-not-allowed'
          )}
        >
          <input
            type="radio"
            name={name}
            value={opt.value}
            checked={value === opt.value}
            onChange={() => !opt.disabled && onChange(opt.value)}
            className="sr-only"
            disabled={opt.disabled}
          />
          <div
            className={cn(
              'w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors',
              value === opt.value ? 'border-brand' : 'border-border-strong'
            )}
          >
            {value === opt.value && <div className="w-2.5 h-2.5 rounded-full bg-brand" />}
          </div>
          <span className="text-(length:--font-size-body-xs) text-secondary">{opt.label}</span>
        </label>
      ))}
    </div>
  )
}
