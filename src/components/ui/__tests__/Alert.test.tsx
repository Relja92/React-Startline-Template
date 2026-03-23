import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { Alert } from '../Alert'

describe('Alert', () => {
  it('renders children', () => {
    render(<Alert>Something happened</Alert>)
    expect(screen.getByText('Something happened')).toBeInTheDocument()
  })

  it('renders title when provided', () => {
    render(<Alert title="Warning">Details here</Alert>)
    expect(screen.getByText('Warning')).toBeInTheDocument()
  })

  it('applies variant styles', () => {
    const { container } = render(<Alert variant="error">Error</Alert>)
    expect(container.firstChild).toHaveAttribute('role', 'alert')
  })

  it('shows dismiss button when dismissible', () => {
    render(<Alert dismissible>Dismissible</Alert>)
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('calls onDismiss when dismiss button clicked', async () => {
    const user = userEvent.setup()
    const onDismiss = vi.fn()
    render(<Alert dismissible onDismiss={onDismiss}>Dismiss me</Alert>)
    await user.click(screen.getByRole('button'))
    expect(onDismiss).toHaveBeenCalledTimes(1)
  })

  it('does not show dismiss button when not dismissible', () => {
    render(<Alert>Not dismissible</Alert>)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
