import { type ReactNode, type HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

interface WrapProps extends HTMLAttributes<HTMLDivElement> {
  gap?: 'xs' | 'sm' | 'md' | 'lg'
  children: ReactNode
  className?: string
}

const gapMap = { xs: 'gap-1', sm: 'gap-2', md: 'gap-3', lg: 'gap-4' } as const

/**
 * Flex wrap container with gap — for tags, buttons, pills.
 *
 * @example
 * <Wrap gap="sm">
 *   <Tag>React</Tag><Tag>TypeScript</Tag><Tag>Tailwind</Tag>
 * </Wrap>
 */
export function Wrap({ gap = 'md', children, className, ...props }: WrapProps) {
  return (
    <div className={cn('flex flex-wrap', gapMap[gap], className)} {...props}>
      {children}
    </div>
  )
}
