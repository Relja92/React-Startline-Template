import type { BaseEntity } from '@startline/shared'

export interface Notification extends BaseEntity {
  title: string
  description: string
  type: 'info' | 'success' | 'warning' | 'payment'
  read: boolean
}
