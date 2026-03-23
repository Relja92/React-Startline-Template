import { cn } from '../../lib/cn'
import { Avatar } from './Avatar'

interface TestimonialCardProps {
  quote: string
  name: string
  role?: string
  company?: string
  avatarColor?: 'brand' | 'purple' | 'success' | 'warning' | 'neutral'
  rating?: number
  className?: string
}

/**
 * Testimonial card with quote, avatar, name, and optional star rating.
 *
 * @example
 * <TestimonialCard
 *   quote="This template saved us weeks of work."
 *   name="Sarah Chen"
 *   role="CTO"
 *   company="Acme Inc"
 *   rating={5}
 * />
 */
export function TestimonialCard({ quote, name, role, company, avatarColor = 'brand', rating, className }: TestimonialCardProps) {
  return (
    <div className={cn('bg-(--color-bg) rounded-(--radius-card-lg) border border-border p-6 flex flex-col', className)}>
      {rating && (
        <div className="flex gap-0.5 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill={i < rating ? 'var(--color-warning)' : 'var(--color-border)'}>
              <path d="M8 1.5l2.09 4.26L15 6.46l-3.5 3.42.83 4.82L8 12.26 3.67 14.7l.83-4.82L1 6.46l4.91-.7L8 1.5z" />
            </svg>
          ))}
        </div>
      )}
      <blockquote className="text-(length:--font-size-body-sm) text-secondary leading-relaxed flex-1 mb-5">
        "{quote}"
      </blockquote>
      <div className="flex items-center gap-3">
        <Avatar name={name} size="md" color={avatarColor} />
        <div>
          <div className="text-(length:--font-size-body-xs) font-semibold text-primary">{name}</div>
          {(role || company) && (
            <div className="text-(length:--font-size-tag) text-muted">
              {role}{role && company && ' at '}{company}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
