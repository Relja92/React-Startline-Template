import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Stack } from '../Stack'

describe('Stack', () => {
  it('renders children', () => {
    render(<Stack><div>A</div><div>B</div></Stack>)
    expect(screen.getByText('A')).toBeInTheDocument()
    expect(screen.getByText('B')).toBeInTheDocument()
  })

  it('applies vertical direction by default', () => {
    const { container } = render(<Stack><div>A</div></Stack>)
    expect(container.firstChild).toHaveClass('flex-col')
  })

  it('applies horizontal direction', () => {
    const { container } = render(<Stack direction="horizontal"><div>A</div></Stack>)
    expect(container.firstChild).toHaveClass('flex-row')
  })
})
