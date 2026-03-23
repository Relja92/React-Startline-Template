import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { useDebounce } from '../useDebounce'

describe('useDebounce', () => {
  it('returns initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('hello', 300))
    expect(result.current).toBe('hello')
  })

  it('debounces value changes', async () => {
    vi.useFakeTimers()
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 300),
      { initialProps: { value: 'a' } }
    )

    // Value hasn't changed yet
    rerender({ value: 'ab' })
    expect(result.current).toBe('a')

    // Advance past debounce delay
    act(() => { vi.advanceTimersByTime(300) })
    expect(result.current).toBe('ab')

    vi.useRealTimers()
  })

  it('resets timer on rapid changes', async () => {
    vi.useFakeTimers()
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 300),
      { initialProps: { value: 'a' } }
    )

    // Rapid changes — only last one should stick
    rerender({ value: 'ab' })
    act(() => { vi.advanceTimersByTime(100) })
    rerender({ value: 'abc' })
    act(() => { vi.advanceTimersByTime(100) })
    rerender({ value: 'abcd' })

    // Still showing initial because timer keeps resetting
    expect(result.current).toBe('a')

    // Wait for full delay after last change
    act(() => { vi.advanceTimersByTime(300) })
    expect(result.current).toBe('abcd')

    vi.useRealTimers()
  })
})
