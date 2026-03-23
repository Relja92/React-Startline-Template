// ─── Members Hooks ───
// With jotai-tanstack-query, atomWithMutation returns an Atom (read-only)
// whose value includes { mutate, mutateAsync, isPending, ... }.

import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { useEffect } from 'react'
import { useDebounce } from '@startline/shared'
import {
  memberFiltersAtom,
  debouncedSearchAtom,
  membersQueryAtom,
  createMemberAtom,
  deleteMemberAtom,
} from '../store'

/** Fetch members list, reactive to filters */
export function useMembers() {
  const [filters] = useAtom(memberFiltersAtom)
  const setDebouncedSearch = useSetAtom(debouncedSearchAtom)
  const debounced = useDebounce(filters.search, 300)

  useEffect(() => {
    setDebouncedSearch(debounced)
  }, [debounced, setDebouncedSearch])

  const [{ data, isPending, isError, error }] = useAtom(membersQueryAtom)
  return { data, isLoading: isPending, isError, error }
}

/**
 * Mutation actions.
 * atomWithMutation returns a read-only atom whose value includes
 * { mutate, mutateAsync, isPending, isError, ... }
 */
export function useMemberActions() {
  const create = useAtomValue(createMemberAtom)
  const remove = useAtomValue(deleteMemberAtom)
  return { create, remove }
}

/** Read/write filters */
export function useMemberFilters() {
  return useAtom(memberFiltersAtom)
}
