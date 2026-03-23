import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merge Tailwind CSS classes with conflict resolution.
 *
 * Combines `clsx` (conditional class joining) with `tailwind-merge`
 * (deduplication of conflicting Tailwind utilities).
 *
 * @example
 * cn('px-4 py-2', isLarge && 'px-8 py-4')
 * // → 'px-8 py-4' when isLarge is true
 *
 * cn('bg-blue text-white', className)
 * // → merges user-supplied className, last-write-wins for conflicts
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
