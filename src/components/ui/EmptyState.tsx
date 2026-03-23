import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface EmptyStateProps {
  icon?: ReactNode
  title: string
  description?: string
  action?: ReactNode
  className?: string
}

const defaultIcon = (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <rect x="4" y="8" width="40" height="32" rx="4" stroke="var(--color-border-strong)" strokeWidth="2" />
    <path d="M16 24h16M20 30h8" stroke="var(--color-muted)" strokeWidth="2" strokeLinecap="round" />
    <circle cx="24" cy="18" r="3" stroke="var(--color-muted)" strokeWidth="2" />
  </svg>
)

/**
 * Placeholder for empty lists, search results, or first-time states.
 *
 * @example
 * <EmptyState
 *   title="No members yet"
 *   description="Invite your first member to get started."
 *   action={<Button size="sm">Invite member</Button>}
 * />
 */
export function EmptyState({
  icon = defaultIcon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-16 px-6 text-center', className)}>
      <div className="mb-4 opacity-(--opacity-muted)">{icon}</div>
      <h3 className="text-(length:--font-size-card-title-sm) font-bold text-primary mb-1">{title}</h3>
      {description && (
        <p className="text-(length:--font-size-small) text-secondary max-w-xs mb-5">{description}</p>
      )}
      {action}
    </div>
  )
}
