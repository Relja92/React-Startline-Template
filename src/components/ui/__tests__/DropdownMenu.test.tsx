import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { DropdownMenu } from '../DropdownMenu'

describe('DropdownMenu', () => {
  it('does not show menu initially', () => {
    render(<DropdownMenu trigger={<button>Open</button>} items={[{ label: 'Edit' }]} />)
    expect(screen.queryByText('Edit')).not.toBeInTheDocument()
  })

  it('shows menu when trigger clicked', async () => {
    const user = userEvent.setup()
    render(<DropdownMenu trigger={<button>Open</button>} items={[{ label: 'Edit' }]} />)
    await user.click(screen.getByText('Open'))
    expect(screen.getByText('Edit')).toBeInTheDocument()
  })

  it('calls onClick when item clicked', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<DropdownMenu trigger={<button>Open</button>} items={[{ label: 'Edit', onClick }]} />)
    await user.click(screen.getByText('Open'))
    await user.click(screen.getByText('Edit'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('closes after item click', async () => {
    const user = userEvent.setup()
    render(<DropdownMenu trigger={<button>Open</button>} items={[{ label: 'Edit', onClick: () => {} }]} />)
    await user.click(screen.getByText('Open'))
    await user.click(screen.getByText('Edit'))
    expect(screen.queryByText('Edit')).not.toBeInTheDocument()
  })

  it('disables items with disabled prop', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<DropdownMenu trigger={<button>Open</button>} items={[{ label: 'Locked', onClick, disabled: true }]} />)
    await user.click(screen.getByText('Open'))
    const item = screen.getByText('Locked')
    expect(item.closest('button')).toBeDisabled()
  })
})
