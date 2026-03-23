import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { CheckList } from './CheckList'
import { Badge } from './Badge'
import { Button } from './Button'

interface PricingCardProps {
  name: string
  price: string
  period?: string
  description?: string
  features: string[]
  cta?: string
  badge?: string
  highlighted?: boolean
  /** Image URL for the card header */
  headerImage?: string
  onSelect?: () => void
  className?: string
  children?: ReactNode
}

/**
 * Pricing tier card with optional header image, price, feature checklist, and CTA.
 *
 * @example
 * <PricingCard
 *   name="Pro"
 *   price="$29"
 *   features={['Unlimited content', 'Priority support']}
 *   highlighted
 *   badge="Popular"
 * />
 */
export function PricingCard({
  name,
  price,
  period = '/month',
  description,
  features,
  cta = 'Subscribe Now',
  badge,
  highlighted = false,
  headerImage,
  onSelect,
  className,
}: PricingCardProps) {
  return (
    <div
      className={cn(
        'relative bg-(--color-bg) rounded-(--radius-card-lg) border transition-all duration-(--duration-moderate)',
        highlighted ? 'border-brand shadow-(--shadow-xl)' : 'border-border shadow-(--shadow-sm) hover:shadow-(--shadow-md)',
        className
      )}
    >
      {headerImage && (
        <div className="h-20 relative rounded-t-(--radius-card-lg) overflow-hidden">
          <img src={headerImage} alt={name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/10" />
          <div className="absolute bottom-3 left-4">
            <div className="text-white text-(length:--font-size-micro) font-medium opacity-80 uppercase">
              {name}
            </div>
          </div>
        </div>
      )}

      <div className="p-6">
        <div className="flex items-start justify-between mb-1">
          {!headerImage && (
            <h3 className="text-(length:--font-size-card-title-lg) font-bold text-primary">
              {name}
            </h3>
          )}
          {badge && (
            <Badge color="warning" size="sm">
              {badge}
            </Badge>
          )}
        </div>

        {description && (
          <p className="text-(length:--font-size-small) text-secondary mb-4">{description}</p>
        )}

        <div className="mb-5">
          <span className="text-(length:--font-size-price) font-extrabold text-primary">
            {price}
          </span>
          <span className="text-(length:--font-size-caption) text-muted">{period}</span>
        </div>

        <CheckList items={features} size="sm" className="mb-6" />

        <Button
          variant={highlighted ? 'primary' : 'secondary'}
          size="md"
          pill={false}
          className="w-full"
          onClick={onSelect}
        >
          {cta}
        </Button>
      </div>
    </div>
  )
}
