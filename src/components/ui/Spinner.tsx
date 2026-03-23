import { cn } from '../../lib/cn'

interface SpinnerProps {
  size?: 'xs' | 'sm' | 'md' | 'lg'
  color?: 'brand' | 'white' | 'muted'
  className?: string
}

const sizeMap = {
  xs: 'w-3.5 h-3.5',
  sm: 'w-5 h-5',
  md: 'w-8 h-8',
  lg: 'w-12 h-12',
} as const

const colorMap = {
  brand: 'text-brand',
  white: 'text-white',
  muted: 'text-muted',
} as const

/**
 * Animated loading spinner.
 *
 * @example
 * <Spinner size="md" />
 * <Button disabled><Spinner size="xs" color="white" /> Loading...</Button>
 */
export function Spinner({ size = 'md', color = 'brand', className }: SpinnerProps) {
  return (
    <svg
      className={cn('animate-spin', sizeMap[size], colorMap[color], className)}
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.2" />
      <path
        d="M12 2a10 10 0 019.95 9"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}
