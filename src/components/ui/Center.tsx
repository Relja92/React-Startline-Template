import { type ReactNode, type HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

interface CenterProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  className?: string
}

/**
 * Centers content on both axes.
 *
 * @example
 * <Center className="h-64">
 *   <Spinner size="lg" />
 * </Center>
 */
export function Center({ children, className, ...props }: CenterProps) {
  return (
    <div className={cn('flex items-center justify-center', className)} {...props}>
      {children}
    </div>
  )
}
