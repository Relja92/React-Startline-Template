import { cn } from '../../lib/cn'

interface SocialProofProps {
  avatars: { name: string; image?: string }[]
  text: string
  maxVisible?: number
  className?: string
}

/**
 * Overlapping avatars + text — compact social proof.
 *
 * @example
 * <SocialProof
 *   avatars={[{ name: 'A' }, { name: 'B' }, { name: 'C' }]}
 *   text="500+ people joined this week"
 * />
 */
export function SocialProof({ avatars, text, maxVisible = 4, className }: SocialProofProps) {
  const visible = avatars.slice(0, maxVisible)
  const remaining = avatars.length - maxVisible

  const colors = ['bg-brand', 'bg-purple', 'bg-success', 'bg-warning', 'bg-brand-hover']

  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className="flex -space-x-2">
        {visible.map((a, i) => (
          <div
            key={i}
            className={cn(
              'w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-[11px] font-bold text-white',
              colors[i % colors.length]
            )}
          >
            {a.image ? (
              <img src={a.image} alt={a.name} className="w-full h-full rounded-full object-cover" />
            ) : (
              a.name[0]
            )}
          </div>
        ))}
        {remaining > 0 && (
          <div className="w-8 h-8 rounded-full border-2 border-white bg-bg-subtle flex items-center justify-center text-[11px] font-semibold text-secondary">
            +{remaining}
          </div>
        )}
      </div>
      <span className="text-(length:--font-size-small) text-secondary">{text}</span>
    </div>
  )
}
