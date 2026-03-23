import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

const colsMap = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 md:grid-cols-3',
  4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
} as const

type Cols = keyof typeof colsMap

interface GridProps {
  cols?: Cols
  gap?: 'sm' | 'md' | 'lg'
  children: ReactNode
  className?: string
}

const gapMap = {
  sm: 'gap-3',
  md: 'gap-5',
  lg: 'gap-6',
} as const

/**
 * Responsive grid layout with column and gap presets.
 *
 * @example
 * <Grid cols={4} gap="md">
 *   <Card>…</Card>
 *   <Card>…</Card>
 *   <Card>…</Card>
 *   <Card>…</Card>
 * </Grid>
 */
export function Grid({ cols = 3, gap = 'md', children, className }: GridProps) {
  return (
    <div className={cn('grid', colsMap[cols], gapMap[gap], className)}>
      {children}
    </div>
  )
}
