// ─── Notifications Store (Jotai) ───
// This feature is primarily client-side state — a good example of
// when Jotai alone is sufficient (no React Query needed).
//
// Pattern: base atom holds the data, derived atoms compute views.

import { atom } from 'jotai'
import type { Notification } from '../types'
import { mockNotifications } from '../api/mockData'

/** All notifications */
export const notificationsAtom = atom<Notification[]>(mockNotifications)

/** Derived: unread notifications only */
export const unreadNotificationsAtom = atom((get) =>
  get(notificationsAtom).filter((n) => !n.read)
)

/** Derived: unread count (used in badge) */
export const unreadCountAtom = atom((get) =>
  get(unreadNotificationsAtom).length
)

/** Action: mark a single notification as read */
export const markAsReadAtom = atom(null, (get, set, id: string) => {
  set(notificationsAtom, get(notificationsAtom).map((n) =>
    n.id === id ? { ...n, read: true } : n
  ))
})

/** Action: mark all notifications as read */
export const markAllAsReadAtom = atom(null, (_get, set) => {
  set(notificationsAtom, (prev) => prev.map((n) => ({ ...n, read: true })))
})
