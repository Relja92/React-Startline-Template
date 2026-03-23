import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface SuccessStateProps {
  icon?: ReactNode
  title: string
  description?: string
  action?: ReactNode
  className?: string
}

const defaultIcon = (
  <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center">
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path d="M8 16l6 6L24 10" stroke="var(--color-success)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
)

/**
 * Success/completion state — opposite of EmptyState.
 *
 * @example
 * <SuccessState
 *   title="Payment complete!"
 *   description="You'll receive a confirmation email shortly."
 *   action={<Button>Go to dashboard</Button>}
 * />
 */
export function SuccessState({ icon = defaultIcon, title, description, action, className }: SuccessStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-16 px-6 text-center', className)}>
      <div className="mb-5">{icon}</div>
      <h3 className="text-(length:--font-size-card-title-lg) font-bold text-primary mb-1">{title}</h3>
      {description && <p className="text-(length:--font-size-small) text-secondary max-w-xs mb-5">{description}</p>}
      {action}
    </div>
  )
}
