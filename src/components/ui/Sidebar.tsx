import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface SidebarItem {
  label: string
  icon?: ReactNode
  href?: string
  active?: boolean
  badge?: string
  onClick?: () => void
}

interface SidebarGroup {
  title?: string
  items: SidebarItem[]
}

interface SidebarProps {
  groups: SidebarGroup[]
  header?: ReactNode
  footer?: ReactNode
  collapsed?: boolean
  /**
   * Custom link renderer for SPA navigation.
   * When provided, items with `href` use this instead of native `<a>`.
   * Pass React Router's Link or Next.js Link here.
   *
   * @example
   * import { Link } from 'react-router-dom'
   * <Sidebar renderLink={(href, props) => <Link to={href} {...props} />} />
   */
  renderLink?: (href: string, props: { className: string; children: ReactNode; onClick?: () => void }) => ReactNode
  className?: string
}

/**
 * Vertical sidebar navigation for dashboard layouts.
 * Supports SPA navigation via the `renderLink` prop.
 */
export function Sidebar({
  groups,
  header,
  footer,
  collapsed = false,
  renderLink,
  className,
}: SidebarProps) {
  return (
    <aside
      className={cn(
        'flex flex-col h-full bg-bg-alt border-r border-border transition-all duration-(--duration-moderate)',
        collapsed ? 'w-16' : 'w-(--size-sidebar-tabs)',
        className
      )}
    >
      {header && (
        <div className="h-14 flex items-center px-(--space-4) border-b border-border">{header}</div>
      )}

      <nav className="flex-1 overflow-y-auto p-3 space-y-5">
        {groups.map((group, gi) => (
          <div key={gi}>
            {group.title && !collapsed && (
              <div className="text-(length:--font-size-micro) font-semibold text-muted uppercase tracking-(--tracking-label) px-3 mb-2">
                {group.title}
              </div>
            )}
            <div className="space-y-0.5">
              {group.items.map((item, ii) => {
                const itemClasses = cn(
                  'w-full flex items-center gap-2.5 px-(--space-3) py-(--space-2) rounded-lg text-(length:--font-size-body-xs) font-medium transition-all duration-(--duration-default)',
                  item.active
                    ? 'bg-brand-soft text-brand'
                    : 'text-secondary hover:bg-bg-subtle hover:text-primary'
                )

                const content = (
                  <>
                    {item.icon && (
                      <span className="flex-shrink-0 w-5 h-5 flex items-center justify-center">
                        {item.icon}
                      </span>
                    )}
                    {!collapsed && (
                      <>
                        <span className="flex-1 text-left truncate">{item.label}</span>
                        {item.badge && (
                          <span className="text-(length:--font-size-nano) font-semibold bg-brand text-white px-1.5 py-0.5 rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </>
                )

                // Use custom link renderer for SPA navigation
                if (item.href && renderLink) {
                  return (
                    <span key={ii}>
                      {renderLink(item.href, { className: itemClasses, children: content, onClick: item.onClick })}
                    </span>
                  )
                }

                // Fallback: native <a> or <button>
                if (item.href) {
                  return (
                    <a key={ii} href={item.href} onClick={item.onClick} className={itemClasses}>
                      {content}
                    </a>
                  )
                }

                return (
                  <button key={ii} onClick={item.onClick} className={itemClasses}>
                    {content}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {footer && (
        <div className="px-(--space-4) py-(--space-3) border-t border-border mt-auto">{footer}</div>
      )}
    </aside>
  )
}
