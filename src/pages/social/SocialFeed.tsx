import { useState } from 'react'
import { Avatar, Card, Skeleton } from '@/components/ui'
import { useFeed } from '@/features/social'

// Stories mock
const stories = ['Your story', 'alex_j', 'sarah_c', 'mike_r', 'emma_w', 'james_l', 'sofia_r', 'david_k', 'lisa_w']

export default function SocialFeed() {
  const { posts, users, isLoading, isError } = useFeed()
  const [liked, setLiked] = useState<Set<number>>(new Set())

  const toggleLike = (id: number) => {
    setLiked((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id); else next.add(id)
      return next
    })
  }

  const getUser = (userId: number) => users?.find((u) => u.id === userId)

  if (isError) {
    return <div className="max-w-xl mx-auto py-(--space-4) px-(--space-4) text-center text-error">Failed to load feed.</div>
  }

  return (
    <div className="max-w-xl mx-auto py-(--space-4) px-(--space-4)">
      {/* Stories */}
      <div className="flex gap-3 overflow-x-auto pb-4 mb-4 scrollbar-none">
        {stories.map((name, i) => (
          <div key={name} className="flex flex-col items-center gap-1 flex-shrink-0">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${i === 0 ? 'border-2 border-dashed border-muted' : 'bg-gradient-to-br from-brand via-purple to-error p-[2px]'}`}>
              <div className="w-full h-full rounded-full bg-(--color-bg) flex items-center justify-center overflow-hidden">
                {i === 0 ? (
                  <span className="text-2xl text-muted">+</span>
                ) : users && users[i] ? (
                  <img src={users[i].image} alt={name} className="w-full h-full object-cover rounded-full" />
                ) : (
                  <div className="w-full h-full bg-brand-soft rounded-full" />
                )}
              </div>
            </div>
            <span className="text-(length:--font-size-micro) text-secondary truncate w-16 text-center">{name}</span>
          </div>
        ))}
      </div>

      {/* Posts */}
      <div className="space-y-5">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <Card key={i} padding="none">
              <div className="flex items-center gap-3 p-3">
                <Skeleton className="w-9 h-9 rounded-full" />
                <Skeleton className="h-4 w-28" />
              </div>
              <Skeleton className="h-64 w-full rounded-none" />
              <div className="p-3 space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-full" />
              </div>
            </Card>
          ))
        ) : posts?.map((post) => {
          const user = getUser(post.userId)
          const isLiked = liked.has(post.id)
          const likeCount = post.reactions.likes + (isLiked ? 1 : 0)

          return (
            <Card key={post.id} padding="none" className="overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-(--space-3) py-(--space-2-5)">
                <div className="flex items-center gap-2.5">
                  {user ? (
                    <img src={user.image} alt={user.username} className="w-9 h-9 rounded-full object-cover" />
                  ) : (
                    <Avatar name={`User ${post.userId}`} size="sm" color="brand" />
                  )}
                  <div>
                    <span className="text-(length:--font-size-small) font-semibold text-primary">{user?.username ?? `user_${post.userId}`}</span>
                    <span className="text-(length:--font-size-micro) text-muted ml-2">• 2h</span>
                  </div>
                </div>
                <button className="text-muted hover:text-primary text-lg" aria-label="More options">···</button>
              </div>

              {/* Image placeholder */}
              <div className="aspect-square bg-gradient-to-br from-brand-soft via-(--color-bg-subtle) to-purple/5 flex items-center justify-center">
                <span className="text-6xl opacity-30">📷</span>
              </div>

              {/* Actions */}
              <div className="px-(--space-3) py-(--space-2)">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-4">
                    <button onClick={() => toggleLike(post.id)} className={`text-2xl transition-transform active:scale-125 ${isLiked ? '' : 'grayscale'}`} aria-label={isLiked ? 'Unlike' : 'Like'}>
                      {isLiked ? '❤️' : '🤍'}
                    </button>
                    <button className="text-xl" aria-label="Comment">💬</button>
                    <button className="text-xl" aria-label="Share">📤</button>
                  </div>
                  <button className="text-xl" aria-label="Save">🔖</button>
                </div>

                <div className="text-(length:--font-size-small) font-semibold text-primary mb-1">
                  {likeCount.toLocaleString()} likes
                </div>

                <p className="text-(length:--font-size-small) text-secondary">
                  <span className="font-semibold text-primary mr-1">{user?.username ?? `user_${post.userId}`}</span>
                  {post.body.slice(0, 120)}{post.body.length > 120 ? '...' : ''}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mt-2">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="text-(length:--font-size-micro) text-brand font-medium">#{tag}</span>
                  ))}
                </div>

                <button className="text-(length:--font-size-small) text-muted mt-1">View all comments</button>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
