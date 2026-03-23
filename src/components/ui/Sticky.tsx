import { type ReactNode, type HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

interface StickyProps extends HTMLAttributes<HTMLDivElement> {
  top?: string
  children: ReactNode
  className?: string
}

/**
 * Wrapper that applies sticky positioning.
 *
 * @example
 * <Sticky top="80px"><SidebarNav /></Sticky>
 */
export function Sticky({ top = '24px', children, className, ...props }: StickyProps) {
  return (
    <div className={cn('sticky', className)} style={{ top }} {...props}>
      {children}
    </div>
  )
}
