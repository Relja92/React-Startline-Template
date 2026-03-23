import { useState } from 'react'
import {
  Card, Badge, Button, DataTable, Avatar, AvatarGroup, DropdownMenu,
  Modal, Input, Select, FormField,
} from '@/components/ui'
import { useToast } from '@/components/ui'

const teamMembers = [
  { id: 1, name: 'Sarah Chen', email: 'sarah@startline.dev', role: 'Owner', status: 'active', joined: 'Nov 2024' },
  { id: 2, name: 'Marcus Johnson', email: 'marcus@startline.dev', role: 'Admin', status: 'active', joined: 'Jan 2025' },
  { id: 3, name: 'Emma Williams', email: 'emma@startline.dev', role: 'Editor', status: 'active', joined: 'Mar 2025' },
  { id: 4, name: 'Alex Turner', email: 'alex@startline.dev', role: 'Viewer', status: 'active', joined: 'Jun 2025' },
  { id: 5, name: 'Lisa Wang', email: 'lisa@startline.dev', role: 'Editor', status: 'pending', joined: 'Mar 2026' },
]

const roleColors = { Owner: 'warning' as const, Admin: 'purple' as const, Editor: 'brand' as const, Viewer: 'neutral' as const }

export default function AdminTeam() {
  const [inviteOpen, setInviteOpen] = useState(false)
  const { toast } = useToast()

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-(length:--font-size-feature-title) font-bold text-primary">Team</h1>
            <p className="text-(length:--font-size-small) text-secondary mt-0.5">{teamMembers.length} members</p>
          </div>
          <AvatarGroup avatars={teamMembers.map((m) => ({ name: m.name }))} max={4} size="sm" />
        </div>
        <Button size="sm" onClick={() => setInviteOpen(true)}>Invite Member</Button>
      </div>

      <Card padding="none">
        <DataTable
          columns={[
            {
              key: 'name', header: 'Member', minWidth: '200px',
              render: (row) => {
                const m = row as (typeof teamMembers)[0]
                return (
                  <div className="flex items-center gap-2.5">
                    <Avatar name={m.name} size="sm" color="brand" />
                    <div>
                      <div className="font-medium text-primary">{m.name}</div>
                      <div className="text-(length:--font-size-micro) text-muted">{m.email}</div>
                    </div>
                  </div>
                )
              },
            },
            {
              key: 'role', header: 'Role',
              render: (row) => {
                const m = row as (typeof teamMembers)[0]
                return <Badge color={roleColors[m.role as keyof typeof roleColors] ?? 'neutral'} size="sm">{m.role}</Badge>
              },
            },
            {
              key: 'status', header: 'Status',
              render: (row) => {
                const m = row as (typeof teamMembers)[0]
                return <Badge color={m.status === 'active' ? 'success' : 'warning'} size="sm">{m.status.charAt(0).toUpperCase() + m.status.slice(1)}</Badge>
              },
            },
            { key: 'joined', header: 'Joined' },
            {
              key: 'actions', header: '', align: 'right',
              render: (row) => {
                const m = row as (typeof teamMembers)[0]
                return (
                  <DropdownMenu
                    trigger={<Button variant="ghost" size="sm" className="px-2">···</Button>}
                    align="right"
                    items={[
                      { label: 'Change role', onClick: () => toast(`Changing role for ${m.name}`, 'info') },
                      { label: 'Resend invite', onClick: () => toast('Invite sent!', 'success'), disabled: m.status !== 'pending' },
                      { divider: true },
                      { label: 'Remove', variant: 'danger', onClick: () => toast(`${m.name} removed`, 'warning'), disabled: m.role === 'Owner' },
                    ]}
                  />
                )
              },
            },
          ]}
          data={teamMembers as unknown as Record<string, unknown>[]}
        />
      </Card>

      {/* Invite Modal */}
      <Modal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Invite team member"
        description="They'll receive an email invitation."
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setInviteOpen(false)}>Cancel</Button>
            <Button size="sm" onClick={() => { setInviteOpen(false); toast('Invitation sent!', 'success') }}>Send Invite</Button>
          </>
        }
      >
        <div className="space-y-4">
          <FormField label="Email" required>
            <Input type="email" placeholder="colleague@company.com" />
          </FormField>
          <FormField label="Role">
            <Select
              defaultValue="editor"
              options={[
                { value: 'admin', label: 'Admin — Full access' },
                { value: 'editor', label: 'Editor — Content management' },
                { value: 'viewer', label: 'Viewer — Read only' },
              ]}
            />
          </FormField>
        </div>
      </Modal>
    </div>
  )
}
