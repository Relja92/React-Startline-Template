import { useAtom } from 'jotai'
import { useNavigate } from 'react-router-dom'
import { commandPaletteOpenAtom } from '@startline/shared'
import { CommandPalette } from './ui'
import { ROUTES } from '../lib/routes'

export function GlobalCommandPalette() {
  const [open, setOpen] = useAtom(commandPaletteOpenAtom)
  const navigate = useNavigate()

  const go = (path: string) => {
    navigate(path)
    setOpen(false)
  }

  return (
    <CommandPalette
      open={open}
      onClose={() => setOpen(false)}
      items={[
        { id: 'home', label: 'Home', description: 'Project overview', group: 'Navigate', shortcut: '⌘H', onSelect: () => go(ROUTES.HOME) },

        // Landing pages
        { id: 'landing', label: 'Landing — Community', description: 'Creator platform', group: 'Landing Pages', onSelect: () => go(ROUTES.LANDING) },
        { id: 'landing-saas', label: 'Landing — SaaS', description: 'Project management tool', group: 'Landing Pages', onSelect: () => go(ROUTES.LANDING_SAAS) },
        { id: 'landing-agency', label: 'Landing — Agency', description: 'Digital agency site', group: 'Landing Pages', onSelect: () => go(ROUTES.LANDING_AGENCY) },
        { id: 'landing-ai', label: 'Landing — AI Platform', description: 'AI API developer tool', group: 'Landing Pages', onSelect: () => go(ROUTES.LANDING_AI) },

        // Admin
        { id: 'admin', label: 'Admin Dashboard', description: 'Admin overview', group: 'Admin', onSelect: () => go(ROUTES.ADMIN) },
        { id: 'admin-users', label: 'Admin Users', description: 'User management', group: 'Admin', onSelect: () => go(ROUTES.ADMIN_USERS) },
        { id: 'admin-analytics', label: 'Admin Analytics', description: 'Charts and metrics', group: 'Admin', onSelect: () => go(ROUTES.ADMIN_ANALYTICS) },
        { id: 'admin-content', label: 'Admin Content', description: 'Content management', group: 'Admin', onSelect: () => go(ROUTES.ADMIN_CONTENT) },
        { id: 'admin-billing', label: 'Admin Billing', description: 'Revenue & invoices', group: 'Admin', onSelect: () => go(ROUTES.ADMIN_BILLING) },
        { id: 'admin-team', label: 'Admin Team', description: 'Team members & roles', group: 'Admin', onSelect: () => go(ROUTES.ADMIN_TEAM) },
        { id: 'admin-settings', label: 'Admin Settings', description: 'App configuration', group: 'Admin', onSelect: () => go(ROUTES.ADMIN_SETTINGS) },
        { id: 'admin-audit', label: 'Audit Log', description: 'Activity tracking', group: 'Admin', onSelect: () => go(ROUTES.ADMIN_AUDIT) },

        // Docs
        { id: 'playground', label: 'Playground', description: 'Interactive component explorer', group: 'Docs', shortcut: '⌘P', onSelect: () => go(ROUTES.PLAYGROUND) },
        { id: 'showcase', label: 'Design Tokens', description: 'Colors, typography, spacing', group: 'Docs', onSelect: () => go(ROUTES.SHOWCASE) },
        { id: 'architecture', label: 'Architecture Guide', description: 'Folder structure & patterns', group: 'Docs', onSelect: () => go(ROUTES.ARCHITECTURE) },

        // Social
        { id: 'social', label: 'Social Feed', description: 'Instagram-like feed', group: 'Social', onSelect: () => go(ROUTES.SOCIAL) },
        { id: 'social-explore', label: 'Explore', description: 'Discover posts', group: 'Social', onSelect: () => go(ROUTES.SOCIAL_EXPLORE) },
        { id: 'social-reels', label: 'Reels', description: 'Short videos', group: 'Social', onSelect: () => go(ROUTES.SOCIAL_REELS) },
        { id: 'social-messages', label: 'Messages', description: 'Direct messages', group: 'Social', onSelect: () => go(ROUTES.SOCIAL_MESSAGES) },
        { id: 'social-profile', label: 'Social Profile', description: 'User profile', group: 'Social', onSelect: () => go(ROUTES.SOCIAL_PROFILE) },
        { id: 'social-create', label: 'Create Post', description: 'New post form', group: 'Social', onSelect: () => go(ROUTES.SOCIAL_CREATE) },

        // Actions
        { id: 'theme', label: 'Switch Theme', description: 'Open the theme switcher', group: 'Actions', onSelect: () => { setOpen(false); document.querySelector<HTMLButtonElement>('[data-theme-switcher] button')?.click() } },
      ]}
    />
  )
}
