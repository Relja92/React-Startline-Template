import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface SplitSectionProps {
  left: ReactNode
  right: ReactNode
  /** Swap visual order (right content appears first on desktop) */
  reversed?: boolean
  className?: string
}

/**
 * Two-column layout for content + visual pairings.
 * Stacks vertically on mobile.
 *
 * @example
 * <SplitSection
 *   left={<div><h3>Title</h3><p>Description</p></div>}
 *   right={<MockupImage />}
 *   reversed
 * />
 */
export function SplitSection({
  left,
  right,
  reversed = false,
  className,
}: SplitSectionProps) {
  return (
    <div className={cn('flex flex-col lg:flex-row items-center gap-12', className)}>
      <div className={cn('flex-1', reversed ? 'order-2 lg:order-1' : 'order-2 lg:order-2')}>
        {left}
      </div>
      <div className={cn('flex-1', reversed ? 'order-1 lg:order-2' : 'order-1 lg:order-1')}>
        {right}
      </div>
    </div>
  )
}
