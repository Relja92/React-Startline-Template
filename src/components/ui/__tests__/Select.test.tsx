import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Select } from '../Select'

const options = [
  { value: 'a', label: 'Option A' },
  { value: 'b', label: 'Option B' },
  { value: 'c', label: 'Option C' },
]

describe('Select', () => {
  it('renders with label', () => {
    render(<Select label="Plan" options={options} />)
    expect(screen.getByText('Plan')).toBeInTheDocument()
  })

  it('renders all options', () => {
    render(<Select options={options} />)
    expect(screen.getByText('Option A')).toBeInTheDocument()
    expect(screen.getByText('Option B')).toBeInTheDocument()
    expect(screen.getByText('Option C')).toBeInTheDocument()
  })

  it('renders placeholder', () => {
    render(<Select options={options} placeholder="Choose..." />)
    expect(screen.getByText('Choose...')).toBeInTheDocument()
  })

  it('shows error message', () => {
    render(<Select options={options} error="Required" />)
    expect(screen.getByText('Required')).toBeInTheDocument()
  })

  it('shows hint when no error', () => {
    render(<Select options={options} hint="Pick one" />)
    expect(screen.getByText('Pick one')).toBeInTheDocument()
  })
})
