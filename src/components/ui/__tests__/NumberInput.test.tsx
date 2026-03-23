import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { NumberInput } from '../NumberInput'

describe('NumberInput', () => {
  it('renders current value', () => {
    render(<NumberInput value={5} onChange={() => {}} />)
    expect(screen.getByDisplayValue('5')).toBeInTheDocument()
  })

  it('renders label', () => {
    render(<NumberInput value={1} onChange={() => {}} label="Quantity" />)
    expect(screen.getByText('Quantity')).toBeInTheDocument()
  })

  it('increments on plus click', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<NumberInput value={5} onChange={onChange} />)
    const buttons = screen.getAllByRole('button')
    await user.click(buttons[1]) // increment button
    expect(onChange).toHaveBeenCalledWith(6)
  })

  it('decrements on minus click', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<NumberInput value={5} onChange={onChange} />)
    const buttons = screen.getAllByRole('button')
    await user.click(buttons[0]) // decrement button
    expect(onChange).toHaveBeenCalledWith(4)
  })

  it('disables decrement at min', () => {
    render(<NumberInput value={0} onChange={() => {}} min={0} />)
    const buttons = screen.getAllByRole('button')
    expect(buttons[0]).toBeDisabled()
  })

  it('disables increment at max', () => {
    render(<NumberInput value={10} onChange={() => {}} max={10} />)
    const buttons = screen.getAllByRole('button')
    expect(buttons[1]).toBeDisabled()
  })
})
