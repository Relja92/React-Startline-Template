import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

const colorMap = {
  brand: 'bg-brand-soft text-brand',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  purple: 'bg-purple/10 text-purple',
  neutral: 'bg-bg-subtle text-secondary',
} as const

const sizeMap = {
  sm: 'text-(length:--font-size-nano) px-(--space-2) py-0.5',
  md: 'text-(length:--font-size-tag) px-(--space-3) py-(--space-1)',
  lg: 'text-(length:--font-size-caption) py-1.5 px-(--space-4)',
} as const

type Color = keyof typeof colorMap
type Size = keyof typeof sizeMap

interface BadgeProps {
  color?: Color
  size?: Size
  icon?: ReactNode
  pill?: boolean
  children: ReactNode
  className?: string
}

/**
 * Inline label for statuses, categories, or highlights.
 *
 * @example
 * <Badge color="brand" size="lg" icon={<span>✨</span>}>500+ Creators</Badge>
 * <Badge color="success" size="sm">Active</Badge>
 * <Badge color="warning">Draft</Badge>
 */
export function Badge({
  color = 'brand',
  size = 'md',
  icon,
  pill = true,
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-semibold',
        colorMap[color],
        sizeMap[size],
        pill ? 'rounded-(--radius-pill)' : 'rounded-(--radius-badge)',
        className
      )}
    >
      {icon}
      {children}
    </span>
  )
}
