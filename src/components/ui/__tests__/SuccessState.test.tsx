import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { SuccessState } from '../SuccessState'

describe('SuccessState', () => {
  it('renders title', () => {
    render(<SuccessState title="Done!" />)
    expect(screen.getByText('Done!')).toBeInTheDocument()
  })

  it('renders description', () => {
    render(<SuccessState title="Done!" description="Check your email" />)
    expect(screen.getByText('Check your email')).toBeInTheDocument()
  })

  it('renders action', () => {
    render(<SuccessState title="Done!" action={<button>Continue</button>} />)
    expect(screen.getByText('Continue')).toBeInTheDocument()
  })
})
