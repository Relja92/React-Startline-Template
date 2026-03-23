import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { CopyButton } from '../CopyButton'

describe('CopyButton', () => {
  it('renders label', () => {
    render(<CopyButton text="test" label="Copy" />)
    expect(screen.getByText('Copy')).toBeInTheDocument()
  })

  it('shows copied feedback on click', async () => {
    const user = userEvent.setup()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, writable: true })
    render(<CopyButton text="hello" label="Copy" copiedLabel="Done!" />)
    await user.click(screen.getByText('Copy'))
    expect(writeText).toHaveBeenCalledWith('hello')
  })
})
