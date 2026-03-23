import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Card, Badge, Button, DataTable, DropdownMenu, SearchInput, EmptyState,
} from '@/components/ui'
import { useToast } from '@/components/ui'
import { ROUTES } from '@/lib/routes'

const posts = [
  { id: 1, title: 'Getting Started with Startline', status: 'published', author: 'Sarah Chen', date: 'Mar 20', views: 1240 },
  { id: 2, title: 'Design Token Best Practices', status: 'published', author: 'Marcus Johnson', date: 'Mar 18', views: 890 },
  { id: 3, title: 'Building Feature-Driven Architecture', status: 'draft', author: 'Emma Williams', date: 'Mar 15', views: 0 },
  { id: 4, title: 'Tailwind CSS v4 Migration Guide', status: 'published', author: 'Alex Turner', date: 'Mar 12', views: 2100 },
  { id: 5, title: 'Jotai vs Redux: A Comparison', status: 'draft', author: 'Sarah Chen', date: 'Mar 10', views: 0 },
  { id: 6, title: 'React 19 Server Components', status: 'archived', author: 'Marcus Johnson', date: 'Mar 5', views: 3400 },
  { id: 7, title: 'Accessibility in Component Libraries', status: 'published', author: 'Emma Williams', date: 'Mar 1', views: 670 },
]

const statusColors = { published: 'success' as const, draft: 'warning' as const, archived: 'neutral' as const }

export default function AdminContent() {
  const [tab, setTab] = useState('all')
  const [search, setSearch] = useState('')
  const { toast } = useToast()

  const filtered = posts
    .filter((p) => tab === 'all' || p.status === tab)
    .filter((p) => !search || p.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-(length:--font-size-feature-title) font-bold text-primary">Content</h1>
          <p className="text-(length:--font-size-small) text-secondary mt-0.5">{posts.length} total posts.</p>
        </div>
        <Link to={ROUTES.ADMIN_CONTENT_NEW}>
          <Button size="sm">New Post</Button>
        </Link>
      </div>

      <Card padding="none">
        {/* Tabs + Search */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 border-b border-border">
          <div className="flex gap-1">
            {['all', 'published', 'draft', 'archived'].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-3 py-1.5 rounded-lg text-(length:--font-size-body-xs) font-medium transition-colors ${tab === t ? 'bg-brand-soft text-brand' : 'text-secondary hover:bg-(--color-bg-hover)'}`}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
                {t !== 'all' && <span className="ml-1.5 text-(length:--font-size-micro) text-muted">{posts.filter((p) => p.status === t).length}</span>}
              </button>
            ))}
          </div>
          <SearchInput
            placeholder="Search posts..."
            value={search}
            onChange={(e) => setSearch(e.currentTarget.value)}
            onClear={() => setSearch('')}
            className="w-full sm:w-56"
          />
        </div>

        {filtered.length === 0 ? (
          <EmptyState title="No posts found" description="Try adjusting your filters or create a new post." action={<Link to={ROUTES.ADMIN_CONTENT_NEW}><Button size="sm">New Post</Button></Link>} />
        ) : (
          <DataTable
            columns={[
              {
                key: 'title', header: 'Title', minWidth: '250px',
                render: (row) => <span className="font-medium text-primary">{(row as Record<string, unknown>).title as string}</span>,
              },
              {
                key: 'status', header: 'Status',
                render: (row) => {
                  const s = (row as Record<string, unknown>).status as string
                  return <Badge color={statusColors[s as keyof typeof statusColors]} size="sm">{s.charAt(0).toUpperCase() + s.slice(1)}</Badge>
                },
              },
              { key: 'author', header: 'Author' },
              { key: 'views', header: 'Views', align: 'right', render: (row) => <span className="text-secondary tabular-nums">{((row as Record<string, unknown>).views as number).toLocaleString()}</span> },
              { key: 'date', header: 'Date' },
              {
                key: 'actions', header: '', align: 'right',
                render: () => (
                  <DropdownMenu
                    trigger={<Button variant="ghost" size="sm" className="px-2">···</Button>}
                    align="right"
                    items={[
                      { label: 'Edit', onClick: () => toast('Opening editor...', 'info') },
                      { label: 'Duplicate', onClick: () => toast('Duplicated!', 'success') },
                      { divider: true },
                      { label: 'Delete', variant: 'danger', onClick: () => toast('Deleted', 'error') },
                    ]}
                  />
                ),
              },
            ]}
            data={filtered as unknown as Record<string, unknown>[]}
            className="border-0 rounded-none"
          />
        )}
      </Card>
    </div>
  )
}
