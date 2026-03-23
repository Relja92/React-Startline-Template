import { Outlet, useLocation, Link } from 'react-router-dom'
import { Avatar, SearchInput } from '@/components/ui'
import { cn } from '@/lib/cn'
import { useState } from 'react'

const sidebarItems = [
  { label: 'Feed', href: '/social', icon: '🏠' },
  { label: 'Explore', href: '/social/explore', icon: '🔍' },
  { label: 'Reels', href: '/social/reels', icon: '🎬' },
  { label: 'Messages', href: '/social/messages', icon: '💬' },
  { label: 'Notifications', href: '/social/notifications', icon: '🔔' },
  { label: 'Create', href: '/social/create', icon: '➕' },
  { label: 'Profile', href: '/social/profile', icon: '👤' },
  { label: 'Settings', href: '/social/settings', icon: '⚙️' },
]

const bottomNav = [
  { label: 'Feed', href: '/social', icon: '🏠' },
  { label: 'Explore', href: '/social/explore', icon: '🔍' },
  { label: 'Create', href: '/social/create', icon: '➕' },
  { label: 'Reels', href: '/social/reels', icon: '🎬' },
  { label: 'Profile', href: '/social/profile', icon: '👤' },
]

const HEADER_H = 'h-14'

export default function SocialLayout() {
  const { pathname } = useLocation()
  const [search, setSearch] = useState('')

  const isActive = (href: string) =>
    href === '/social' ? pathname === '/social' : pathname.startsWith(href)

  return (
    <div className="flex h-screen bg-(--color-bg)">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-(--size-sidebar-tabs) border-r border-border flex-shrink-0">
        {/* Logo — same height as top header */}
        <div className={cn(HEADER_H, 'flex items-center px-(--space-5) border-b border-border')}>
          <Link to="/social" className="text-(length:--font-size-card-title-lg) font-extrabold text-primary tracking-tight">
            Social
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto p-(--space-3) space-y-1">
          {sidebarItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                'flex items-center gap-3 px-(--space-3) py-(--space-2-5) rounded-lg text-(length:--font-size-body-xs) font-medium transition-all duration-(--duration-default)',
                isActive(item.href)
                  ? 'bg-brand-soft text-brand'
                  : 'text-secondary hover:bg-(--color-bg-hover) hover:text-primary'
              )}
            >
              <span className="text-lg w-6 text-center">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        {/* User */}
        <div className="px-(--space-4) py-(--space-3) border-t border-border">
          <div className="flex items-center gap-2.5">
            <Avatar name="Jane Doe" size="sm" color="brand" status="online" />
            <div className="min-w-0">
              <div className="text-(length:--font-size-small) font-medium text-primary truncate">jane_doe</div>
              <div className="text-(length:--font-size-micro) text-muted">Jane Doe</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top header — same height as sidebar logo */}
        <header className={cn(HEADER_H, 'flex-shrink-0 bg-(--color-bg) border-b border-border px-(--space-4) lg:px-(--space-6) flex items-center justify-between gap-3')}>
          <Link to="/social" className="lg:hidden text-(length:--font-size-card-title-sm) font-extrabold text-primary">Social</Link>
          <SearchInput
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.currentTarget.value)}
            onClear={() => setSearch('')}
            className="hidden sm:block w-48"
          />
          <div className="flex items-center gap-4">
            <Link to="/social/notifications" className="relative">
              <span className="text-xl">🔔</span>
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-error text-white text-(length:--font-size-nano) font-bold rounded-full flex items-center justify-center" aria-label="3 notifications">3</span>
            </Link>
            <Link to="/social/messages" className="text-xl">💬</Link>
            <Link to="/social/profile" className="hidden lg:block">
              <Avatar name="Jane Doe" size="sm" color="brand" />
            </Link>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>

        {/* Mobile bottom nav */}
        <nav className="lg:hidden flex-shrink-0 bg-(--color-bg) border-t border-border flex items-center justify-around py-(--space-2)">
          {bottomNav.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                'flex flex-col items-center gap-0.5 px-3 py-1',
                isActive(item.href) ? 'text-brand' : 'text-muted'
              )}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-(length:--font-size-nano) font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )
}
