import type { Notification } from '../types'

export const mockNotifications: Notification[] = [
  { id: '1', title: 'New member joined', description: 'Alex Johnson subscribed to the Pro plan.', type: 'success', read: false, createdAt: '2026-03-22T09:55:00Z', updatedAt: '2026-03-22T09:55:00Z' },
  { id: '2', title: 'Payment received', description: 'You received $49.99 from Sarah Chen.', type: 'payment', read: false, createdAt: '2026-03-22T09:30:00Z', updatedAt: '2026-03-22T09:30:00Z' },
  { id: '3', title: 'Content flagged', description: '"Advanced Tips" was flagged for review.', type: 'warning', read: false, createdAt: '2026-03-22T08:00:00Z', updatedAt: '2026-03-22T08:00:00Z' },
  { id: '4', title: 'Payout processed', description: '$2,450 has been sent to your bank account.', type: 'payment', read: true, createdAt: '2026-03-21T14:00:00Z', updatedAt: '2026-03-21T14:00:00Z' },
  { id: '5', title: 'New feature available', description: 'Command palette (⌘K) is now available.', type: 'info', read: true, createdAt: '2026-03-20T10:00:00Z', updatedAt: '2026-03-20T10:00:00Z' },
]
