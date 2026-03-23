import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface ScrollAreaProps {
  children: ReactNode
  maxHeight?: string
  className?: string
}

/**
 * Scrollable container with styled scrollbar.
 *
 * @example
 * <ScrollArea maxHeight="300px">
 *   <LongContent />
 * </ScrollArea>
 */
export function ScrollArea({ children, maxHeight = '300px', className }: ScrollAreaProps) {
  return (
    <div
      className={cn('overflow-y-auto', className)}
      style={{ maxHeight }}
    >
      {children}
    </div>
  )
}
