import { cn } from '../../lib/cn'

interface DividerProps {
  orientation?: 'horizontal' | 'vertical'
  label?: string
  className?: string
}

/**
 * Visual separator with optional centered label.
 *
 * @example
 * <Divider />
 * <Divider label="or" />
 * <Divider orientation="vertical" />
 */
export function Divider({
  orientation = 'horizontal',
  label,
  className,
}: DividerProps) {
  if (orientation === 'vertical') {
    return <div className={cn('w-px bg-border self-stretch', className)} />
  }

  if (label) {
    return (
      <div className={cn('flex items-center gap-3', className)}>
        <div className="flex-1 h-px bg-border" />
        <span className="text-(length:--font-size-tag) text-muted font-medium flex-shrink-0">{label}</span>
        <div className="flex-1 h-px bg-border" />
      </div>
    )
  }

  return <div className={cn('h-px bg-border w-full', className)} />
}
