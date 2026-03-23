import { NavLink as RouterNavLink, type NavLinkProps as RouterNavLinkProps } from 'react-router-dom'
import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface NavLinkProps extends Omit<RouterNavLinkProps, 'className'> {
  icon?: ReactNode
  badge?: string
  className?: string
}

/**
 * Navigation link that highlights when route matches.
 *
 * @example
 * <NavLink to="/dashboard" icon={<HomeIcon />}>Dashboard</NavLink>
 * <NavLink to="/settings" badge="3">Settings</NavLink>
 */
export function NavLink({ icon, badge, children, className, ...props }: NavLinkProps) {
  return (
    <RouterNavLink
      className={({ isActive }) =>
        cn(
          'flex items-center gap-2.5 px-3 py-2 rounded-lg text-(length:--font-size-body-xs) font-medium transition-all duration-(--duration-default)',
          isActive
            ? 'bg-brand-soft text-brand'
            : 'text-secondary hover:bg-bg-subtle hover:text-primary',
          className
        )
      }
      {...props}
    >
      {icon && <span className="flex-shrink-0 w-5 h-5 flex items-center justify-center">{icon}</span>}
      <span className="flex-1">{children as ReactNode}</span>
      {badge && (
        <span className="text-(length:--font-size-nano) font-semibold bg-brand text-white px-1.5 py-0.5 rounded-full">
          {badge}
        </span>
      )}
    </RouterNavLink>
  )
}
