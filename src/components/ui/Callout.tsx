import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface CalloutProps {
  children: ReactNode
  icon?: ReactNode
  variant?: 'default' | 'brand' | 'warning' | 'success'
  className?: string
}

const variantMap = {
  default: 'bg-bg-alt border-border text-secondary',
  brand: 'bg-brand-soft border-brand/20 text-brand',
  warning: 'bg-warning/10 border-warning/20 text-warning',
  success: 'bg-success/10 border-success/20 text-success',
} as const

/**
 * Highlighted content block for tips, warnings, or quotes.
 *
 * @example
 * <Callout variant="brand" icon="💡">
 *   Pro tip: You can customize all tokens in a single file.
 * </Callout>
 */
export function Callout({ children, icon, variant = 'default', className }: CalloutProps) {
  return (
    <div className={cn('flex gap-3 px-4 py-3 rounded-(--radius-inner) border-l-4 border', variantMap[variant], className)}>
      {icon && <span className="flex-shrink-0 text-lg mt-0.5">{icon}</span>}
      <div className="text-(length:--font-size-body-sm) leading-relaxed">{children}</div>
    </div>
  )
}
