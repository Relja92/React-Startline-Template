import { render } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Skeleton, SkeletonCard, SkeletonTable, SkeletonUser, SkeletonText } from '../Skeleton'

describe('Skeleton', () => {
  it('renders with animate-pulse', () => {
    const { container } = render(<Skeleton className="h-4 w-32" />)
    expect(container.firstChild).toHaveClass('animate-pulse')
  })

  it('applies custom className', () => {
    const { container } = render(<Skeleton className="h-10 w-10 rounded-full" />)
    expect(container.firstChild).toHaveClass('rounded-full')
  })
})

describe('SkeletonCard', () => {
  it('renders without error', () => {
    const { container } = render(<SkeletonCard />)
    expect(container.firstChild).toBeInTheDocument()
  })
})

describe('SkeletonTable', () => {
  it('renders correct number of rows', () => {
    const { container } = render(<SkeletonTable rows={3} cols={4} />)
    // Header + 3 rows = 4 row divs
    const rows = container.querySelectorAll('.flex.gap-4')
    expect(rows.length).toBe(4)
  })
})

describe('SkeletonUser', () => {
  it('renders avatar and text placeholders', () => {
    const { container } = render(<SkeletonUser />)
    const circles = container.querySelectorAll('.rounded-full')
    expect(circles.length).toBeGreaterThan(0)
  })
})

describe('SkeletonText', () => {
  it('renders correct number of lines', () => {
    const { container } = render(<SkeletonText lines={4} />)
    const lines = container.querySelectorAll('.animate-pulse')
    expect(lines.length).toBe(4)
  })
})
