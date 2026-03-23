// ─── Analytics Hooks ───
// Thin wrappers around jotai-tanstack-query atoms.

import { useAtom, useAtomValue } from 'jotai'
import { overviewQueryAtom, productsQueryAtom, dateRangePresetAtom } from '../store'

export function useAnalyticsOverview() {
  const [{ data, isPending, isError }] = useAtom(overviewQueryAtom)
  return { data, isLoading: isPending, isError }
}

export function useProducts() {
  const [{ data, isPending }] = useAtom(productsQueryAtom)
  return { data, isLoading: isPending }
}

export function useDateRangePreset() {
  return useAtom(dateRangePresetAtom)
}

export function useDateRangePresetValue() {
  return useAtomValue(dateRangePresetAtom)
}
