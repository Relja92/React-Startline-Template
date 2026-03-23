import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { Rating } from '../Rating'

describe('Rating', () => {
  it('renders correct number of stars', () => {
    render(<Rating value={3} max={5} readonly />)
    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(5)
  })

  it('calls onChange when star clicked', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Rating value={2} onChange={onChange} />)
    const buttons = screen.getAllByRole('button')
    await user.click(buttons[3]) // click 4th star
    expect(onChange).toHaveBeenCalledWith(4)
  })

  it('does not call onChange when readonly', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Rating value={3} onChange={onChange} readonly />)
    const buttons = screen.getAllByRole('button')
    await user.click(buttons[0])
    expect(onChange).not.toHaveBeenCalled()
  })

  it('has aria labels', () => {
    render(<Rating value={3} readonly />)
    expect(screen.getByLabelText('1 star')).toBeInTheDocument()
    expect(screen.getByLabelText('3 stars')).toBeInTheDocument()
  })
})
