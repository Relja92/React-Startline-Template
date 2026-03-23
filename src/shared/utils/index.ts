// ─── Shared Utilities ───
// Pure functions used across features. No React, no state — just transforms.

/**
 * Format a number as currency.
 * @example formatCurrency(1234.5) → "$1,234.50"
 */
export function formatCurrency(amount: number, currency = 'USD', locale = 'en-US'): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount)
}

/**
 * Format a date string to a human-readable format.
 * @example formatDate('2026-03-20T10:00:00Z') → "Mar 20, 2026"
 */
export function formatDate(dateStr: string, options?: Intl.DateTimeFormatOptions): string {
  const defaults: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    ...options,
  }
  return new Date(dateStr).toLocaleDateString('en-US', defaults)
}

/**
 * Format a date string as relative time.
 * @example formatRelativeTime('2026-03-20T09:55:00Z') → "5 minutes ago"
 */
export function formatRelativeTime(dateStr: string): string {
  const now = Date.now()
  const diff = now - new Date(dateStr).getTime()
  const seconds = Math.floor(diff / 1000)

  if (seconds < 60) return 'just now'
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}d ago`
  return formatDate(dateStr)
}

/**
 * Format a large number with K/M suffixes.
 * @example formatCompactNumber(12458) → "12.5K"
 */
export function formatCompactNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`
  return String(num)
}

/**
 * Generate a unique ID. For mock data only — use UUIDs in production.
 */
export function generateId(): string {
  return Math.random().toString(36).slice(2, 11)
}

/**
 * Clamp a number between min and max.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

/**
 * Delay for a given number of milliseconds.
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
