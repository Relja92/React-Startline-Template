// ─── Notifications Hooks ───
// Convenience hooks that wrap Jotai atoms.
// Components import these instead of atoms directly.

import { useAtomValue, useSetAtom } from 'jotai'
import {
  notificationsAtom,
  unreadCountAtom,
  markAsReadAtom,
  markAllAsReadAtom,
} from '../store'

/**
 * Read all notifications.
 * @example
 * const notifications = useNotifications()
 */
export function useNotifications() {
  return useAtomValue(notificationsAtom)
}

/**
 * Get unread notification count.
 * @example
 * const count = useUnreadCount() // 3
 */
export function useUnreadCount() {
  return useAtomValue(unreadCountAtom)
}

/**
 * Actions: mark single or all notifications as read.
 * @example
 * const { markAsRead, markAllAsRead } = useNotificationActions()
 * markAsRead('notification-1')
 * markAllAsRead()
 */
export function useNotificationActions() {
  const markAsRead = useSetAtom(markAsReadAtom)
  const markAllAsRead = useSetAtom(markAllAsReadAtom)
  return { markAsRead, markAllAsRead }
}
