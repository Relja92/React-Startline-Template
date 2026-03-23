import { useState, useEffect } from 'react'

/**
 * Debounce a value by a given delay.
 * Useful for search inputs — avoids firing a query on every keystroke.
 *
 * @example
 * const [search, setSearch] = useState('')
 * const debouncedSearch = useDebounce(search, 300)
 *
 * // debouncedSearch updates 300ms after the user stops typing
 * useQuery({ queryKey: ['members', debouncedSearch], ... })
 */
export function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}
