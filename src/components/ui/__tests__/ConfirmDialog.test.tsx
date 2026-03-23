import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { ConfirmDialog } from '../ConfirmDialog'

describe('ConfirmDialog', () => {
  it('renders nothing when closed', () => {
    render(<ConfirmDialog open={false} onClose={() => {}} onConfirm={() => {}} />)
    expect(screen.queryByText('Are you sure?')).not.toBeInTheDocument()
  })

  it('renders title and description when open', () => {
    render(<ConfirmDialog open={true} onClose={() => {}} onConfirm={() => {}} title="Delete?" description="Cannot undo" />)
    expect(screen.getByText('Delete?')).toBeInTheDocument()
    expect(screen.getByText('Cannot undo')).toBeInTheDocument()
  })

  it('calls onConfirm and onClose when confirm clicked', async () => {
    const user = userEvent.setup()
    const onConfirm = vi.fn()
    const onClose = vi.fn()
    render(<ConfirmDialog open={true} onClose={onClose} onConfirm={onConfirm} confirmLabel="Delete" />)
    await user.click(screen.getByText('Delete'))
    expect(onConfirm).toHaveBeenCalledTimes(1)
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('calls onClose when cancel clicked', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(<ConfirmDialog open={true} onClose={onClose} onConfirm={() => {}} cancelLabel="Nevermind" />)
    await user.click(screen.getByText('Nevermind'))
    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
