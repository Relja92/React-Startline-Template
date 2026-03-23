import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Kbd } from '../Kbd'

describe('Kbd', () => {
  it('renders keyboard shortcut text', () => {
    render(<Kbd>⌘K</Kbd>)
    expect(screen.getByText('⌘K')).toBeInTheDocument()
  })

  it('renders as kbd element', () => {
    render(<Kbd>Enter</Kbd>)
    expect(screen.getByText('Enter').tagName).toBe('KBD')
  })
})
