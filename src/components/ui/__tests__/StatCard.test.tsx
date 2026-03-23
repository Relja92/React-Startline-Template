import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { StatCard } from '../StatCard'

describe('StatCard', () => {
  it('renders label and value', () => {
    render(<StatCard label="Revenue" value="$12,458" />)
    expect(screen.getByText('Revenue')).toBeInTheDocument()
    expect(screen.getByText('$12,458')).toBeInTheDocument()
  })

  it('renders change indicator', () => {
    render(<StatCard label="Users" value="1,247" change="+12%" trend="up" />)
    expect(screen.getByText('+12%')).toBeInTheDocument()
  })
})
