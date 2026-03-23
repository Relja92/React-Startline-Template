import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { TruncatedText } from '../TruncatedText'

describe('TruncatedText', () => {
  it('truncates long text', () => {
    render(<TruncatedText text="This is a very long piece of text that should be truncated" maxLength={20} />)
    expect(screen.getByText(/This is a very long/)).toBeInTheDocument()
    expect(screen.getByText('Show more')).toBeInTheDocument()
  })

  it('does not truncate short text', () => {
    render(<TruncatedText text="Short" maxLength={100} />)
    expect(screen.getByText('Short')).toBeInTheDocument()
    expect(screen.queryByText('Show more')).not.toBeInTheDocument()
  })

  it('expands on Show more click', async () => {
    const user = userEvent.setup()
    const text = 'This is a long text that should be truncated and then expanded'
    render(<TruncatedText text={text} maxLength={20} />)
    await user.click(screen.getByText('Show more'))
    expect(screen.getByText('Show less')).toBeInTheDocument()
  })
})
