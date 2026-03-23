import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface FormFieldProps {
  label?: string
  required?: boolean
  hint?: string
  error?: string
  children: ReactNode
  className?: string
}

/**
 * Wrapper that combines label + form control + hint/error into one composable unit.
 * Works with any input component — Input, Select, Textarea, RadioGroup, etc.
 *
 * @example
 * <FormField label="Email" required hint="We'll never share your email">
 *   <Input placeholder="you@example.com" />
 * </FormField>
 *
 * <FormField label="Plan" error="Please select a plan">
 *   <Select options={plans} />
 * </FormField>
 */
export function FormField({ label, required, hint, error, children, className }: FormFieldProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && (
        <label className="text-(length:--font-size-caption) font-medium text-primary">
          {label}
          {required && <span className="text-error ml-0.5">*</span>}
        </label>
      )}
      {children}
      {error && <p className="text-(length:--font-size-tag) text-error">{error}</p>}
      {hint && !error && <p className="text-(length:--font-size-tag) text-muted">{hint}</p>}
    </div>
  )
}
