import { cn } from '../../lib/cn'

interface RatingProps {
  value: number
  max?: number
  onChange?: (value: number) => void
  size?: 'sm' | 'md' | 'lg'
  readonly?: boolean
  className?: string
}

const sizeMap = { sm: 14, md: 20, lg: 28 } as const

/**
 * Star rating display or input.
 *
 * @example
 * <Rating value={4} readonly />
 * <Rating value={rating} onChange={setRating} size="lg" />
 */
export function Rating({ value, max = 5, onChange, size = 'md', readonly = false, className }: RatingProps) {
  const s = sizeMap[size]

  return (
    <div className={cn('inline-flex gap-0.5', readonly ? '' : 'cursor-pointer', className)} role="radiogroup" aria-label="Rating">
      {Array.from({ length: max }).map((_, i) => {
        const filled = i < value
        return (
          <button
            key={i}
            type="button"
            disabled={readonly}
            onClick={() => onChange?.(i + 1)}
            className={cn(
              'transition-transform duration-(--duration-fast)',
              !readonly && 'hover:scale-110',
              readonly && 'cursor-default'
            )}
            aria-label={`${i + 1} star${i !== 0 ? 's' : ''}`}
          >
            <svg width={s} height={s} viewBox="0 0 16 16" fill={filled ? 'var(--color-warning)' : 'none'} stroke={filled ? 'var(--color-warning)' : 'var(--color-border-strong)'} strokeWidth="1.2">
              <path d="M8 1.5l2.09 4.26L15 6.46l-3.5 3.42.83 4.82L8 12.26 3.67 14.7l.83-4.82L1 6.46l4.91-.7L8 1.5z" />
            </svg>
          </button>
        )
      })}
    </div>
  )
}
