import { useAtom } from 'jotai'
import { SearchInput, Button } from '@/components/ui'
import { memberFiltersAtom, addMemberModalOpenAtom } from '../store'

export function MembersFilters() {
  const [filters, setFilters] = useAtom(memberFiltersAtom)
  const [, setModalOpen] = useAtom(addMemberModalOpenAtom)

  return (
    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-end">
      <SearchInput
        placeholder="Search members..."
        value={filters.search}
        onChange={(e) => setFilters((f) => ({ ...f, search: e.currentTarget.value }))}
        onClear={() => setFilters((f) => ({ ...f, search: '' }))}
        className="w-full sm:w-64"
      />
      <Button size="sm" onClick={() => setModalOpen(true)} className="ml-auto flex-shrink-0">
        Add member
      </Button>
    </div>
  )
}
