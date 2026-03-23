import { Avatar, Skeleton } from '@/components/ui'
import { useState } from 'react'
import { useReels } from '@/features/social'

export default function SocialReels() {
  const { reels, users, isLoading, isError } = useReels()
  const [liked, setLiked] = useState<Set<number>>(new Set())

  const getUser = (id: number) => users?.find((u) => u.id === id)

  if (isError) {
    return <div className="max-w-md mx-auto py-4 text-center text-error">Failed to load reels.</div>
  }

  if (isLoading) {
    return (
      <div className="max-w-md mx-auto py-4 space-y-4">
        {[1, 2].map((i) => <Skeleton key={i} className="aspect-[9/16] w-full rounded-(--radius-card)" />)}
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto py-(--space-4) px-(--space-4) space-y-4">
      {reels?.map((reel) => {
        const user = getUser(reel.userId)
        const isLiked = liked.has(reel.id)

        return (
          <div key={reel.id} className="relative aspect-[9/16] bg-gradient-to-b from-primary/70 via-primary/50 to-primary/80 rounded-(--radius-card-lg) overflow-hidden">
            {/* Content placeholder */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-6xl opacity-10">🎬</span>
            </div>

            {/* Right actions */}
            <div className="absolute right-3 bottom-24 flex flex-col items-center gap-5">
              <button onClick={() => setLiked((p) => { const n = new Set(p); if (n.has(reel.id)) { n.delete(reel.id) } else { n.add(reel.id) } return n })} className="flex flex-col items-center" aria-label={isLiked ? 'Unlike' : 'Like'}>
                <span className="text-2xl">{isLiked ? '❤️' : '🤍'}</span>
                <span className="text-white text-xs font-semibold">{(reel.reactions.likes + (isLiked ? 1 : 0)).toLocaleString()}</span>
              </button>
              <div className="flex flex-col items-center">
                <span className="text-2xl">💬</span>
                <span className="text-white text-xs font-semibold">{Math.floor(reel.views / 100)}</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-2xl">📤</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-2xl">🔖</span>
              </div>
            </div>

            {/* Bottom info */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <div className="flex items-center gap-2 mb-2">
                {user ? (
                  <img src={user.image} alt={user.username} className="w-8 h-8 rounded-full object-cover border border-white/30" />
                ) : (
                  <Avatar name={`User ${reel.userId}`} size="sm" color="brand" />
                )}
                <span className="text-white text-sm font-semibold">{user?.username ?? `user_${reel.userId}`}</span>
                <button className="ml-2 text-white text-xs font-semibold border border-white/50 px-3 py-0.5 rounded-(--radius-pill)">Follow</button>
              </div>
              <p className="text-white text-xs leading-relaxed">{reel.body.slice(0, 80)}...</p>
              <div className="flex items-center gap-1 mt-2 text-white/60 text-xs">
                <span>🎵</span>
                <span>Original Audio · {reel.views.toLocaleString()} views</span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
