import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Grid } from '../Grid'

describe('Grid', () => {
  it('renders children', () => {
    render(<Grid><div>A</div><div>B</div></Grid>)
    expect(screen.getByText('A')).toBeInTheDocument()
    expect(screen.getByText('B')).toBeInTheDocument()
  })

  it('applies grid class', () => {
    const { container } = render(<Grid cols={3}><div>A</div></Grid>)
    expect(container.firstChild).toHaveClass('grid')
  })
})
