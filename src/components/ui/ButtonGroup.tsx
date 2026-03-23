import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface ButtonGroupProps {
  align?: 'center' | 'left' | 'right'
  children: ReactNode
  className?: string
}

/**
 * Horizontal button group with responsive wrapping.
 *
 * @example
 * <ButtonGroup align="center">
 *   <Button variant="primary" size="lg">Get started</Button>
 *   <Button variant="secondary" size="lg">Learn more</Button>
 * </ButtonGroup>
 */
export function ButtonGroup({
  align = 'center',
  children,
  className,
}: ButtonGroupProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-4',
        align === 'center' && 'justify-center',
        align === 'right' && 'justify-end',
        className
      )}
    >
      {children}
    </div>
  )
}
