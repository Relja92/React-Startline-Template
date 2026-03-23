import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { SectionHeader } from '../SectionHeader'

describe('SectionHeader', () => {
  it('renders title', () => {
    render(<SectionHeader title="Features" />)
    expect(screen.getByText('Features')).toBeInTheDocument()
  })

  it('renders subtitle', () => {
    render(<SectionHeader title="Features" subtitle="Everything you need" />)
    expect(screen.getByText('Everything you need')).toBeInTheDocument()
  })

  it('renders badge', () => {
    render(<SectionHeader title="Features" badge={<span>New</span>} />)
    expect(screen.getByText('New')).toBeInTheDocument()
  })
})
