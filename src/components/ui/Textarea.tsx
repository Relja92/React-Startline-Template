import { type TextareaHTMLAttributes, forwardRef, useState, useEffect, useRef, useCallback } from 'react'
import { cn } from '../../lib/cn'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  hint?: string
  error?: string
  maxLength?: number
  showCount?: boolean
  autoResize?: boolean
  className?: string
  wrapperClassName?: string
}

/**
 * Textarea with auto-resize, character count, label, and error state.
 *
 * @example
 * <Textarea label="Bio" maxLength={200} showCount autoResize />
 * <Textarea label="Description" error="Required" rows={4} />
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ label, hint, error, maxLength, showCount, autoResize, className, wrapperClassName, onChange, ...props }, ref) {
    const [count, setCount] = useState(0)
    const internalRef = useRef<HTMLTextAreaElement>(null)
    const textareaRef = (ref as React.RefObject<HTMLTextAreaElement>) ?? internalRef

    const resize = useCallback(() => {
      const el = textareaRef.current
      if (el && autoResize) {
        el.style.height = 'auto'
        el.style.height = `${el.scrollHeight}px`
      }
    }, [autoResize, textareaRef])

    useEffect(() => {
      resize()
    }, [resize])

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setCount(e.target.value.length)
      if (autoResize) resize()
      onChange?.(e)
    }

    return (
      <div className={cn('flex flex-col gap-1.5', wrapperClassName)}>
        {label && (
          <label className="text-(length:--font-size-caption) font-medium text-primary">{label}</label>
        )}
        <textarea
          ref={textareaRef}
          maxLength={maxLength}
          onChange={handleChange}
          className={cn(
            'w-full bg-(--color-bg) border border-border rounded-(--radius-inner-sm) px-(--space-input-x) py-(--space-input-y) text-(length:--font-size-body-xs) text-primary placeholder:text-muted outline-none transition-all duration-(--duration-default) focus:border-brand focus:ring-2 focus:ring-brand-ring resize-y min-h-[100px]',
            error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
            autoResize && 'resize-none overflow-hidden',
            className
          )}
          {...props}
        />
        <div className="flex items-center justify-between">
          {error && <p className="text-(length:--font-size-tag) text-red-500">{error}</p>}
          {hint && !error && <p className="text-(length:--font-size-tag) text-muted">{hint}</p>}
          {!error && !hint && <span />}
          {showCount && (
            <span className={cn('text-(length:--font-size-micro) text-muted', maxLength && count > maxLength * 0.9 && 'text-warning')}>
              {count}{maxLength ? `/${maxLength}` : ''}
            </span>
          )}
        </div>
      </div>
    )
  }
)
