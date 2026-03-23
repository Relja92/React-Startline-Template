import { type ReactNode, type HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

const paddingMap = {
  none: '',
  sm: 'p-(--space-4)',
  md: 'p-(--space-card-padding)',
  lg: 'p-(--space-7)',
  xl: 'p-(--space-10) md:p-(--space-card-padding-lg)',
} as const

const hoverMap = {
  none: '',
  lift: 'hover:-translate-y-1 hover:shadow-(--shadow-lg)',
  glow: 'hover:border-brand hover:shadow-(--shadow-card-hover)',
  both: 'hover:-translate-y-1 hover:border-brand hover:shadow-(--shadow-card-hover)',
} as const

type Padding = keyof typeof paddingMap
type Hover = keyof typeof hoverMap

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: Padding
  hover?: Hover
  rounded?: 'default' | 'lg'
  bordered?: boolean
  children: ReactNode
  className?: string
}

/**
 * Flexible card container with padding, hover, and border presets.
 *
 * @example
 * <Card padding="md" hover="glow">
 *   <h3>Feature</h3>
 *   <p>Description</p>
 * </Card>
 *
 * <Card padding="xl" rounded="lg" hover="none">
 *   <CTA content />
 * </Card>
 */
export function Card({
  padding = 'md',
  hover = 'none',
  rounded = 'default',
  bordered = true,
  children,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'bg-(--color-bg) transition-all duration-(--duration-moderate)',
        rounded === 'lg' ? 'rounded-(--radius-card-lg)' : 'rounded-(--radius-card)',
        bordered && 'border border-border',
        paddingMap[padding],
        hoverMap[hover],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
