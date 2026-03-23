import { cn } from '../../lib/cn'

interface AvatarGroupItem {
  name: string
  image?: string
}

interface AvatarGroupProps {
  avatars: AvatarGroupItem[]
  max?: number
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeMap = {
  sm: 'w-7 h-7 text-[10px]',
  md: 'w-8 h-8 text-(length:--font-size-micro)',
  lg: 'w-10 h-10 text-(length:--font-size-tag)',
} as const

const borderSize = {
  sm: 'border-[1.5px]',
  md: 'border-2',
  lg: 'border-2',
} as const

const overlapMap = {
  sm: '-space-x-2',
  md: '-space-x-2.5',
  lg: '-space-x-3',
} as const

const colors = ['bg-brand', 'bg-purple', 'bg-success', 'bg-warning', 'bg-brand-hover']

/**
 * Overlapping avatar stack with +N counter.
 * Pure visual — no text like SocialProof. Use for member lists, assignees, etc.
 *
 * @example
 * <AvatarGroup
 *   avatars={[{ name: 'Alex' }, { name: 'Sarah', image: '/sarah.jpg' }]}
 *   max={4}
 *   size="md"
 * />
 */
export function AvatarGroup({ avatars, max = 4, size = 'md', className }: AvatarGroupProps) {
  const visible = avatars.slice(0, max)
  const remaining = avatars.length - max

  return (
    <div className={cn('flex items-center', overlapMap[size], className)}>
      {visible.map((a, i) => (
        <div
          key={i}
          className={cn(
            'rounded-full border-white flex items-center justify-center font-bold text-white flex-shrink-0',
            sizeMap[size],
            borderSize[size],
            colors[i % colors.length]
          )}
          title={a.name}
        >
          {a.image ? (
            <img src={a.image} alt={a.name} className="w-full h-full rounded-full object-cover" />
          ) : (
            a.name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
          )}
        </div>
      ))}
      {remaining > 0 && (
        <div
          className={cn(
            'rounded-full border-white bg-bg-subtle flex items-center justify-center font-semibold text-secondary flex-shrink-0',
            sizeMap[size],
            borderSize[size]
          )}
        >
          +{remaining}
        </div>
      )}
    </div>
  )
}
