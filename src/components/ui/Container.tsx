import { type ReactNode, type HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

const maxWidthMap = {
  xs: 'max-w-(--size-container-xs)',
  sm: 'max-w-(--size-container-sm)',
  md: 'max-w-(--size-container)',
  full: 'max-w-full',
} as const

type MaxWidth = keyof typeof maxWidthMap

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: MaxWidth
  children: ReactNode
  className?: string
}

/**
 * Centered max-width container with responsive padding.
 *
 * @example
 * <Container size="md">Full-width section content</Container>
 * <Container size="xs">Narrow content like FAQ</Container>
 */
export function Container({
  size = 'md',
  children,
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn('mx-auto px-(--space-page-x)', maxWidthMap[size], className)}
      {...props}
    >
      {children}
    </div>
  )
}
