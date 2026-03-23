// ─── Notifications List ───
// Renders all notifications with read/unread styling.
// Uses Jotai hooks — no React Query since this is client-side state.

import { Badge, Button, Divider } from '@/components/ui'
import { formatRelativeTime } from '@startline/shared'
import { useNotifications, useUnreadCount, useNotificationActions } from '../hooks'
import { cn } from '@/lib/cn'

const typeIcons = {
  info: '💡',
  success: '✅',
  warning: '⚠️',
  payment: '💰',
}

export function NotificationsList() {
  const notifications = useNotifications()
  const unreadCount = useUnreadCount()
  const { markAsRead, markAllAsRead } = useNotificationActions()

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="text-(length:--font-size-card-title-sm) font-bold text-primary">Notifications</h3>
          {unreadCount > 0 && <Badge color="brand" size="sm">{unreadCount} new</Badge>}
        </div>
        {unreadCount > 0 && (
          <Button variant="ghost" size="sm" onClick={() => markAllAsRead()}>
            Mark all read
          </Button>
        )}
      </div>

      <div className="space-y-1">
        {notifications.map((n, i) => (
          <div key={n.id}>
            <button
              onClick={() => markAsRead(n.id)}
              className={cn(
                'w-full flex items-start gap-3 px-3 py-3 rounded-lg text-left transition-colors',
                n.read ? 'opacity-60' : 'bg-brand-soft/30 hover:bg-brand-soft/50'
              )}
            >
              <span className="text-lg mt-0.5">{typeIcons[n.type]}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className={cn('text-(length:--font-size-body-xs) truncate', n.read ? 'text-secondary' : 'font-medium text-primary')}>
                    {n.title}
                  </span>
                  {!n.read && <div className="w-1.5 h-1.5 rounded-full bg-brand flex-shrink-0" />}
                </div>
                <p className="text-(length:--font-size-small) text-muted truncate">{n.description}</p>
              </div>
              <span className="text-(length:--font-size-micro) text-muted whitespace-nowrap flex-shrink-0">
                {formatRelativeTime(n.createdAt)}
              </span>
            </button>
            {i < notifications.length - 1 && <Divider className="my-0.5" />}
          </div>
        ))}
      </div>
    </div>
  )
}
