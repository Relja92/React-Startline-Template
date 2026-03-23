import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { DescriptionList } from '../DescriptionList'

describe('DescriptionList', () => {
  const items = [
    { label: 'Name', value: 'John Doe' },
    { label: 'Email', value: 'john@example.com' },
  ]

  it('renders all labels and values', () => {
    render(<DescriptionList items={items} />)
    expect(screen.getByText('Name')).toBeInTheDocument()
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.getByText('john@example.com')).toBeInTheDocument()
  })

  it('supports horizontal layout', () => {
    render(<DescriptionList items={items} layout="horizontal" />)
    expect(screen.getByText('Name')).toBeInTheDocument()
  })

  it('supports grid layout', () => {
    render(<DescriptionList items={items} layout="grid" />)
    expect(screen.getByText('Name')).toBeInTheDocument()
  })
})
