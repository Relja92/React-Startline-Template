import { useEffect } from 'react'
import { useSetAtom } from 'jotai'
import { commandPaletteOpenAtom } from '@startline/shared'

/**
 * Registers global keyboard shortcuts.
 * Currently handles:
 * - ⌘K / Ctrl+K → open command palette
 *
 * Place in App.tsx or a layout component.
 */
export function useGlobalShortcuts() {
  const setCommandPaletteOpen = useSetAtom(commandPaletteOpenAtom)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // ⌘K or Ctrl+K → Command Palette
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setCommandPaletteOpen((prev) => !prev)
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [setCommandPaletteOpen])
}
