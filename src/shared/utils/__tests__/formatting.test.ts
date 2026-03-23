import { describe, it, expect } from 'vitest'
import { formatCurrency, formatCompactNumber, formatDate } from '../index'

describe('formatCurrency', () => {
  it('formats USD by default', () => {
    expect(formatCurrency(1234.5)).toBe('$1,234.50')
  })

  it('formats zero', () => {
    expect(formatCurrency(0)).toBe('$0.00')
  })

  it('formats large numbers', () => {
    expect(formatCurrency(1000000)).toBe('$1,000,000.00')
  })
})

describe('formatCompactNumber', () => {
  it('returns raw number below 1000', () => {
    expect(formatCompactNumber(500)).toBe('500')
  })

  it('formats thousands with K', () => {
    expect(formatCompactNumber(1200)).toBe('1.2K')
  })

  it('formats millions with M', () => {
    expect(formatCompactNumber(2500000)).toBe('2.5M')
  })
})

describe('formatDate', () => {
  it('formats a date string', () => {
    const result = formatDate('2026-03-20T10:00:00Z')
    expect(result).toContain('Mar')
    expect(result).toContain('20')
    expect(result).toContain('2026')
  })
})
