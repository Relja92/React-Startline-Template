import { cn } from '../../lib/cn'

interface TagProps {
  children: string
  color?: 'brand' | 'success' | 'warning' | 'purple' | 'neutral'
  removable?: boolean
  onRemove?: () => void
  className?: string
}

const colorMap = {
  brand: 'bg-brand-soft text-brand',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  purple: 'bg-purple/10 text-purple',
  neutral: 'bg-bg-subtle text-secondary',
} as const

/**
 * Interactive tag/chip with optional remove button. For filters, categories, multi-select.
 *
 * @example
 * <Tag color="brand" removable onRemove={() => remove(id)}>React</Tag>
 * <Tag color="purple">Premium</Tag>
 */
export function Tag({
  children,
  color = 'neutral',
  removable = false,
  onRemove,
  className,
}: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 text-(length:--font-size-tag) font-medium px-2.5 py-1 rounded-(--radius-badge) transition-colors',
        colorMap[color],
        className
      )}
    >
      {children}
      {removable && (
        <button
          onClick={onRemove}
          className="flex-shrink-0 w-3.5 h-3.5 rounded-full flex items-center justify-center opacity-50 hover:opacity-100 transition-opacity ml-0.5"
        >
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
            <path d="M2 2l4 4M6 2l-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </span>
  )
}
