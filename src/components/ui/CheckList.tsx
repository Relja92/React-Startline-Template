import { cn } from '../../lib/cn'

interface CheckListProps {
  items: string[]
  /** Number of grid columns on sm+ screens */
  columns?: 1 | 2
  size?: 'sm' | 'md'
  className?: string
}

const CheckIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 10 10" fill="none">
    <path
      d="M2 5l2.5 2.5L8 3"
      stroke="var(--color-brand)"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

/**
 * Checkmark bullet list for feature descriptions.
 *
 * @example
 * <CheckList items={['Fast setup', 'No code required', '24/7 support']} />
 * <CheckList items={features} columns={2} size="sm" />
 */
export function CheckList({
  items,
  columns = 1,
  size = 'md',
  className,
}: CheckListProps) {
  const textSize = size === 'sm' ? 'text-(length:--font-size-small)' : 'text-(length:--font-size-body-xs)'
  const iconWrapper = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'
  const iconSize = size === 'sm' ? 10 : 10

  return (
    <div
      className={cn(
        columns === 2 ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5' : 'space-y-3',
        className
      )}
    >
      {items.map((item) => (
        <div key={item} className={cn('flex items-center gap-2.5', textSize, 'text-secondary')}>
          <div
            className={cn(
              'rounded-full bg-brand-soft flex items-center justify-center flex-shrink-0',
              iconWrapper
            )}
          >
            <CheckIcon size={iconSize} />
          </div>
          {item}
        </div>
      ))}
    </div>
  )
}
