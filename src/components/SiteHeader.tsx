import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { Container } from './ui'
import { ROUTES } from '@/lib/routes'

const navGroups = [
  {
    label: 'Design System',
    items: [
      { label: 'Playground', href: ROUTES.PLAYGROUND },
      { label: 'Design Tokens', href: ROUTES.SHOWCASE },
    ],
  },
  {
    label: 'Landing Pages',
    items: [
      { label: 'Community', href: ROUTES.LANDING },
      { label: 'SaaS', href: ROUTES.LANDING_SAAS },
      { label: 'Agency', href: ROUTES.LANDING_AGENCY },
      { label: 'AI Platform', href: ROUTES.LANDING_AI },
    ],
  },
  {
    label: 'Admin',
    items: [
      { label: 'Dashboard', href: ROUTES.ADMIN },
      { label: 'Users', href: ROUTES.ADMIN_USERS },
      { label: 'Analytics', href: ROUTES.ADMIN_ANALYTICS },
      { label: 'Content', href: ROUTES.ADMIN_CONTENT },
      { label: 'Board', href: ROUTES.ADMIN_BOARD },
      { label: 'Calendar', href: ROUTES.ADMIN_CALENDAR },
      { label: 'Billing', href: ROUTES.ADMIN_BILLING },
      { label: 'Team', href: ROUTES.ADMIN_TEAM },
      { label: 'Settings', href: ROUTES.ADMIN_SETTINGS },
      { label: 'Audit Log', href: ROUTES.ADMIN_AUDIT },
    ],
  },
  {
    label: 'Social',
    items: [
      { label: 'Feed', href: ROUTES.SOCIAL },
      { label: 'Explore', href: ROUTES.SOCIAL_EXPLORE },
      { label: 'Reels', href: ROUTES.SOCIAL_REELS },
      { label: 'Messages', href: ROUTES.SOCIAL_MESSAGES },
      { label: 'Profile', href: ROUTES.SOCIAL_PROFILE },
      { label: 'Create Post', href: ROUTES.SOCIAL_CREATE },
      { label: 'Settings', href: ROUTES.SOCIAL_SETTINGS },
    ],
  },
  {
    label: 'Auth',
    items: [
      { label: 'Login', href: ROUTES.LOGIN },
      { label: 'Sign Up', href: ROUTES.SIGNUP },
      { label: 'Forgot Password', href: ROUTES.FORGOT_PASSWORD },
      { label: 'Onboarding', href: ROUTES.ONBOARDING },
      { label: 'Account', href: ROUTES.ACCOUNT },
    ],
  },
  {
    label: 'Docs',
    items: [
      { label: 'Getting Started', href: '/getting-started' },
      { label: 'Architecture', href: ROUTES.ARCHITECTURE },
      { label: '404 Page', href: '/this-page-does-not-exist' },
    ],
  },
]

/**
 * Global site header — visible on every page except the home page.
 * Shows navigation to all template sections.
 */
export function SiteHeader() {
  const { pathname } = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  // Only show on design system pages
  const showOn = ['/playground', '/showcase', '/architecture', '/getting-started']
  if (!showOn.includes(pathname)) return null

  return (
    <header className="sticky top-0 z-(--z-sticky) bg-(--color-bg)/95 backdrop-blur-md border-b border-border">
      <Container className="h-(--size-navbar-scrolled) flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-(length:--font-size-logo) font-extrabold text-primary tracking-tight flex-shrink-0">
          Startline
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navGroups.map((group) => (
            <div
              key={group.label}
              className="relative"
              onMouseEnter={() => setOpenDropdown(group.label)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="px-3 py-2 text-(length:--font-size-small) font-medium text-secondary hover:text-primary transition-colors rounded-lg hover:bg-(--color-bg-hover)">
                {group.label}
              </button>

              {/* Dropdown */}
              {openDropdown === group.label && (
                <div className="absolute top-full left-0 pt-1 z-(--z-dropdown)">
                  <div className="bg-(--color-bg) border border-border rounded-(--radius-inner) shadow-(--shadow-lg) py-1 min-w-[180px]">
                    {group.items.map((item) => (
                      <Link
                        key={item.href}
                        to={item.href}
                        onClick={() => setOpenDropdown(null)}
                        className={`block px-3 py-2 text-(length:--font-size-small) transition-colors ${
                          pathname === item.href
                            ? 'text-brand font-medium bg-brand-soft'
                            : 'text-secondary hover:text-primary hover:bg-(--color-bg-hover)'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Direct links */}
          <Link
            to="/"
            className="px-3 py-2 text-(length:--font-size-small) font-medium text-secondary hover:text-primary transition-colors rounded-lg hover:bg-(--color-bg-hover)"
          >
            Home
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 w-6"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span className={`block h-0.5 bg-primary transition-all duration-(--duration-moderate) ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-0.5 bg-primary transition-all duration-(--duration-moderate) ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 bg-primary transition-all duration-(--duration-moderate) ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </Container>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-(--color-bg) max-h-[70vh] overflow-y-auto">
          <Container className="py-4 space-y-4">
            {navGroups.map((group) => (
              <div key={group.label}>
                <div className="text-(length:--font-size-micro) font-semibold text-muted uppercase tracking-(--tracking-label) mb-2">
                  {group.label}
                </div>
                <div className="space-y-0.5">
                  {group.items.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-3 py-2 rounded-lg text-(length:--font-size-small) transition-colors ${
                        pathname === item.href
                          ? 'text-brand font-medium bg-brand-soft'
                          : 'text-secondary hover:text-primary hover:bg-(--color-bg-hover)'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-(length:--font-size-small) font-medium text-secondary hover:text-primary"
            >
              ← Back to Home
            </Link>
          </Container>
        </div>
      )}
    </header>
  )
}
