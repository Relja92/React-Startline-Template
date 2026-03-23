import { Outlet, useLocation, Link, useNavigate } from 'react-router-dom'
import {
  AppShell, Sidebar, Avatar, Badge, Breadcrumb, DropdownMenu,
} from '@/components/ui'
import { ROUTES } from '@/lib/routes'

const sidebarGroups = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', href: ROUTES.ADMIN },
      { label: 'Analytics', href: ROUTES.ADMIN_ANALYTICS },
    ],
  },
  {
    title: 'Manage',
    items: [
      { label: 'Users', href: ROUTES.ADMIN_USERS },
      { label: 'Content', href: ROUTES.ADMIN_CONTENT },
      { label: 'Board', href: ROUTES.ADMIN_BOARD },
      { label: 'Calendar', href: ROUTES.ADMIN_CALENDAR },
      { label: 'Billing', href: ROUTES.ADMIN_BILLING },
    ],
  },
  {
    title: 'Settings',
    items: [
      { label: 'General', href: ROUTES.ADMIN_SETTINGS },
      { label: 'Team', href: ROUTES.ADMIN_TEAM },
      { label: 'Audit Log', href: ROUTES.ADMIN_AUDIT },
    ],
  },
]

const breadcrumbMap: Record<string, { label: string; href?: string }[]> = {
  [ROUTES.ADMIN]: [{ label: 'Admin' }, { label: 'Dashboard' }],
  [ROUTES.ADMIN_ANALYTICS]: [{ label: 'Admin', href: ROUTES.ADMIN }, { label: 'Analytics' }],
  [ROUTES.ADMIN_USERS]: [{ label: 'Admin', href: ROUTES.ADMIN }, { label: 'Users' }],
  [ROUTES.ADMIN_CONTENT]: [{ label: 'Admin', href: ROUTES.ADMIN }, { label: 'Content' }],
  [ROUTES.ADMIN_CONTENT_NEW]: [{ label: 'Admin', href: ROUTES.ADMIN }, { label: 'Content', href: ROUTES.ADMIN_CONTENT }, { label: 'New Post' }],
  [ROUTES.ADMIN_BILLING]: [{ label: 'Admin', href: ROUTES.ADMIN }, { label: 'Billing' }],
  [ROUTES.ADMIN_SETTINGS]: [{ label: 'Admin', href: ROUTES.ADMIN }, { label: 'Settings' }],
  [ROUTES.ADMIN_TEAM]: [{ label: 'Admin', href: ROUTES.ADMIN }, { label: 'Team' }],
  [ROUTES.ADMIN_AUDIT]: [{ label: 'Admin', href: ROUTES.ADMIN }, { label: 'Audit Log' }],
  [ROUTES.ADMIN_BOARD]: [{ label: 'Admin', href: ROUTES.ADMIN }, { label: 'Board' }],
  [ROUTES.ADMIN_CALENDAR]: [{ label: 'Admin', href: ROUTES.ADMIN }, { label: 'Calendar' }],
}

export default function AdminLayout() {
  const location = useLocation()
  const navigate = useNavigate()

  const currentPath = location.pathname
  const crumbs = breadcrumbMap[currentPath] ?? [{ label: 'Admin', href: ROUTES.ADMIN }, { label: 'Page' }]

  const groups = sidebarGroups.map((g) => ({
    ...g,
    items: g.items.map((item) => ({
      ...item,
      active: currentPath === item.href || (item.href !== ROUTES.ADMIN && currentPath.startsWith(item.href)),
    })),
  }))

  return (
    <AppShell
      sidebar={
        <Sidebar
          header={
            <Link to={ROUTES.ADMIN} className="flex items-center gap-2">
              <span className="text-(length:--font-size-card-title-sm) font-bold text-primary">Admin</span>
              <Badge color="brand" size="sm">Panel</Badge>
            </Link>
          }
          groups={groups}
          renderLink={(href, props) => <Link to={href} {...props} />}
          footer={
            <div className="flex items-center gap-2.5">
              <Avatar name="Admin User" size="sm" color="brand" status="online" />
              <div className="min-w-0">
                <div className="text-(length:--font-size-small) font-medium text-primary truncate">Admin User</div>
                <div className="text-(length:--font-size-micro) text-muted truncate">admin@startline.dev</div>
              </div>
            </div>
          }
        />
      }
      header={
        <div className="flex items-center justify-between w-full gap-3">
          <Breadcrumb items={crumbs} />
          <div className="flex items-center gap-3">
            <DropdownMenu
              trigger={
                <button className="w-8 h-8 rounded-full bg-brand-soft flex items-center justify-center text-(length:--font-size-micro) font-bold text-brand">
                  AU
                </button>
              }
              align="right"
              items={[
                { label: 'Profile' },
                { label: 'Settings', onClick: () => navigate(ROUTES.ADMIN_SETTINGS) },
                { divider: true },
                { label: 'Back to site', onClick: () => navigate(ROUTES.HOME) },
                { label: 'Sign out', variant: 'danger' },
              ]}
            />
          </div>
        </div>
      }
    >
      <Outlet />
    </AppShell>
  )
}
