import { useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface Tab {
  label: string
  icon?: ReactNode
  content: ReactNode
}

interface TabsProps {
  tabs: Tab[]
  /** Vertical layout with sidebar */
  vertical?: boolean
  /** Activate on hover (vertical only) */
  hoverActivate?: boolean
  defaultIndex?: number
  className?: string
}

/**
 * Tab navigation with horizontal or vertical layout.
 *
 * @example
 * <Tabs
 *   vertical
 *   hoverActivate
 *   tabs={[
 *     { label: 'Members', icon: <UsersIcon />, content: <MembersPanel /> },
 *     { label: 'Payments', icon: <DollarIcon />, content: <PaymentsPanel /> },
 *   ]}
 * />
 */
export function Tabs({
  tabs,
  vertical = false,
  hoverActivate = false,
  defaultIndex = 0,
  className,
}: TabsProps) {
  const [active, setActive] = useState(defaultIndex)

  const tabButtons = tabs.map((tab, i) => (
    <button
      key={tab.label}
      onClick={() => setActive(i)}
      onMouseEnter={hoverActivate ? () => setActive(i) : undefined}
      className={cn(
        'flex items-center gap-2.5 px-(--space-4) py-(--space-2-5) rounded-lg text-(length:--font-size-body-xs) font-medium whitespace-nowrap transition-all duration-(--duration-default)',
        active === i
          ? 'bg-brand-soft text-brand'
          : 'text-secondary hover:bg-bg-subtle'
      )}
    >
      {tab.icon}
      {tab.label}
    </button>
  ))

  if (vertical) {
    return (
      <div className={cn('flex flex-col lg:flex-row gap-8', className)}>
        <div className="lg:w-(--size-sidebar-tabs) flex-shrink-0">
          <div className="lg:sticky lg:top-24 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {tabButtons}
          </div>
        </div>
        <div className="flex-1 bg-(--color-bg) rounded-(--radius-card-lg) border border-border p-6 md:p-8 min-h-[420px]">
          {tabs[active].content}
        </div>
      </div>
    )
  }

  return (
    <div className={cn('', className)}>
      <div className="flex gap-1 border-b border-border mb-6 overflow-x-auto">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            onClick={() => setActive(i)}
            className={cn(
              'flex items-center gap-2 px-(--space-4) py-(--space-2-5) text-(length:--font-size-body-xs) font-medium whitespace-nowrap transition-all duration-(--duration-default) border-b-2 -mb-[1px]',
              active === i
                ? 'border-brand text-brand'
                : 'border-transparent text-secondary hover:text-primary'
            )}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>
      <div>{tabs[active].content}</div>
    </div>
  )
}
