import { Badge, Button, Tabs, Skeleton } from '@/components/ui'
import { useProfile } from '@/features/social'

export default function SocialProfile() {
  const { user, posts, isLoading, isError } = useProfile()

  if (isError) {
    return <div className="max-w-2xl mx-auto p-(--space-6) text-center text-error">Failed to load profile.</div>
  }

  if (isLoading || !user) {
    return (
      <div className="max-w-2xl mx-auto p-(--space-6) space-y-6">
        <div className="flex items-center gap-6">
          <Skeleton className="w-20 h-20 rounded-full" />
          <div className="space-y-2 flex-1"><Skeleton className="h-5 w-32" /><Skeleton className="h-3 w-48" /></div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto p-(--space-4) lg:p-(--space-6)">
      {/* Profile header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
        <img src={user.image} alt={user.username} className="w-20 h-20 rounded-full object-cover border-2 border-border" />
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-(length:--font-size-card-title-lg) font-bold text-primary">{user.username}</h1>
            <Badge color="brand" size="sm">Verified</Badge>
          </div>
          <div className="flex gap-6 mb-3">
            <div className="text-center"><span className="font-bold text-primary">{posts?.length ?? 0}</span> <span className="text-(length:--font-size-small) text-secondary">posts</span></div>
            <div className="text-center"><span className="font-bold text-primary">12.4K</span> <span className="text-(length:--font-size-small) text-secondary">followers</span></div>
            <div className="text-center"><span className="font-bold text-primary">892</span> <span className="text-(length:--font-size-small) text-secondary">following</span></div>
          </div>
          <p className="text-(length:--font-size-small) text-primary font-medium">{user.firstName} {user.lastName}</p>
          <p className="text-(length:--font-size-small) text-secondary">📍 San Francisco · {user.company?.name}</p>
          <p className="text-(length:--font-size-small) text-secondary">Building cool stuff 🚀 | Photography 📸 | Travel ✈️</p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <Button size="sm">Edit Profile</Button>
          <Button variant="secondary" size="sm">Share</Button>
        </div>
      </div>

      {/* Content tabs */}
      <Tabs tabs={[
        {
          label: `📷 Posts`,
          content: (
            <div className="grid grid-cols-3 gap-1 mt-4">
              {posts?.map((post, i) => (
                <div key={post.id} className={`aspect-square bg-gradient-to-br ${
                  i % 3 === 0 ? 'from-brand/15 to-purple/10' :
                  i % 2 === 0 ? 'from-success/10 to-brand/5' :
                  'from-(--color-bg-subtle) to-(--color-bg-alt)'
                } flex items-center justify-center relative group cursor-pointer`}>
                  <span className="text-3xl opacity-20">📷</span>
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <span className="text-white text-xs font-semibold">❤️ {post.reactions.likes}</span>
                  </div>
                </div>
              ))}
            </div>
          ),
        },
        {
          label: '🎬 Reels',
          content: (
            <div className="grid grid-cols-3 gap-1 mt-4">
              {[32, 18, 47, 25, 11, 39].map((views, i) => (
                <div key={i} className="aspect-[9/16] bg-gradient-to-b from-primary/80 to-primary/40 rounded-(--radius-inner) flex items-end p-2">
                  <span className="text-white text-xs font-medium">▶ {views}K views</span>
                </div>
              ))}
            </div>
          ),
        },
        {
          label: '🔖 Saved',
          content: (
            <div className="text-center py-16 text-muted text-(length:--font-size-small)">
              Only you can see what you've saved
            </div>
          ),
        },
      ]} />
    </div>
  )
}
