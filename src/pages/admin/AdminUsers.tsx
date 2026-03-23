import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Card, Badge, Button, DataTable, SearchInput, DropdownMenu, Pagination,
} from '@/components/ui'
import { useMembers } from '@/features/members'
import type { Member } from '@/features/members'
import { useToast } from '@/components/ui'

export default function AdminUsers() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const { data, isLoading } = useMembers()
  const { toast } = useToast()

  const allMembers = data?.members ?? []
  const filtered = search
    ? allMembers.filter((m) => m.name.toLowerCase().includes(search.toLowerCase()) || m.email.toLowerCase().includes(search.toLowerCase()))
    : allMembers

  const perPage = 5
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const pageData = filtered.slice((page - 1) * perPage, page * perPage)

  const roleColors: Record<string, 'warning' | 'purple' | 'brand' | 'neutral'> = {
    admin: 'warning', moderator: 'purple', user: 'brand',
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-(length:--font-size-feature-title) font-bold text-primary">Users</h1>
          <p className="text-(length:--font-size-small) text-secondary mt-0.5">{data?.total ?? 0} total users from DummyJSON API.</p>
        </div>
        <Button size="sm" onClick={() => toast('Invite sent!', 'success')}>Invite User</Button>
      </div>

      {/* Filters */}
      <Card padding="none">
        <div className="flex flex-col sm:flex-row gap-3 p-4 border-b border-border">
          <SearchInput
            placeholder="Search users..."
            value={search}
            onChange={(e) => { setSearch(e.currentTarget.value); setPage(1) }}
            onClear={() => setSearch('')}
            className="w-full sm:w-64"
          />
        </div>

        {/* Table */}
        {isLoading ? (
          <div className="p-8 text-center text-sm text-muted">Loading users...</div>
        ) : (
          <DataTable
            columns={[
              {
                key: 'name', header: 'User', minWidth: '200px',
                render: (row) => {
                  const m = row as unknown as Member
                  return (
                    <Link to={`/admin/users/${m.id}`} className="flex items-center gap-2.5 group">
                      <img src={m.image} alt={m.name} className="w-8 h-8 rounded-full object-cover" />
                      <div className="min-w-0">
                        <div className="font-medium text-primary group-hover:text-brand transition-colors truncate">{m.name}</div>
                        <div className="text-(length:--font-size-micro) text-muted">{m.email}</div>
                      </div>
                    </Link>
                  )
                },
              },
              {
                key: 'company', header: 'Company',
                render: (row) => {
                  const m = row as unknown as Member
                  return <span className="text-secondary">{m.company}</span>
                },
              },
              {
                key: 'role', header: 'Role',
                render: (row) => {
                  const m = row as unknown as Member
                  return <Badge color={roleColors[m.role] ?? 'neutral'} size="sm">{m.role.charAt(0).toUpperCase() + m.role.slice(1)}</Badge>
                },
              },
              {
                key: 'age', header: 'Age', align: 'right',
                render: (row) => <span className="text-secondary">{(row as unknown as Member).age}</span>,
              },
              {
                key: 'actions', header: '', align: 'right',
                render: (row) => {
                  const m = row as unknown as Member
                  return (
                    <DropdownMenu
                      trigger={<Button variant="ghost" size="sm" className="px-2">···</Button>}
                      align="right"
                      items={[
                        { label: 'View profile', onClick: () => {} },
                        { label: 'Edit role', onClick: () => toast(`Editing ${m.name}`, 'info') },
                        { label: 'Send email', onClick: () => toast('Email sent', 'success') },
                        { divider: true },
                        { label: 'Suspend user', variant: 'danger', onClick: () => toast(`${m.name} suspended`, 'warning') },
                      ]}
                    />
                  )
                },
              },
            ]}
            data={pageData as unknown as Record<string, unknown>[]}
            className="border-0 rounded-none"
          />
        )}

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-border">
          <span className="text-(length:--font-size-small) text-muted">
            Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} of {filtered.length}
          </span>
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      </Card>
    </div>
  )
}
