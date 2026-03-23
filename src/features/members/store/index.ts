// ─── Members Store (Jotai + jotai-tanstack-query) ───
//
// KEY PATTERN: atomWithQuery reads other atoms via `get()`.
// When filter atoms change → query key changes → automatic refetch.
// No manual bridging needed.

import { atom } from 'jotai'
import { atomWithQuery, atomWithMutation } from 'jotai-tanstack-query'
import { queryKeys } from '@startline/shared'
import { fetchMembers, createMember, deleteMember } from '../api'
import type { MemberFilters, CreateMemberPayload } from '../types'

// ─── UI State (pure Jotai) ───

export const memberFiltersAtom = atom<MemberFilters>({
  search: '',
  limit: 10,
  skip: 0,
})

export const debouncedSearchAtom = atom('')
export const addMemberModalOpenAtom = atom<boolean>(false)
export const selectedMemberIdsAtom = atom<Set<number>>(new Set<number>())

// ─── Server State (jotai-tanstack-query) ───

/** Members list — reactive to filter atoms */
export const membersQueryAtom = atomWithQuery((get) => {
  const filters = get(memberFiltersAtom)
  const debouncedSearch = get(debouncedSearchAtom)
  const effectiveFilters = { ...filters, search: debouncedSearch }

  return {
    queryKey: queryKeys.members.list(effectiveFilters),
    queryFn: () => fetchMembers(effectiveFilters),
  }
})

export const createMemberAtom = atomWithMutation(() => ({
  mutationFn: (payload: CreateMemberPayload) => createMember(payload),
}))

export const deleteMemberAtom = atomWithMutation(() => ({
  mutationFn: (id: number) => deleteMember(id),
}))
