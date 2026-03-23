import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { EmptyState } from '../EmptyState'

describe('EmptyState', () => {
  it('renders title', () => {
    render(<EmptyState title="No results" />)
    expect(screen.getByText('No results')).toBeInTheDocument()
  })

  it('renders description', () => {
    render(<EmptyState title="Empty" description="Try different filters" />)
    expect(screen.getByText('Try different filters')).toBeInTheDocument()
  })

  it('renders action button', () => {
    render(<EmptyState title="Empty" action={<button>Retry</button>} />)
    expect(screen.getByText('Retry')).toBeInTheDocument()
  })
})
