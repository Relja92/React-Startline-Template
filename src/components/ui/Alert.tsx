import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

type AlertVariant = 'info' | 'success' | 'warning' | 'error'

interface AlertProps {
  variant?: AlertVariant
  title?: string
  children: ReactNode
  dismissible?: boolean
  onDismiss?: () => void
  icon?: ReactNode
  className?: string
}

const variantStyles: Record<AlertVariant, string> = {
  info: 'bg-brand-soft border-brand/20 text-brand',
  success: 'bg-success/10 border-success/20 text-success',
  warning: 'bg-warning/10 border-warning/20 text-warning',
  error: 'bg-red-500/10 border-red-500/20 text-red-500',
}

const defaultIcons: Record<AlertVariant, ReactNode> = {
  info: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 7v4M9 5.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  success: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6 9l2 2L12 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  warning: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M9 3l7 12H2L9 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M9 8v2.5M9 12.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  error: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6.5 6.5l5 5M11.5 6.5l-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
}

/**
 * Persistent inline alert banner with variant styling.
 *
 * @example
 * <Alert variant="warning" title="Trial expiring">
 *   Your free trial ends in 3 days. Upgrade to keep access.
 * </Alert>
 *
 * <Alert variant="success" dismissible onDismiss={() => {}}>
 *   Changes saved successfully.
 * </Alert>
 */
export function Alert({
  variant = 'info',
  title,
  children,
  dismissible = false,
  onDismiss,
  icon,
  className,
}: AlertProps) {
  return (
    <div
      className={cn(
        'flex gap-3 px-(--space-4) py-(--space-3) rounded-(--radius-inner) border',
        variantStyles[variant],
        className
      )}
      role="alert"
    >
      <div className="flex-shrink-0 mt-0.5">
        {icon ?? defaultIcons[variant]}
      </div>
      <div className="flex-1 min-w-0">
        {title && (
          <div className="text-(length:--font-size-body-xs) font-semibold mb-0.5">{title}</div>
        )}
        <div className="text-(length:--font-size-small) opacity-90">{children}</div>
      </div>
      {dismissible && (
        <button onClick={onDismiss} className="flex-shrink-0 opacity-(--opacity-muted) hover:opacity-100 transition-opacity mt-0.5">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M4 4l6 6M10 4l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </div>
  )
}
