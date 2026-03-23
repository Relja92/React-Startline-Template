import { type InputHTMLAttributes, type TextareaHTMLAttributes, forwardRef } from 'react'
import { cn } from '../../lib/cn'

interface InputBaseProps {
  label?: string
  hint?: string
  error?: string
  className?: string
  wrapperClassName?: string
}

type InputFieldProps = InputBaseProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, keyof InputBaseProps> & {
    multiline?: false
  }

type TextAreaProps = InputBaseProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, keyof InputBaseProps> & {
    multiline: true
  }

export type InputProps = InputFieldProps | TextAreaProps

const inputClasses =
  'w-full bg-(--color-bg-input) border border-border rounded-(--radius-inner-sm) px-(--space-input-x) py-(--space-input-y) text-(length:--font-size-body-xs) text-primary placeholder:text-muted outline-none transition-all duration-(--duration-default) focus:border-brand focus:ring-2 focus:ring-brand-ring'

/**
 * Text input with label, hint text, and error state.
 * Pass `multiline` to render a `<textarea>` instead.
 *
 * @example
 * <Input label="Email" placeholder="you@example.com" />
 * <Input label="Bio" multiline rows={4} />
 * <Input label="Name" error="Required field" />
 */
export const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>(
  function Input(props, ref) {
    const { label, hint, error, className, wrapperClassName, ...rest } = props
    const isMultiline = 'multiline' in rest && rest.multiline
    if ('multiline' in rest) delete (rest as Record<string, unknown>).multiline

    return (
      <div className={cn('flex flex-col gap-1.5', wrapperClassName)}>
        {label && (
          <label className="text-(length:--font-size-caption) font-medium text-primary">
            {label}
          </label>
        )}
        {isMultiline ? (
          <textarea
            ref={ref as React.Ref<HTMLTextAreaElement>}
            className={cn(inputClasses, 'resize-y min-h-[100px]', error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20', className)}
            {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input
            ref={ref as React.Ref<HTMLInputElement>}
            className={cn(inputClasses, error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20', className)}
            {...(rest as InputHTMLAttributes<HTMLInputElement>)}
          />
        )}
        {error && <p className="text-(length:--font-size-tag) text-red-500">{error}</p>}
        {hint && !error && <p className="text-(length:--font-size-tag) text-muted">{hint}</p>}
      </div>
    )
  }
)
