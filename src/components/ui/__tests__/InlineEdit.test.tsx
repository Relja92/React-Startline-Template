import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { InlineEdit } from '../InlineEdit'

describe('InlineEdit', () => {
  it('renders value as text', () => {
    render(<InlineEdit value="Hello" onSave={() => {}} />)
    expect(screen.getByText('Hello')).toBeInTheDocument()
  })

  it('enters edit mode on click', async () => {
    const user = userEvent.setup()
    render(<InlineEdit value="Hello" onSave={() => {}} />)
    await user.click(screen.getByText('Hello'))
    expect(screen.getByDisplayValue('Hello')).toBeInTheDocument()
  })

  it('saves on Enter', async () => {
    const user = userEvent.setup()
    const onSave = vi.fn()
    render(<InlineEdit value="Hello" onSave={onSave} />)
    await user.click(screen.getByText('Hello'))
    await user.clear(screen.getByDisplayValue('Hello'))
    await user.type(screen.getByRole('textbox'), 'World')
    await user.keyboard('{Enter}')
    expect(onSave).toHaveBeenCalledWith('World')
  })

  it('cancels on Escape', async () => {
    const user = userEvent.setup()
    const onSave = vi.fn()
    render(<InlineEdit value="Hello" onSave={onSave} />)
    await user.click(screen.getByText('Hello'))
    await user.keyboard('{Escape}')
    expect(onSave).not.toHaveBeenCalled()
    expect(screen.getByText('Hello')).toBeInTheDocument()
  })
})
