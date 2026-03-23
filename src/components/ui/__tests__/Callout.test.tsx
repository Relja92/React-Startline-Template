import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Callout } from '../Callout'

describe('Callout', () => {
  it('renders children', () => {
    render(<Callout>Important info</Callout>)
    expect(screen.getByText('Important info')).toBeInTheDocument()
  })

  it('renders icon', () => {
    render(<Callout icon="💡">Tip</Callout>)
    expect(screen.getByText('💡')).toBeInTheDocument()
  })
})
