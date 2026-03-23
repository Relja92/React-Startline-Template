import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Container } from '../Container'

describe('Container', () => {
  it('renders children', () => {
    render(<Container>Content</Container>)
    expect(screen.getByText('Content')).toBeInTheDocument()
  })

  it('applies page gutter padding', () => {
    const { container } = render(<Container>Content</Container>)
    expect(container.firstChild).toHaveClass('px-(--space-page-x)')
  })

  it('centers content', () => {
    const { container } = render(<Container>Content</Container>)
    expect(container.firstChild).toHaveClass('mx-auto')
  })
})
