import { useState, useRef, useEffect, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface MenuItem {
  label: string
  icon?: ReactNode
  onClick?: () => void
  variant?: 'default' | 'danger'
  disabled?: boolean
}

interface MenuDivider {
  divider: true
}

type MenuEntry = MenuItem | MenuDivider

interface DropdownMenuProps {
  trigger: ReactNode
  items: MenuEntry[]
  align?: 'left' | 'right'
  className?: string
}

function isDivider(entry: MenuEntry): entry is MenuDivider {
  return 'divider' in entry
}

/**
 * Dropdown menu for action lists, triggered by any element.
 *
 * @example
 * <DropdownMenu
 *   trigger={<Button variant="ghost" size="sm">Actions</Button>}
 *   items={[
 *     { label: 'Edit', icon: <EditIcon />, onClick: handleEdit },
 *     { label: 'Duplicate', onClick: handleDuplicate },
 *     { divider: true },
 *     { label: 'Delete', variant: 'danger', onClick: handleDelete },
 *   ]}
 * />
 */
export function DropdownMenu({ trigger, items, align = 'left', className }: DropdownMenuProps) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  return (
    <div ref={menuRef} className={cn('relative inline-flex', className)}>
      <div onClick={() => setOpen(!open)}>{trigger}</div>

      {open && (
        <div
          className={cn(
            'absolute top-full mt-1.5 z-(--z-dropdown) min-w-[180px] bg-(--color-bg) rounded-(--radius-inner) border border-border shadow-(--shadow-xl) py-1 animate-[fadeIn_0.12s_ease-out]',
            align === 'right' ? 'right-0' : 'left-0'
          )}
        >
          {items.map((entry, i) => {
            if (isDivider(entry)) {
              return <div key={i} className="my-1 border-t border-border" />
            }
            return (
              <button
                key={i}
                disabled={entry.disabled}
                onClick={() => {
                  entry.onClick?.()
                  setOpen(false)
                }}
                className={cn(
                  'w-full flex items-center gap-2.5 px-(--space-3) py-(--space-2) text-left text-(length:--font-size-body-xs) transition-colors',
                  entry.variant === 'danger'
                    ? 'text-red-500 hover:bg-red-500/5'
                    : 'text-secondary hover:bg-bg-subtle hover:text-primary',
                  entry.disabled && 'opacity-(--opacity-disabled) cursor-not-allowed'
                )}
              >
                {entry.icon && <span className="flex-shrink-0 w-4 h-4 flex items-center justify-center">{entry.icon}</span>}
                {entry.label}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
