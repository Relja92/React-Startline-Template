import { type ReactNode, type HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

interface StackProps extends HTMLAttributes<HTMLDivElement> {
  direction?: 'vertical' | 'horizontal'
  gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  align?: 'start' | 'center' | 'end' | 'stretch'
  justify?: 'start' | 'center' | 'end' | 'between'
  children: ReactNode
  className?: string
}

const gapMap = { xs: 'gap-1', sm: 'gap-2', md: 'gap-4', lg: 'gap-6', xl: 'gap-8' } as const
const alignMap = { start: 'items-start', center: 'items-center', end: 'items-end', stretch: 'items-stretch' } as const
const justifyMap = { start: 'justify-start', center: 'justify-center', end: 'justify-end', between: 'justify-between' } as const

/**
 * Flex stack for vertical or horizontal layouts with consistent gap.
 *
 * @example
 * <Stack gap="md">
 *   <Card /><Card /><Card />
 * </Stack>
 * <Stack direction="horizontal" gap="sm" align="center">
 *   <Avatar /><span>Name</span>
 * </Stack>
 */
export function Stack({ direction = 'vertical', gap = 'md', align, justify, children, className, ...props }: StackProps) {
  return (
    <div
      className={cn(
        'flex',
        direction === 'vertical' ? 'flex-col' : 'flex-row',
        gapMap[gap],
        align && alignMap[align],
        justify && justifyMap[justify],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
