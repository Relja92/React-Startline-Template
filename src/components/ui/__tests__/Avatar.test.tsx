import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Avatar } from '../Avatar'

describe('Avatar', () => {
  it('renders initials from name', () => {
    render(<Avatar name="John Doe" />)
    expect(screen.getByText('JD')).toBeInTheDocument()
  })

  it('renders single initial for single name', () => {
    render(<Avatar name="John" />)
    expect(screen.getByText('J')).toBeInTheDocument()
  })

  it('renders image when src provided', () => {
    render(<Avatar name="John" src="/avatar.jpg" />)
    expect(screen.getByAltText('John')).toBeInTheDocument()
  })

  it('shows status indicator when status provided', () => {
    const { container } = render(<Avatar name="John" status="online" />)
    const dots = container.querySelectorAll('.rounded-full')
    expect(dots.length).toBeGreaterThan(1)
  })
})
