import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Divider } from '../Divider'

describe('Divider', () => {
  it('renders horizontal divider by default', () => {
    const { container } = render(<Divider />)
    expect(container.firstChild).toHaveClass('bg-border')
  })

  it('renders label when provided', () => {
    render(<Divider label="or" />)
    expect(screen.getByText('or')).toBeInTheDocument()
  })

  it('renders vertical divider', () => {
    const { container } = render(<Divider orientation="vertical" />)
    expect(container.firstChild).toHaveClass('w-px')
  })
})
