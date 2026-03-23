import { cn } from '../../lib/cn'

interface CheckboxProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label?: string
  disabled?: boolean
  className?: string
}

/**
 * Checkbox with optional label.
 *
 * @example
 * const [agreed, setAgreed] = useState(false)
 * <Checkbox checked={agreed} onChange={setAgreed} label="I agree to the terms" />
 */
export function Checkbox({
  checked,
  onChange,
  label,
  disabled = false,
  className,
}: CheckboxProps) {
  return (
    <label
      className={cn(
        'inline-flex items-center gap-2.5 cursor-pointer select-none',
        disabled && 'opacity-(--opacity-disabled) cursor-not-allowed',
        className
      )}
    >
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={cn(
          'w-[18px] h-[18px] rounded flex items-center justify-center border transition-all duration-(--duration-default) flex-shrink-0',
          checked
            ? 'bg-brand border-brand'
            : 'bg-(--color-bg) border-border-strong hover:border-brand'
        )}
      >
        {checked && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M2.5 6l2.5 2.5L9.5 4"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>
      {label && (
        <span className="text-(length:--font-size-body-xs) text-secondary">{label}</span>
      )}
    </label>
  )
}
