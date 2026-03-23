import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Breadcrumb } from '../Breadcrumb'

describe('Breadcrumb', () => {
  it('renders all items', () => {
    render(<Breadcrumb items={[{ label: 'Home' }, { label: 'Settings' }, { label: 'Profile' }]} />)
    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('Settings')).toBeInTheDocument()
    expect(screen.getByText('Profile')).toBeInTheDocument()
  })

  it('renders links for items with href', () => {
    render(<Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Current' }]} />)
    expect(screen.getByText('Home').closest('a')).toHaveAttribute('href', '/')
  })

  it('does not render link for last item', () => {
    render(<Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Current' }]} />)
    expect(screen.getByText('Current').closest('a')).toBeNull()
  })

  it('has navigation landmark', () => {
    render(<Breadcrumb items={[{ label: 'Home' }]} />)
    expect(screen.getByLabelText('Breadcrumb')).toBeInTheDocument()
  })
})
