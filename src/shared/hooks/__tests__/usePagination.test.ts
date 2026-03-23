import { renderHook, act } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { usePagination } from '../usePagination'

const testData = Array.from({ length: 25 }, (_, i) => ({ id: i + 1, name: `Item ${i + 1}` }))

describe('usePagination', () => {
  it('returns first page by default', () => {
    const { result } = renderHook(() => usePagination(testData, { perPage: 10 }))
    expect(result.current.page).toBe(1)
    expect(result.current.pageData).toHaveLength(10)
    expect(result.current.pageData[0].id).toBe(1)
  })

  it('calculates total pages correctly', () => {
    const { result } = renderHook(() => usePagination(testData, { perPage: 10 }))
    expect(result.current.totalPages).toBe(3) // 25 items / 10 per page
  })

  it('navigates to next page', () => {
    const { result } = renderHook(() => usePagination(testData, { perPage: 10 }))

    act(() => { result.current.nextPage() })
    expect(result.current.page).toBe(2)
    expect(result.current.pageData[0].id).toBe(11)
  })

  it('navigates to previous page', () => {
    const { result } = renderHook(() => usePagination(testData, { perPage: 10, initialPage: 2 }))

    act(() => { result.current.prevPage() })
    expect(result.current.page).toBe(1)
  })

  it('does not go below page 1', () => {
    const { result } = renderHook(() => usePagination(testData, { perPage: 10 }))

    act(() => { result.current.prevPage() })
    expect(result.current.page).toBe(1)
  })

  it('does not go above total pages', () => {
    const { result } = renderHook(() => usePagination(testData, { perPage: 10, initialPage: 3 }))

    act(() => { result.current.nextPage() })
    expect(result.current.page).toBe(3)
  })

  it('jumps to specific page', () => {
    const { result } = renderHook(() => usePagination(testData, { perPage: 10 }))

    act(() => { result.current.setPage(3) })
    expect(result.current.page).toBe(3)
    expect(result.current.pageData).toHaveLength(5) // last page has 5 items
  })

  it('reports hasNext and hasPrev correctly', () => {
    const { result } = renderHook(() => usePagination(testData, { perPage: 10 }))

    expect(result.current.hasPrev).toBe(false)
    expect(result.current.hasNext).toBe(true)

    act(() => { result.current.setPage(2) })
    expect(result.current.hasPrev).toBe(true)
    expect(result.current.hasNext).toBe(true)

    act(() => { result.current.setPage(3) })
    expect(result.current.hasPrev).toBe(true)
    expect(result.current.hasNext).toBe(false)
  })

  it('handles empty data', () => {
    const { result } = renderHook(() => usePagination([], { perPage: 10 }))
    expect(result.current.totalPages).toBe(1)
    expect(result.current.pageData).toHaveLength(0)
  })
})
