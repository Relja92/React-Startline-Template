import { cn } from '../../lib/cn'

const sizeMap = {
  xs: 'w-(--size-avatar-xs) h-(--size-avatar-xs) text-[9px]',
  sm: 'w-(--size-avatar-sm) h-(--size-avatar-sm) text-(length:--font-size-micro)',
  md: 'w-(--size-avatar-md) h-(--size-avatar-md) text-(length:--font-size-tag)',
  lg: 'w-(--size-avatar-lg) h-(--size-avatar-lg) text-(length:--font-size-body-xs)',
  xl: 'w-(--size-avatar-xl) h-(--size-avatar-xl) text-(length:--font-size-card-title-sm)',
} as const

const colorMap = {
  brand: 'bg-brand-soft text-brand',
  purple: 'bg-purple/10 text-purple',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  neutral: 'bg-bg-subtle text-secondary',
} as const

type Size = keyof typeof sizeMap
type Color = keyof typeof colorMap

interface AvatarProps {
  name: string
  src?: string
  size?: Size
  color?: Color
  status?: 'online' | 'offline' | 'away'
  className?: string
}

/**
 * Circular avatar with initials fallback, optional image, and status dot.
 *
 * @example
 * <Avatar name="Alex Johnson" size="md" color="brand" />
 * <Avatar name="Sarah" src="/avatars/sarah.jpg" size="lg" status="online" />
 */
export function Avatar({
  name,
  src,
  size = 'md',
  color = 'brand',
  status,
  className,
}: AvatarProps) {
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div className={cn('relative inline-flex', className)}>
      <div
        className={cn(
          'rounded-full flex items-center justify-center font-bold flex-shrink-0',
          sizeMap[size],
          colorMap[color]
        )}
      >
        {src ? (
          <img
            src={src}
            alt={name}
            className="w-full h-full rounded-full object-cover"
          />
        ) : (
          initials
        )}
      </div>
      {status && (
        <span
          className={cn(
            'absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white',
            status === 'online' && 'bg-success',
            status === 'offline' && 'bg-muted',
            status === 'away' && 'bg-warning'
          )}
        />
      )}
    </div>
  )
}
