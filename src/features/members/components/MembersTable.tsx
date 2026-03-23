import { Badge, DataTable, DropdownMenu, Button, Skeleton } from '@/components/ui'
import { useToast } from '@/components/ui'
import { useMembers, useMemberActions } from '../hooks'
import type { Member } from '../types'

export function MembersTable() {
  const { data, isLoading } = useMembers()
  const { remove } = useMemberActions()
  const { toast } = useToast()

  if (isLoading) {
    return (
      <div className="space-y-3 p-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex gap-3 items-center">
            <Skeleton className="h-8 w-8 rounded-full flex-shrink-0" />
            <Skeleton className="h-4 w-[150px]" />
            <Skeleton className="h-4 w-[100px]" />
          </div>
        ))}
      </div>
    )
  }

  const members = (data?.members ?? []) as (Member & Record<string, unknown>)[]

  const roleColors: Record<string, 'brand' | 'purple' | 'warning' | 'neutral'> = {
    admin: 'warning', moderator: 'purple', user: 'brand',
  }

  const handleRemove = async (m: Member) => {
    try {
      await remove.mutateAsync(m.id)
      toast(`${m.name} removed`, 'success')
    } catch {
      toast(`Failed to remove ${m.name}`, 'error')
    }
  }

  return (
    <DataTable
      columns={[
        {
          key: 'name', header: 'Member',
          render: (row) => {
            const m = row as Member & Record<string, unknown>
            return (
              <div className="flex items-center gap-2.5">
                <img src={m.image} alt={m.name} className="w-8 h-8 rounded-full object-cover" />
                <div className="min-w-0">
                  <div className="font-medium text-primary truncate">{m.name}</div>
                  <div className="text-(length:--font-size-micro) text-muted">{m.email}</div>
                </div>
              </div>
            )
          },
        },
        {
          key: 'company', header: 'Company',
          render: (row) => {
            const m = row as Member & Record<string, unknown>
            return (
              <div><div className="text-primary truncate">{m.company}</div><div className="text-(length:--font-size-micro) text-muted">{m.department}</div></div>
            )
          },
        },
        {
          key: 'role', header: 'Role',
          render: (row) => {
            const m = row as Member & Record<string, unknown>
            return <Badge color={roleColors[m.role] ?? 'neutral'} size="sm">{m.role.charAt(0).toUpperCase() + m.role.slice(1)}</Badge>
          },
        },
        {
          key: 'age', header: 'Age', align: 'right',
          render: (row) => <span className="text-secondary">{(row as Member & Record<string, unknown>).age}</span>,
        },
        {
          key: 'actions', header: '', align: 'right',
          render: (row) => {
            const m = row as Member & Record<string, unknown>
            return (
              <DropdownMenu
                trigger={<Button variant="ghost" size="sm" className="px-2">···</Button>}
                align="right"
                items={[
                  { label: 'View profile', onClick: () => toast(`Viewing ${m.name}`, 'info') },
                  { divider: true },
                  { label: 'Remove', variant: 'danger', onClick: () => handleRemove(m) },
                ]}
              />
            )
          },
        },
      ]}
      data={members}
    />
  )
}
