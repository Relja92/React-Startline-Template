import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

const sizeMap = {
  sm: 'w-(--size-icon-sm) h-(--size-icon-sm)',
  md: 'w-(--size-icon-md) h-(--size-icon-md)',
  lg: 'w-(--size-icon-lg) h-(--size-icon-lg)',
  xl: 'w-(--size-icon-xl) h-(--size-icon-xl)',
} as const

const colorMap = {
  brand: 'bg-brand-soft',
  success: 'bg-success/10',
  warning: 'bg-warning/10',
  purple: 'bg-purple/10',
  neutral: 'bg-bg-subtle',
} as const

type Size = keyof typeof sizeMap
type Color = keyof typeof colorMap

interface IconBoxProps {
  size?: Size
  color?: Color
  hoverable?: boolean
  children: ReactNode
  className?: string
}

/**
 * Rounded container for icons with background color and optional hover scale.
 *
 * @example
 * <IconBox size="lg" color="brand" hoverable>
 *   <UsersIcon />
 * </IconBox>
 */
export function IconBox({
  size = 'lg',
  color = 'brand',
  hoverable = false,
  children,
  className,
}: IconBoxProps) {
  return (
    <div
      className={cn(
        'rounded-(--radius-inner) flex items-center justify-center',
        sizeMap[size],
        colorMap[color],
        hoverable && 'transition-transform duration-(--duration-moderate) group-hover:scale-110',
        className
      )}
    >
      {children}
    </div>
  )
}
