import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Stepper } from '../Stepper'

const steps = [
  { label: 'Account' },
  { label: 'Profile' },
  { label: 'Complete' },
]

describe('Stepper', () => {
  it('renders all step labels', () => {
    render(<Stepper steps={steps} currentStep={0} />)
    expect(screen.getByText('Account')).toBeInTheDocument()
    expect(screen.getByText('Profile')).toBeInTheDocument()
    expect(screen.getByText('Complete')).toBeInTheDocument()
  })

  it('shows step numbers', () => {
    render(<Stepper steps={steps} currentStep={0} />)
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
  })

  it('shows checkmark for completed steps', () => {
    render(<Stepper steps={steps} currentStep={2} />)
    // Steps 0 and 1 should be complete (no number visible, replaced by checkmark svg)
    expect(screen.queryByText('1')).not.toBeInTheDocument()
    expect(screen.queryByText('2')).not.toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument() // current step still shows number
  })

  it('renders descriptions in vertical mode', () => {
    render(<Stepper steps={[{ label: 'Step 1', description: 'Do the thing' }]} currentStep={0} orientation="vertical" />)
    expect(screen.getByText('Do the thing')).toBeInTheDocument()
  })
})
