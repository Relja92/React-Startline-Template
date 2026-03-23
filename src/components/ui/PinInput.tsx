import { useState, useRef, useCallback } from 'react'
import { cn } from '../../lib/cn'

interface PinInputProps {
  length?: number
  onComplete?: (value: string) => void
  mask?: boolean
  disabled?: boolean
  error?: boolean
  className?: string
}

/**
 * OTP / verification code input with individual digit boxes.
 *
 * @example
 * <PinInput length={6} onComplete={(code) => verify(code)} />
 * <PinInput length={4} mask error />
 */
export function PinInput({
  length = 6,
  onComplete,
  mask = false,
  disabled = false,
  error = false,
  className,
}: PinInputProps) {
  const [values, setValues] = useState<string[]>(Array(length).fill(''))
  const refs = useRef<(HTMLInputElement | null)[]>(Array(length).fill(null))

  const focusAt = useCallback((index: number) => {
    refs.current[index]?.focus()
  }, [])

  const handleChange = (index: number, char: string) => {
    if (disabled) return
    const digit = char.replace(/\D/g, '').slice(-1)
    const next = [...values]
    next[index] = digit
    setValues(next)

    if (digit && index < length - 1) {
      focusAt(index + 1)
    }

    const complete = next.every((v) => v !== '')
    if (complete) onComplete?.(next.join(''))
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !values[index] && index > 0) {
      focusAt(index - 1)
      const next = [...values]
      next[index - 1] = ''
      setValues(next)
    }
    if (e.key === 'ArrowLeft' && index > 0) focusAt(index - 1)
    if (e.key === 'ArrowRight' && index < length - 1) focusAt(index + 1)
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length)
    if (!pasted) return
    const next = [...values]
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i]
    }
    setValues(next)
    focusAt(Math.min(pasted.length, length - 1))
    if (pasted.length === length) onComplete?.(next.join(''))
  }

  return (
    <div className={cn('flex gap-2', className)}>
      {values.map((val, i) => (
        <input
          key={i}
          ref={(el) => { refs.current[i] = el }}
          type={mask ? 'password' : 'text'}
          inputMode="numeric"
          maxLength={1}
          value={val}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={i === 0 ? handlePaste : undefined}
          onFocus={(e) => e.target.select()}
          disabled={disabled}
          className={cn(
            'w-11 h-12 text-center rounded-(--radius-inner-sm) border text-(length:--font-size-card-title-lg) font-bold text-primary outline-none transition-all duration-(--duration-default) focus:ring-2',
            error
              ? 'border-error focus:border-error focus:ring-error/20'
              : 'border-border focus:border-brand focus:ring-brand-ring',
            disabled && 'opacity-(--opacity-disabled) cursor-not-allowed bg-bg-subtle'
          )}
        />
      ))}
    </div>
  )
}
