import { useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface BannerProps {
  children: ReactNode
  variant?: 'info' | 'success' | 'warning' | 'error' | 'brand'
  dismissible?: boolean
  action?: ReactNode
  icon?: ReactNode
  className?: string
}

const variantStyles = {
  info: 'bg-brand-soft text-brand border-brand/20',
  success: 'bg-success-soft text-success border-success/20',
  warning: 'bg-warning-soft text-warning border-warning/20',
  error: 'bg-error-soft text-error border-error/20',
  brand: 'bg-brand text-white border-brand',
} as const

/**
 * Top-of-page announcement banner, fixed or inline.
 *
 * @example
 * <Banner variant="brand" dismissible action={<Button size="sm" variant="secondary">Learn more</Button>}>
 *   New feature: Command Palette is now available!
 * </Banner>
 *
 * <Banner variant="warning">
 *   Scheduled maintenance on March 25th, 2-4am UTC.
 * </Banner>
 */
export function Banner({
  children,
  variant = 'info',
  dismissible = false,
  action,
  icon,
  className,
}: BannerProps) {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  return (
    <div
      className={cn(
        'flex items-center justify-center gap-3 px-(--space-4) py-(--space-2-5) text-(length:--font-size-small) font-medium border-b',
        variantStyles[variant],
        className
      )}
      role="banner"
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span className="text-center">{children}</span>
      {action && <span className="flex-shrink-0">{action}</span>}
      {dismissible && (
        <button
          onClick={() => setVisible(false)}
          className={cn(
            'flex-shrink-0 ml-2 opacity-70 hover:opacity-100 transition-opacity',
          )}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M4 4l6 6M10 4l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </div>
  )
}
