import { SearchInput, Skeleton } from '@/components/ui'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useExplore } from '@/features/social'
import { ROUTES } from '@/lib/routes'

const trendingTags = ['photography', 'travel', 'food', 'nature', 'tech', 'art', 'music', 'fitness']

export default function SocialExplore() {
  const { posts, isLoading, isError } = useExplore()
  const [search, setSearch] = useState('')
  const [activeTag, setActiveTag] = useState<string | null>(null)

  const filtered = posts?.filter((p) => {
    if (activeTag && !p.tags.includes(activeTag)) return false
    if (search && !p.title.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  if (isError) {
    return <div className="p-(--space-6) text-center text-error">Failed to load posts.</div>
  }

  return (
    <div className="p-(--space-4) lg:p-(--space-6)">
      {/* Search */}
      <div className="max-w-md mx-auto mb-6">
        <SearchInput
          placeholder="Search posts, tags, people..."
          value={search}
          onChange={(e) => setSearch(e.currentTarget.value)}
          onClear={() => setSearch('')}
        />
      </div>

      {/* Trending tags */}
      <div className="flex flex-wrap gap-2 justify-center mb-6">
        {trendingTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(activeTag === tag ? null : tag)}
            className={`px-3 py-1.5 rounded-(--radius-pill) text-(length:--font-size-tag) font-medium transition-colors ${
              activeTag === tag ? 'bg-brand text-white' : 'bg-(--color-bg-alt) text-secondary hover:bg-(--color-bg-hover) border border-border'
            }`}
          >
            #{tag}
          </button>
        ))}
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-3 gap-1">
          {Array.from({ length: 12 }).map((_, i) => (
            <Skeleton key={i} className="aspect-square w-full rounded-none" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-1">
          {filtered?.map((post, i) => (
            <Link key={post.id} to={`${ROUTES.SOCIAL_POST}/${post.id}`} className="relative group">
              <div className={`aspect-square bg-gradient-to-br ${
                i % 5 === 0 ? 'from-brand/20 to-purple/20' :
                i % 3 === 0 ? 'from-success/20 to-brand/10' :
                i % 2 === 0 ? 'from-warning/20 to-error/10' :
                'from-(--color-bg-subtle) to-(--color-bg-alt)'
              } flex items-center justify-center`}>
                <span className="text-3xl opacity-30">{i % 4 === 0 ? '🎬' : '📷'}</span>
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <span className="text-white text-sm font-semibold">❤️ {post.reactions.likes}</span>
                <span className="text-white text-sm font-semibold">💬 {Math.floor(post.views / 100)}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
