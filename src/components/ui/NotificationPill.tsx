import { cn } from '../../lib/cn'

interface NotificationPillProps {
  text: string
  icon?: 'plus' | 'check' | 'star'
  color?: 'success' | 'brand' | 'warning'
  animate?: 'float-1' | 'float-2' | 'float-3' | 'none'
  delay?: string
  className?: string
}

const icons = {
  plus: (color: string) => (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
      <path d="M5 2v6M2 5h6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  check: (color: string) => (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
      <path d="M2 5l2.5 2.5L8 3" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  star: () => <span className="text-[10px]">⭐</span>,
}

const colorTextMap = {
  success: 'text-success',
  brand: 'text-brand',
  warning: 'text-warning',
} as const

const colorBgMap = {
  success: 'bg-success/10',
  brand: 'bg-brand-soft',
  warning: 'bg-warning/10',
} as const

const colorStrokeMap = {
  success: 'var(--color-success)',
  brand: 'var(--color-brand)',
  warning: 'var(--color-warning)',
} as const

const animateMap = {
  'float-1': 'animate-float-1',
  'float-2': 'animate-float-2',
  'float-3': 'animate-float-3',
  none: '',
} as const

/**
 * Floating notification pill with icon, animation, and color.
 *
 * @example
 * <NotificationPill text="+$49.99" icon="plus" color="success" animate="float-1" />
 * <NotificationPill text="Subscribed!" icon="check" color="brand" />
 */
export function NotificationPill({
  text,
  icon = 'plus',
  color = 'success',
  animate = 'float-1',
  delay,
  className,
}: NotificationPillProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 bg-(--color-bg) rounded-(--radius-pill) shadow-(--shadow-lg) border border-border px-3 py-1.5 text-(length:--font-size-tag) font-semibold',
        colorTextMap[color],
        animateMap[animate],
        className
      )}
      style={delay ? { animationDelay: delay } : undefined}
    >
      <div
        className={cn(
          'w-5 h-5 rounded-full flex items-center justify-center',
          colorBgMap[color]
        )}
      >
        {icons[icon](colorStrokeMap[color])}
      </div>
      {text}
    </div>
  )
}
