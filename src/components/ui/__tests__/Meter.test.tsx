import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Meter } from '../Meter'

describe('Meter', () => {
  it('renders meter role', () => {
    render(<Meter value={50} />)
    expect(screen.getByRole('meter')).toBeInTheDocument()
  })

  it('shows label', () => {
    render(<Meter value={50} label="Disk usage" showValue />)
    expect(screen.getByText('Disk usage')).toBeInTheDocument()
    expect(screen.getByText('50%')).toBeInTheDocument()
  })

  it('uses custom format', () => {
    render(<Meter value={75} showValue formatValue={(v, m) => `${v}/${m}GB`} />)
    expect(screen.getByText('75/100GB')).toBeInTheDocument()
  })
})
