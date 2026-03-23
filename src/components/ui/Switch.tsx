import { cn } from '../../lib/cn'

interface SwitchProps {
  checked: boolean
  onChange: (checked: boolean) => void
  labelOn?: string
  labelOff?: string
  disabled?: boolean
  className?: string
}

/**
 * Labeled on/off switch with text on both sides.
 *
 * @example
 * <Switch checked={active} onChange={setActive} labelOff="Inactive" labelOn="Active" />
 * <Switch checked={mode} onChange={setMode} labelOff="Monthly" labelOn="Annual" />
 */
export function Switch({ checked, onChange, labelOn = 'On', labelOff = 'Off', disabled = false, className }: SwitchProps) {
  return (
    <div className={cn('inline-flex items-center gap-3', disabled && 'opacity-(--opacity-disabled) cursor-not-allowed', className)}>
      <span className={cn('text-(length:--font-size-body-xs) font-medium transition-colors', !checked ? 'text-primary' : 'text-muted')}>
        {labelOff}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={cn(
          'relative inline-flex w-11 h-6 flex-shrink-0 rounded-full transition-colors duration-(--duration-default)',
          checked ? 'bg-brand' : 'bg-border-strong'
        )}
      >
        <span className={cn(
          'pointer-events-none inline-block w-5 h-5 rounded-full bg-white shadow-(--shadow-sm) transform transition-transform duration-(--duration-default) mt-[2px] ml-[2px]',
          checked && 'translate-x-5'
        )} />
      </button>
      <span className={cn('text-(length:--font-size-body-xs) font-medium transition-colors', checked ? 'text-primary' : 'text-muted')}>
        {labelOn}
      </span>
    </div>
  )
}
