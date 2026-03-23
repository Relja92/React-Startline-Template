import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Badge } from '../Badge'

describe('Badge', () => {
  it('renders text content', () => {
    render(<Badge>Active</Badge>)
    expect(screen.getByText('Active')).toBeInTheDocument()
  })

  it('renders with icon', () => {
    render(<Badge icon={<span data-testid="icon">✨</span>}>New</Badge>)
    expect(screen.getByTestId('icon')).toBeInTheDocument()
    expect(screen.getByText('New')).toBeInTheDocument()
  })

  it('applies color variant', () => {
    const { container } = render(<Badge color="success">Done</Badge>)
    const badge = container.firstChild as HTMLElement
    expect(badge.className).toContain('text-success')
  })

  it('applies size variant', () => {
    const { container } = render(<Badge size="lg">Large</Badge>)
    const badge = container.firstChild as HTMLElement
    expect(badge.className).toContain('py-1.5')
  })

  it('supports non-pill shape', () => {
    render(<Badge pill={false}>Tag</Badge>)
    expect(screen.getByText('Tag')).toBeInTheDocument()
  })
})
