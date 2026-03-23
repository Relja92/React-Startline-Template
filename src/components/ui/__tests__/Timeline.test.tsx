import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Timeline } from '../Timeline'

describe('Timeline', () => {
  it('renders all items', () => {
    render(<Timeline items={[
      { title: 'Event 1', date: '1h ago' },
      { title: 'Event 2', date: '2h ago' },
    ]} />)
    expect(screen.getByText('Event 1')).toBeInTheDocument()
    expect(screen.getByText('Event 2')).toBeInTheDocument()
  })

  it('renders descriptions', () => {
    render(<Timeline items={[{ title: 'Event', description: 'Details here' }]} />)
    expect(screen.getByText('Details here')).toBeInTheDocument()
  })

  it('renders dates', () => {
    render(<Timeline items={[{ title: 'Event', date: '5m ago' }]} />)
    expect(screen.getByText('5m ago')).toBeInTheDocument()
  })
})
