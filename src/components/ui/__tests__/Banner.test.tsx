import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { Banner } from '../Banner'

describe('Banner', () => {
  it('renders content', () => {
    render(<Banner>New feature available</Banner>)
    expect(screen.getByText('New feature available')).toBeInTheDocument()
  })

  it('has banner role', () => {
    render(<Banner>Content</Banner>)
    expect(screen.getByRole('banner')).toBeInTheDocument()
  })

  it('dismisses when close button clicked', async () => {
    const user = userEvent.setup()
    render(<Banner dismissible>Dismissible</Banner>)
    await user.click(screen.getByRole('button'))
    expect(screen.queryByText('Dismissible')).not.toBeInTheDocument()
  })

  it('renders action when provided', () => {
    render(<Banner action={<button>Upgrade</button>}>New</Banner>)
    expect(screen.getByText('Upgrade')).toBeInTheDocument()
  })
})
