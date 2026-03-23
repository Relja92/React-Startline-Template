import { useState, useMemo, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { Badge, SearchInput, CopyButton, Kbd } from '@/components/ui'
import { cn } from '@/lib/cn'
import { registry } from '@/playground'
import type { ComponentEntry, PropDef } from '@/playground'

// ─── Helpers ───

const categories = [...new Set(registry.map((c) => c.category))]

function getDefaultProps(entry: ComponentEntry): Record<string, unknown> {
  const defaults: Record<string, unknown> = {}
  for (const [key, def] of Object.entries(entry.props)) {
    defaults[key] = def.default
  }
  return defaults
}

function generateCode(entry: ComponentEntry, props: Record<string, unknown>): string {
  const allProps: { key: string; val: unknown; def: unknown; type: string }[] = []

  for (const [key, def] of Object.entries(entry.props)) {
    const val = props[key]
    allProps.push({ key, val, def: def.default, type: typeof val })
  }

  // Separate children from other props
  const children = props.children as string | undefined
  const propLines = allProps
    .filter((p) => p.key !== 'children')
    .map((p) => {
      const isDefault = p.val === p.def
      if (typeof p.val === 'boolean') {
        if (p.val && !isDefault) return `  ${p.key}`
        if (!p.val && !isDefault) return `  ${p.key}={false}`
        return null
      }
      if (isDefault) return null
      if (typeof p.val === 'number') return `  ${p.key}={${p.val}}`
      return `  ${p.key}="${p.val}"`
    })
    .filter(Boolean) as string[]

  // Single-line if 0–1 non-default props and short content
  if (propLines.length <= 1 && (!children || children.length < 30)) {
    const inline = propLines.length > 0 ? ' ' + propLines[0].trim() : ''
    if (children) return `<${entry.name}${inline}>${children}</${entry.name}>`
    return `<${entry.name}${inline} />`
  }

  // Multi-line for 2+ props
  const propsBlock = propLines.join('\n')
  if (children) {
    return `<${entry.name}\n${propsBlock}\n>\n  ${children}\n</${entry.name}>`
  }
  return `<${entry.name}\n${propsBlock}\n/>`
}

// ─── Controls Panel ───

function PropControls({
  entry,
  values,
  onChange,
}: {
  entry: ComponentEntry
  values: Record<string, unknown>
  onChange: (key: string, value: unknown) => void
}) {
  const propEntries = Object.entries(entry.props)
  if (propEntries.length === 0) {
    return <p className="text-(length:--font-size-small) text-muted italic py-4">No configurable props</p>
  }

  return (
    <div className="space-y-4">
      {propEntries.map(([key, def]) => (
        <ControlField key={key} name={key} def={def} value={values[key]} onChange={(v) => onChange(key, v)} />
      ))}
    </div>
  )
}

function ControlField({ name, def, value, onChange }: { name: string; def: PropDef; value: unknown; onChange: (v: unknown) => void }) {
  const label = def.label || name

  if (def.type === 'text' || def.type === 'children') {
    return (
      <div>
        <label className="block text-(length:--font-size-micro) font-semibold text-muted uppercase tracking-(--tracking-label) mb-1">{label}</label>
        <input
          value={value as string}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-(--color-bg) border border-border rounded-(--radius-default) px-3 py-1.5 text-(length:--font-size-body-xs) text-primary outline-none focus:border-brand focus:ring-1 focus:ring-brand-ring"
        />
      </div>
    )
  }

  if (def.type === 'number') {
    return (
      <div>
        <label className="block text-(length:--font-size-micro) font-semibold text-muted uppercase tracking-(--tracking-label) mb-1">{label}</label>
        <input
          type="number"
          value={value as number}
          min={def.min}
          max={def.max}
          step={def.step ?? 1}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full bg-(--color-bg) border border-border rounded-(--radius-default) px-3 py-1.5 text-(length:--font-size-body-xs) text-primary outline-none focus:border-brand focus:ring-1 focus:ring-brand-ring"
        />
      </div>
    )
  }

  if (def.type === 'boolean') {
    return (
      <label className="flex items-center gap-2.5 cursor-pointer">
        <button
          type="button"
          onClick={() => onChange(!value)}
          className={cn(
            'w-[18px] h-[18px] rounded flex items-center justify-center border transition-colors flex-shrink-0',
            value ? 'bg-brand border-brand' : 'bg-(--color-bg) border-border-strong hover:border-brand'
          )}
        >
          {!!value && (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2.5 6l2.5 2.5L9.5 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
        <span className="text-(length:--font-size-body-xs) text-secondary">{label}</span>
      </label>
    )
  }

  if (def.type === 'select') {
    return (
      <div>
        <label className="block text-(length:--font-size-micro) font-semibold text-muted uppercase tracking-(--tracking-label) mb-1">{label}</label>
        <div className="flex flex-wrap gap-1">
          {def.options.map((opt) => (
            <button
              key={opt}
              onClick={() => onChange(opt)}
              className={cn(
                'px-2.5 py-1 rounded-(--radius-default) text-(length:--font-size-tag) font-medium transition-colors',
                value === opt
                  ? 'bg-brand text-white'
                  : 'bg-(--color-bg-subtle) text-secondary hover:bg-(--color-bg-hover)'
              )}
            >
              {opt || '(none)'}
            </button>
          ))}
        </div>
      </div>
    )
  }

  return null
}

// ─── Preview Renderer ───
// Isolated component that renders the preview. Keyed by entry.name in the
// parent so React fully unmounts/remounts when switching components.
// This prevents "rendered more hooks than previous render" errors from
// customRender functions that use useState.

function PreviewRenderer({ entry, props: renderProps }: { entry: ComponentEntry; props: Record<string, unknown> }) {
  if (entry.customRender) {
    return <>{entry.customRender(renderProps)}</>
  }
  if (entry.wrapper === 'stateful') {
    return <StatefulWrapper entry={entry} props={renderProps} />
  }
  return <entry.component {...renderProps} />
}

// ─── Stateful Wrapper ───
// For components that need checked/value state (Toggle, Checkbox, etc.)

function StatefulWrapper({ entry, props: initialProps }: { entry: ComponentEntry; props: Record<string, unknown> }) {
  const [checked, setChecked] = useState(true)
  const [numValue, setNumValue] = useState(3)
  const [searchValue, setSearchValue] = useState('')
  const [sliderValue, setSliderValue] = useState(50)
  const [page, setPage] = useState(3)
  const [rating, setRating] = useState(4)

  const Comp = entry.component

  // Route to the right stateful pattern based on component
  if (entry.name === 'Toggle' || entry.name === 'Checkbox' || entry.name === 'Switch') {
    return <Comp {...initialProps} checked={checked} onChange={setChecked} />
  }
  if (entry.name === 'NumberInput') {
    return <Comp {...initialProps} value={numValue} onChange={setNumValue} />
  }
  if (entry.name === 'SearchInput') {
    return <Comp {...initialProps} value={searchValue} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchValue(e.target.value)} onClear={() => setSearchValue('')} />
  }
  if (entry.name === 'Slider') {
    return <Comp {...initialProps} value={sliderValue} onChange={setSliderValue} />
  }
  if (entry.name === 'Pagination') {
    return <Comp {...initialProps} currentPage={page} onPageChange={setPage} />
  }
  if (entry.name === 'Rating') {
    return <Comp {...initialProps} value={rating} onChange={setRating} />
  }

  return <Comp {...initialProps} />
}

// ─── Main Page ───

export default function PlaygroundPage() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [activeComponent, setActiveComponent] = useState<string>(registry[0].name)
  const [propValues, setPropValues] = useState<Record<string, Record<string, unknown>>>(() => {
    const all: Record<string, Record<string, unknown>> = {}
    registry.forEach((entry) => { all[entry.name] = getDefaultProps(entry) })
    return all
  })

  const filteredRegistry = useMemo(() => {
    let items = registry
    if (search) {
      const q = search.toLowerCase()
      items = items.filter((c) => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q))
    }
    if (activeCategory) {
      items = items.filter((c) => c.category === activeCategory)
    }
    return items
  }, [search, activeCategory])

  const groupedRegistry = useMemo(() => {
    const groups = new Map<string, ComponentEntry[]>()
    filteredRegistry.forEach((entry) => {
      if (!groups.has(entry.category)) groups.set(entry.category, [])
      groups.get(entry.category)!.push(entry)
    })
    return groups
  }, [filteredRegistry])

  const entry = registry.find((c) => c.name === activeComponent) ?? registry[0]
  const currentProps = propValues[entry.name] ?? getDefaultProps(entry)

  const handlePropChange = useCallback((key: string, value: unknown) => {
    setPropValues((prev) => ({
      ...prev,
      [entry.name]: { ...prev[entry.name], [key]: value },
    }))
  }, [entry.name])

  const resetProps = () => {
    setPropValues((prev) => ({
      ...prev,
      [entry.name]: getDefaultProps(entry),
    }))
  }

  const code = generateCode(entry, currentProps)

  // Build render props (filter out empty strings for optional props)
  const renderProps: Record<string, unknown> = {}
  for (const [key, val] of Object.entries(currentProps)) {
    if (val === '' && entry.props[key]?.type === 'text' && key !== 'children') continue
    renderProps[key] = val
  }

  return (
    <div className="flex h-screen bg-(--color-bg)">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-[260px] border-r border-border bg-(--color-bg-alt) flex-shrink-0">
        {/* Header */}
        <div className="px-4 py-4 border-b border-border">
          <div className="flex items-center justify-between mb-3">
            <Link to="/" className="text-(length:--font-size-card-title-sm) font-bold text-primary tracking-tight">Startline</Link>
            <Badge color="brand" size="sm">Playground</Badge>
          </div>
          <SearchInput
            placeholder="Search components..."
            value={search}
            onChange={(e) => setSearch(e.currentTarget.value)}
            onClear={() => setSearch('')}
          />
        </div>

        {/* Category filter */}
        <div className="px-3 py-2 border-b border-border flex flex-wrap gap-1">
          <button
            onClick={() => setActiveCategory(null)}
            className={cn(
              'px-2 py-0.5 rounded text-(length:--font-size-micro) font-medium transition-colors',
              !activeCategory ? 'bg-brand text-white' : 'text-muted hover:text-primary'
            )}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
              className={cn(
                'px-2 py-0.5 rounded text-(length:--font-size-micro) font-medium transition-colors',
                activeCategory === cat ? 'bg-brand text-white' : 'text-muted hover:text-primary'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Component list */}
        <nav className="flex-1 overflow-y-auto p-2">
          {Array.from(groupedRegistry.entries()).map(([group, items]) => (
            <div key={group} className="mb-3">
              <div className="text-(length:--font-size-micro) font-semibold text-muted uppercase tracking-(--tracking-label) px-2 py-1">{group}</div>
              {items.map((item) => (
                <button
                  key={item.name}
                  onClick={() => setActiveComponent(item.name)}
                  className={cn(
                    'w-full text-left px-2.5 py-1.5 rounded-lg text-(length:--font-size-body-xs) font-medium transition-colors',
                    activeComponent === item.name
                      ? 'bg-brand-soft text-brand'
                      : 'text-secondary hover:bg-(--color-bg-hover) hover:text-primary'
                  )}
                >
                  {item.name}
                </button>
              ))}
            </div>
          ))}
          {filteredRegistry.length === 0 && (
            <p className="text-(length:--font-size-small) text-muted px-2 py-4">No components match "{search}"</p>
          )}
        </nav>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-border">
          <p className="text-(length:--font-size-micro) text-muted">
            {registry.length} components · <Kbd>⌘K</Kbd> to navigate
          </p>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Toolbar */}
        <header className="flex items-center justify-between px-6 py-3 border-b border-border bg-(--color-bg) flex-shrink-0">
          <div>
            <h1 className="text-(length:--font-size-card-title-lg) font-bold text-primary">{entry.name}</h1>
            <p className="text-(length:--font-size-small) text-muted">{entry.description}</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge color="neutral" size="sm">{entry.category}</Badge>
            <button onClick={resetProps} className="text-(length:--font-size-small) text-secondary hover:text-primary transition-colors">Reset</button>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          {/* Preview area */}
          <div className="flex-1 flex flex-col overflow-y-auto">
            {/* Live preview — key forces remount on component switch to reset hook order */}
            <div className="flex-1 flex items-center justify-center p-8 bg-(--color-bg-alt) min-h-[300px]">
              <div className="max-w-lg w-full">
                <PreviewRenderer key={entry.name} entry={entry} props={renderProps} />
              </div>
            </div>

            {/* Code output */}
            <div className="border-t border-border bg-(--color-bg) px-5 py-4">
              <div className="flex items-start gap-4 border border-border rounded-(--radius-inner) p-4">
                <pre className="flex-1 min-w-0 overflow-x-auto text-[14px] leading-[1.8] font-mono text-primary">
                  <code>{code}</code>
                </pre>
                <CopyButton text={code} label="Copy" className="flex-shrink-0 mt-0.5" />
              </div>
            </div>
          </div>

          {/* Controls panel */}
          <div className="w-[280px] border-l border-border bg-(--color-bg) overflow-y-auto flex-shrink-0 hidden md:block">
            <div className="px-4 py-3 border-b border-border">
              <span className="text-(length:--font-size-micro) font-semibold text-muted uppercase tracking-(--tracking-label)">Props</span>
            </div>
            <div className="p-4">
              <PropControls entry={entry} values={currentProps} onChange={handlePropChange} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
