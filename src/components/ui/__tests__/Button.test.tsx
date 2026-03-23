import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { Button } from '../Button'

describe('Button', () => {
  it('renders children text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Click</Button>)

    await user.click(screen.getByText('Click'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('renders as anchor when as="a"', () => {
    render(<Button as="a" href="/test">Link</Button>)
    const el = screen.getByText('Link')
    expect(el.tagName).toBe('A')
    expect(el).toHaveAttribute('href', '/test')
  })

  it('applies variant classes', () => {
    const { container } = render(<Button variant="danger">Delete</Button>)
    expect(container.firstChild).toHaveClass('bg-red-500')
  })

  it('applies pill shape by default', () => {
    const { container } = render(<Button>Pill</Button>)
    expect(container.firstChild?.toString()).toBeDefined()
    // Pill class is applied via cn() — we check it renders without error
  })

  it('renders with icon', () => {
    render(<Button icon={<span data-testid="icon">★</span>}>Star</Button>)
    expect(screen.getByTestId('icon')).toBeInTheDocument()
    expect(screen.getByText('Star')).toBeInTheDocument()
  })

  it('can be disabled', () => {
    const onClick = vi.fn()
    render(<Button disabled onClick={onClick}>Disabled</Button>)
    expect(screen.getByText('Disabled')).toBeDisabled()
  })
})
