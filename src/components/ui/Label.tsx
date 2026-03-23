import { type LabelHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean
  className?: string
}

/**
 * Standalone form label with optional required indicator.
 *
 * @example
 * <Label htmlFor="email" required>Email address</Label>
 * <Input id="email" />
 */
export function Label({ required, children, className, ...props }: LabelProps) {
  return (
    <label
      className={cn('text-(length:--font-size-caption) font-medium text-primary', className)}
      {...props}
    >
      {children}
      {required && <span className="text-red-500 ml-0.5">*</span>}
    </label>
  )
}
