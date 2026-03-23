import { cn } from '../../lib/cn'

interface ToggleProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label?: string
  size?: 'sm' | 'md'
  disabled?: boolean
  className?: string
}

/**
 * Toggle switch with optional label.
 *
 * @example
 * const [annual, setAnnual] = useState(false)
 * <Toggle checked={annual} onChange={setAnnual} label="Annual billing" />
 */
export function Toggle({
  checked,
  onChange,
  label,
  size = 'md',
  disabled = false,
  className,
}: ToggleProps) {
  const trackSize = size === 'sm' ? 'w-8 h-[18px]' : 'w-11 h-6'
  const thumbSize = size === 'sm' ? 'w-3.5 h-3.5' : 'w-5 h-5'
  const translate = size === 'sm' ? 'translate-x-3.5' : 'translate-x-5'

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
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={cn(
          'relative inline-flex flex-shrink-0 rounded-full transition-colors duration-(--duration-default) ease-in-out',
          trackSize,
          checked ? 'bg-brand' : 'bg-border-strong'
        )}
      >
        <span
          className={cn(
            'pointer-events-none inline-block rounded-full bg-white shadow-(--shadow-sm) transform transition-transform duration-(--duration-default) ease-in-out',
            thumbSize,
            'mt-[2px] ml-[2px]',
            checked && translate
          )}
        />
      </button>
      {label && (
        <span className="text-(length:--font-size-body-xs) text-secondary">{label}</span>
      )}
    </label>
  )
}
