import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { Tooltip } from '../Tooltip'

describe('Tooltip', () => {
  it('does not show tooltip initially', () => {
    render(<Tooltip content="Help text"><button>Hover</button></Tooltip>)
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
  })

  it('shows tooltip on hover', async () => {
    const user = userEvent.setup()
    render(<Tooltip content="Help text" delay={0}><button>Hover</button></Tooltip>)
    await user.hover(screen.getByText('Hover'))
    expect(await screen.findByRole('tooltip')).toBeInTheDocument()
    expect(screen.getByText('Help text')).toBeInTheDocument()
  })

  it('hides tooltip on unhover', async () => {
    const user = userEvent.setup()
    render(<Tooltip content="Help text" delay={0}><button>Hover</button></Tooltip>)
    await user.hover(screen.getByText('Hover'))
    await user.unhover(screen.getByText('Hover'))
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
  })
})
