import { cn } from '../../lib/cn'

interface StatsRowItem {
  value: string
  label: string
}

interface StatsRowProps {
  items: StatsRowItem[]
  className?: string
}

/**
 * Horizontal row of 3-4 stats — "500+ users, 99.9% uptime".
 *
 * @example
 * <StatsRow items={[
 *   { value: '500+', label: 'Creators' },
 *   { value: '99.9%', label: 'Uptime' },
 *   { value: '50K+', label: 'Members' },
 * ]} />
 */
export function StatsRow({ items, className }: StatsRowProps) {
  return (
    <div className={cn('flex flex-wrap justify-center gap-8 md:gap-16', className)}>
      {items.map((item) => (
        <div key={item.label} className="text-center">
          <div className="text-(length:--font-size-h2-mobile) md:text-(length:--font-size-h2) font-extrabold text-primary tracking-tight">
            {item.value}
          </div>
          <div className="text-(length:--font-size-small) text-secondary mt-1">{item.label}</div>
        </div>
      ))}
    </div>
  )
}
