import { useParams } from 'react-router-dom'
import { Avatar, Badge, Card, BackButton, Input, Button, Skeleton } from '@/components/ui'
import { useState } from 'react'
import { usePostDetail } from '@/features/social'
import { ROUTES } from '@/lib/routes'

export default function SocialPostDetail() {
  const { id } = useParams()
  const { post, comments, isLoading, isError } = usePostDetail(id)
  const [comment, setComment] = useState('')
  const [liked, setLiked] = useState(false)

  if (isError) {
    return <div className="max-w-2xl mx-auto p-(--space-6) text-center text-error">Failed to load post.</div>
  }

  if (isLoading || !post) {
    return (
      <div className="max-w-2xl mx-auto p-(--space-6) space-y-4">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="aspect-square w-full rounded-(--radius-card)" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto p-(--space-4) lg:p-(--space-6)">
      <BackButton label="Back to feed" to={ROUTES.SOCIAL} className="mb-4" />

      <Card padding="none" className="overflow-hidden">
        {/* Image */}
        <div className="aspect-video bg-gradient-to-br from-brand/15 via-purple/10 to-brand-soft flex items-center justify-center">
          <span className="text-8xl opacity-20">📷</span>
        </div>

        {/* Actions */}
        <div className="px-(--space-4) py-(--space-3)">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-4">
              <button onClick={() => setLiked(!liked)} className="text-2xl active:scale-125 transition-transform" aria-label={liked ? 'Unlike' : 'Like'}>
                {liked ? '❤️' : '🤍'}
              </button>
              <span className="text-xl" aria-label="Comments">💬</span>
              <span className="text-xl" aria-label="Share">📤</span>
            </div>
            <span className="text-xl" aria-label="Save">🔖</span>
          </div>

          <div className="text-(length:--font-size-body-xs) font-bold text-primary mb-1">
            {(post.reactions.likes + (liked ? 1 : 0)).toLocaleString()} likes
          </div>

          <h2 className="text-(length:--font-size-card-title-sm) font-bold text-primary mb-2">{post.title}</h2>
          <p className="text-(length:--font-size-small) text-secondary leading-relaxed mb-3">{post.body}</p>

          <div className="flex flex-wrap gap-1 mb-3">
            {post.tags.map((tag) => (
              <Badge key={tag} color="brand" size="sm">#{tag}</Badge>
            ))}
          </div>

          <div className="text-(length:--font-size-micro) text-muted">{post.views.toLocaleString()} views</div>
        </div>

        {/* Comments */}
        <div className="border-t border-border">
          <div className="px-(--space-4) py-(--space-3)">
            <h3 className="text-(length:--font-size-small) font-semibold text-primary mb-3">
              Comments {comments ? `(${comments.length})` : ''}
            </h3>

            <div className="space-y-3 mb-4">
              {comments?.slice(0, 5).map((c) => (
                <div key={c.id} className="flex gap-2.5">
                  <Avatar name={c.user.fullName} size="sm" color="brand" />
                  <div className="flex-1 min-w-0">
                    <span className="text-(length:--font-size-small) font-semibold text-primary mr-1">{c.user.username}</span>
                    <span className="text-(length:--font-size-small) text-secondary">{c.body}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Add comment */}
            <div className="flex gap-2">
              <Input
                placeholder="Add a comment..."
                value={comment}
                onChange={(e) => setComment(e.currentTarget.value)}
                className="flex-1"
              />
              <Button size="sm" disabled={!comment.trim()} onClick={() => setComment('')}>Post</Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
