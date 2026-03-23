// ─── Analytics Store (Jotai + jotai-tanstack-query) ───
// Date range filter is pure Jotai. Data fetching is atomWithQuery.

import { atom } from 'jotai'
import { atomWithQuery } from 'jotai-tanstack-query'
import { queryKeys } from '@startline/shared'
import { fetchOverview, fetchProducts } from '../api'
import type { DateRangePreset } from '../types'

// ─── UI State ───

export const dateRangePresetAtom = atom<DateRangePreset>('30d')

// ─── Server State ───

/** Overview stats — reactive to date range preset */
export const overviewQueryAtom = atomWithQuery((get) => {
  const preset = get(dateRangePresetAtom)
  return {
    queryKey: queryKeys.analytics.overview(preset),
    queryFn: fetchOverview,
  }
})

/** Products list for charts/tables */
export const productsQueryAtom = atomWithQuery(() => ({
  queryKey: queryKeys.analytics.products(),
  queryFn: () => fetchProducts(30),
}))
