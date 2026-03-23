import { useParams } from 'react-router-dom'
import { useAtom } from 'jotai'
import { atomWithQuery } from 'jotai-tanstack-query'
import { atom } from 'jotai'
import {
  Card, Badge, Tabs, DescriptionList, Timeline, BackButton,
  Button, Grid, StatCard, Progress, Tag,
} from '@/components/ui'
import { api } from '@startline/shared'
import { useState, useEffect } from 'react'
import { ROUTES } from '@/lib/routes'

// Fetch single user
const userIdAtom = atom(1)
const userQueryAtom = atomWithQuery((get) => ({
  queryKey: ['admin-user', get(userIdAtom)],
  queryFn: async () => {
    const { data } = await api.get<Record<string, unknown>>(`/users/${get(userIdAtom)}`)
    return data
  },
}))

export default function AdminUserDetail() {
  const { id } = useParams()
  const [, setUserId] = useAtom(userIdAtom)
  const [{ data: user, isPending, isError }] = useAtom(userQueryAtom)
  const [role, setRole] = useState('user')

  // Sync URL param to atom
  useEffect(() => {
    if (id) setUserId(Number(id))
  }, [id, setUserId])

  if (isError) {
    return <div className="flex items-center justify-center h-64 text-error">Failed to load user.</div>
  }

  if (isPending || !user) {
    return <div className="flex items-center justify-center h-64 text-muted">Loading user...</div>
  }

  const u = user as Record<string, unknown>
  const name = `${u.firstName} ${u.lastName}`
  const email = u.email as string

  return (
    <div className="space-y-6">
      <BackButton label="Back to users" to={ROUTES.ADMIN_USERS} />

      {/* Header */}
      <Card padding="lg">
        <div className="flex flex-col sm:flex-row items-start gap-5">
          <img src={u.image as string} alt={name} className="w-16 h-16 rounded-full object-cover" />
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h1 className="text-(length:--font-size-feature-title) font-bold text-primary">{name}</h1>
              <Badge color="brand" size="sm">{(u.role as string).charAt(0).toUpperCase() + (u.role as string).slice(1)}</Badge>
            </div>
            <p className="text-(length:--font-size-small) text-secondary">{email}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              <Tag color="brand">{(u.company as Record<string, string>)?.department ?? 'N/A'}</Tag>
              <Tag color="neutral">{(u.company as Record<string, string>)?.title ?? 'N/A'}</Tag>
            </div>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <Button variant="secondary" size="sm">Edit</Button>
            <Button variant="danger" size="sm">Suspend</Button>
          </div>
        </div>
      </Card>

      <Tabs tabs={[
        {
          label: 'Overview',
          content: (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
              <Card padding="md">
                <h3 className="text-(length:--font-size-body-xs) font-semibold text-primary mb-4">Details</h3>
                <DescriptionList layout="horizontal" items={[
                  { label: 'Full Name', value: name },
                  { label: 'Email', value: email },
                  { label: 'Age', value: String(u.age) },
                  { label: 'Phone', value: (u.phone as string) ?? 'N/A' },
                  { label: 'Company', value: (u.company as Record<string, string>)?.name ?? 'N/A' },
                  { label: 'Role', value: <Badge color="brand" size="sm">{(u.role as string)}</Badge> },
                ]} />
              </Card>

              <Card padding="md">
                <h3 className="text-(length:--font-size-body-xs) font-semibold text-primary mb-4">Activity</h3>
                <Timeline items={[
                  { title: 'Account created', date: '6 months ago', color: "brand" },
                  { title: 'Profile updated', description: 'Changed avatar and bio', date: '2 months ago', color: 'neutral' },
                  { title: 'Last login', date: '2 hours ago', color: 'success' },
                ]} />
              </Card>
            </div>
          ),
        },
        {
          label: 'Permissions',
          content: (
            <Card padding="md" className="mt-4 max-w-lg">
              <h3 className="text-(length:--font-size-body-xs) font-semibold text-primary mb-4">Role & Permissions</h3>
              <div className="space-y-4">
                {['admin', 'moderator', 'user'].map((r) => (
                  <label key={r} className="flex items-center gap-3 cursor-pointer">
                    <input type="radio" name="role" value={r} checked={role === r} onChange={() => setRole(r)} className="sr-only" />
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${role === r ? 'border-brand' : 'border-border-strong'}`}>
                      {role === r && <div className="w-2 h-2 rounded-full bg-brand" />}
                    </div>
                    <div>
                      <span className="text-(length:--font-size-body-xs) font-medium text-primary capitalize">{r}</span>
                      <span className="text-(length:--font-size-small) text-muted ml-2">
                        {r === 'admin' ? 'Full access' : r === 'moderator' ? 'Content + users' : 'Read only'}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
              <Button size="sm" className="mt-5">Save Permissions</Button>
            </Card>
          ),
        },
        {
          label: 'Stats',
          content: (
            <div className="pt-4 space-y-4">
              <Grid cols={3} gap="sm">
                <StatCard label="Posts" value="12" change="+3" trend="up" />
                <StatCard label="Comments" value="48" change="+7" trend="up" />
                <StatCard label="Reports" value="0" trend="neutral" />
              </Grid>
              <Card padding="md">
                <h3 className="text-(length:--font-size-body-xs) font-semibold text-primary mb-3">Engagement</h3>
                <Progress value={78} label="Profile completeness" showLabel className="mb-3" />
                <Progress value={92} label="Email open rate" showLabel color="success" className="mb-3" />
                <Progress value={45} label="Content contribution" showLabel color="purple" />
              </Card>
            </div>
          ),
        },
      ]} />
    </div>
  )
}
