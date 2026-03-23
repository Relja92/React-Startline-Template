import { useState } from 'react'
import {
  Card, Badge, DataTable, SearchInput, Select, Avatar, Pagination,
} from '@/components/ui'

const auditLog = [
  { id: 1, user: 'Sarah Chen', action: 'Updated settings', target: 'General Settings', type: 'settings', time: '2 minutes ago' },
  { id: 2, user: 'Marcus Johnson', action: 'Published content', target: 'Getting Started Guide', type: 'content', time: '15 minutes ago' },
  { id: 3, user: 'Admin User', action: 'Invited member', target: 'lisa@startline.dev', type: 'team', time: '1 hour ago' },
  { id: 4, user: 'Emma Williams', action: 'Deleted content', target: 'Draft: Old Tutorial', type: 'content', time: '2 hours ago' },
  { id: 5, user: 'Sarah Chen', action: 'Changed role', target: 'Alex Turner → Editor', type: 'team', time: '3 hours ago' },
  { id: 6, user: 'System', action: 'Backup completed', target: 'Database', type: 'system', time: '6 hours ago' },
  { id: 7, user: 'Marcus Johnson', action: 'Created user', target: 'new@example.com', type: 'users', time: '1 day ago' },
  { id: 8, user: 'Admin User', action: 'Updated billing', target: 'Payment method', type: 'billing', time: '1 day ago' },
  { id: 9, user: 'System', action: 'Deploy completed', target: 'v2.4.0', type: 'system', time: '2 days ago' },
  { id: 10, user: 'Emma Williams', action: 'Published content', target: 'Design Token Guide', type: 'content', time: '3 days ago' },
]

const typeColors: Record<string, 'brand' | 'purple' | 'success' | 'warning' | 'neutral'> = {
  settings: 'neutral',
  content: 'brand',
  team: 'purple',
  system: 'warning',
  users: 'success',
  billing: 'success',
}

export default function AdminAudit() {
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [page, setPage] = useState(1)

  const filtered = auditLog
    .filter((e) => typeFilter === 'all' || e.type === typeFilter)
    .filter((e) => !search || e.action.toLowerCase().includes(search.toLowerCase()) || e.user.toLowerCase().includes(search.toLowerCase()) || e.target.toLowerCase().includes(search.toLowerCase()))

  const perPage = 6
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const pageData = filtered.slice((page - 1) * perPage, page * perPage)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-(length:--font-size-feature-title) font-bold text-primary">Audit Log</h1>
        <p className="text-(length:--font-size-small) text-secondary mt-0.5">Track all actions and changes across the system.</p>
      </div>

      <Card padding="none">
        <div className="flex flex-col sm:flex-row gap-3 p-4 border-b border-border">
          <SearchInput
            placeholder="Search events..."
            value={search}
            onChange={(e) => { setSearch(e.currentTarget.value); setPage(1) }}
            onClear={() => setSearch('')}
            className="w-full sm:w-64"
          />
          <Select
            value={typeFilter}
            onChange={(e) => { setTypeFilter(e.currentTarget.value); setPage(1) }}
            options={[
              { value: 'all', label: 'All types' },
              { value: 'content', label: 'Content' },
              { value: 'team', label: 'Team' },
              { value: 'users', label: 'Users' },
              { value: 'settings', label: 'Settings' },
              { value: 'billing', label: 'Billing' },
              { value: 'system', label: 'System' },
            ]}
            wrapperClassName="w-full sm:w-40"
          />
        </div>

        <DataTable
          columns={[
            {
              key: 'user', header: 'User', minWidth: '160px',
              render: (row) => {
                const e = row as (typeof auditLog)[0]
                return (
                  <div className="flex items-center gap-2">
                    <Avatar name={e.user} size="sm" color={e.user === 'System' ? 'neutral' : 'brand'} />
                    <span className="font-medium text-primary">{e.user}</span>
                  </div>
                )
              },
            },
            {
              key: 'action', header: 'Action',
              render: (row) => <span className="text-primary">{(row as (typeof auditLog)[0]).action}</span>,
            },
            {
              key: 'target', header: 'Target', minWidth: '180px',
              render: (row) => <span className="text-secondary font-mono text-(length:--font-size-tag)">{(row as (typeof auditLog)[0]).target}</span>,
            },
            {
              key: 'type', header: 'Type',
              render: (row) => {
                const e = row as (typeof auditLog)[0]
                return <Badge color={typeColors[e.type] ?? 'neutral'} size="sm">{e.type}</Badge>
              },
            },
            {
              key: 'time', header: 'Time', align: 'right',
              render: (row) => <span className="text-muted text-(length:--font-size-small)">{(row as (typeof auditLog)[0]).time}</span>,
            },
          ]}
          data={pageData as unknown as Record<string, unknown>[]}
          className="border-0 rounded-none"
        />

        <div className="flex items-center justify-between px-4 py-3 border-t border-border">
          <span className="text-(length:--font-size-small) text-muted">
            {filtered.length} events
          </span>
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      </Card>
    </div>
  )
}
