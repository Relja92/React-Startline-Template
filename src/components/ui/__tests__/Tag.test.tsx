import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { Tag } from '../Tag'

describe('Tag', () => {
  it('renders text', () => {
    render(<Tag>React</Tag>)
    expect(screen.getByText('React')).toBeInTheDocument()
  })

  it('does not show remove button by default', () => {
    render(<Tag>React</Tag>)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('shows remove button when removable', () => {
    render(<Tag removable>React</Tag>)
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('calls onRemove when remove clicked', async () => {
    const user = userEvent.setup()
    const onRemove = vi.fn()
    render(<Tag removable onRemove={onRemove}>React</Tag>)
    await user.click(screen.getByRole('button'))
    expect(onRemove).toHaveBeenCalledTimes(1)
  })
})
