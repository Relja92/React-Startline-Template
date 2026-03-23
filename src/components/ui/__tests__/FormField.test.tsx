import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { FormField } from '../FormField'

describe('FormField', () => {
  it('renders label', () => {
    render(<FormField label="Email"><input /></FormField>)
    expect(screen.getByText('Email')).toBeInTheDocument()
  })

  it('shows required indicator', () => {
    render(<FormField label="Name" required><input /></FormField>)
    expect(screen.getByText('*')).toBeInTheDocument()
  })

  it('shows error', () => {
    render(<FormField label="Email" error="Required"><input /></FormField>)
    expect(screen.getByText('Required')).toBeInTheDocument()
  })

  it('shows hint when no error', () => {
    render(<FormField label="Email" hint="Optional"><input /></FormField>)
    expect(screen.getByText('Optional')).toBeInTheDocument()
  })

  it('hides hint when error present', () => {
    render(<FormField label="Email" hint="Optional" error="Bad"><input /></FormField>)
    expect(screen.queryByText('Optional')).not.toBeInTheDocument()
    expect(screen.getByText('Bad')).toBeInTheDocument()
  })
})
