import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import { Collapsible } from '../Collapsible'

describe('Collapsible', () => {
  it('hides content by default', () => {
    render(<Collapsible trigger={<span>Toggle</span>}><div>Hidden</div></Collapsible>)
    const content = screen.getByText('Hidden')
    expect(content.parentElement?.parentElement).toHaveStyle({ maxHeight: '0px' })
  })

  it('shows content when defaultOpen', () => {
    render(<Collapsible trigger={<span>Toggle</span>} defaultOpen><div>Visible</div></Collapsible>)
    const content = screen.getByText('Visible')
    expect(content.parentElement?.parentElement).toHaveStyle({ maxHeight: '1000px' })
  })

  it('toggles on click', async () => {
    const user = userEvent.setup()
    render(<Collapsible trigger={<span>Toggle</span>}><div>Content</div></Collapsible>)
    await user.click(screen.getByText('Toggle'))
    const content = screen.getByText('Content')
    expect(content.parentElement?.parentElement).toHaveStyle({ maxHeight: '1000px' })
  })
})
