import { useState } from 'react'
import { Card, Badge, Button, Modal, Input, Select, useToast } from '@/components/ui'

/* ─── Types ─── */

interface CalendarEvent {
  id: string
  title: string
  date: string // YYYY-MM-DD
  time: string
  color: 'brand' | 'purple' | 'success' | 'warning' | 'error'
  description?: string
}

/* ─── Color helpers ─── */

const dotColor: Record<CalendarEvent['color'], string> = {
  brand: 'bg-brand',
  purple: 'bg-purple',
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-red-500',
}

const badgeColor: Record<CalendarEvent['color'], 'brand' | 'purple' | 'success' | 'warning' | 'neutral'> = {
  brand: 'brand',
  purple: 'purple',
  success: 'success',
  warning: 'warning',
  error: 'neutral',
}

/* ─── Helpers ─── */

function pad(n: number) {
  return String(n).padStart(2, '0')
}

function formatDate(y: number, m: number, d: number) {
  return `${y}-${pad(m + 1)}-${pad(d)}`
}

function todayStr() {
  const t = new Date()
  return formatDate(t.getFullYear(), t.getMonth(), t.getDate())
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function buildCalendarGrid(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const daysInPrev = new Date(year, month, 0).getDate()

  const cells: { day: number; month: number; year: number; current: boolean }[] = []

  // Previous month padding
  for (let i = firstDay - 1; i >= 0; i--) {
    const d = daysInPrev - i
    const pm = month === 0 ? 11 : month - 1
    const py = month === 0 ? year - 1 : year
    cells.push({ day: d, month: pm, year: py, current: false })
  }

  // Current month
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, month, year, current: true })
  }

  // Next month padding
  const remaining = 42 - cells.length
  for (let d = 1; d <= remaining; d++) {
    const nm = month === 11 ? 0 : month + 1
    const ny = month === 11 ? year + 1 : year
    cells.push({ day: d, month: nm, year: ny, current: false })
  }

  return cells
}

/* ─── Seed data ─── */

function seedEvents(): CalendarEvent[] {
  const now = new Date()
  const y = now.getFullYear()
  const m = now.getMonth()

  return [
    { id: '1', title: 'Team standup', date: formatDate(y, m, 3), time: '09:00', color: 'brand', description: 'Daily sync with the engineering team.' },
    { id: '2', title: 'Sprint planning', date: formatDate(y, m, 5), time: '10:00', color: 'purple', description: 'Plan the next two-week sprint.' },
    { id: '3', title: 'Design review', date: formatDate(y, m, 8), time: '14:00', color: 'success', description: 'Review new dashboard mockups.' },
    { id: '4', title: 'Client call', date: formatDate(y, m, 12), time: '11:30', color: 'warning', description: 'Quarterly check-in with Acme Corp.' },
    { id: '5', title: 'Deploy v2.0', date: formatDate(y, m, 15), time: '16:00', color: 'error', description: 'Production release of v2.0.' },
    { id: '6', title: '1:1 with Sarah', date: formatDate(y, m, 18), time: '13:00', color: 'brand', description: 'Career growth discussion.' },
    { id: '7', title: 'All hands meeting', date: formatDate(y, m, 22), time: '10:00', color: 'purple', description: 'Company-wide monthly update.' },
    { id: '8', title: 'Product demo', date: formatDate(y, m, 25), time: '15:00', color: 'success', description: 'Demo new features to stakeholders.' },
    { id: '9', title: 'Team standup', date: formatDate(y, m, 10), time: '09:00', color: 'brand' },
    { id: '10', title: 'Design review', date: formatDate(y, m, 22), time: '14:30', color: 'warning', description: 'Follow-up on component library.' },
  ]
}

/* ─── Component ─── */

export default function AdminCalendar() {
  const now = new Date()
  const [currentMonth, setCurrentMonth] = useState(now.getMonth())
  const [currentYear, setCurrentYear] = useState(now.getFullYear())
  const [events, setEvents] = useState<CalendarEvent[]>(seedEvents)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [addEventOpen, setAddEventOpen] = useState(false)
  const { toast } = useToast()

  // New event form state
  const [newTitle, setNewTitle] = useState('')
  const [newDate, setNewDate] = useState('')
  const [newTime, setNewTime] = useState('')
  const [newColor, setNewColor] = useState<CalendarEvent['color']>('brand')
  const [newDescription, setNewDescription] = useState('')

  const grid = buildCalendarGrid(currentYear, currentMonth)
  const today = todayStr()

  const eventsForDate = (date: string) => events.filter((e) => e.date === date)

  /* Navigation */
  function prevMonth() {
    if (currentMonth === 0) {
      setCurrentMonth(11)
      setCurrentYear((y) => y - 1)
    } else {
      setCurrentMonth((m) => m - 1)
    }
  }

  function nextMonth() {
    if (currentMonth === 11) {
      setCurrentMonth(0)
      setCurrentYear((y) => y + 1)
    } else {
      setCurrentMonth((m) => m + 1)
    }
  }

  function goToday() {
    const t = new Date()
    setCurrentMonth(t.getMonth())
    setCurrentYear(t.getFullYear())
  }

  /* Add event */
  function resetForm() {
    setNewTitle('')
    setNewDate('')
    setNewTime('')
    setNewColor('brand')
    setNewDescription('')
  }

  function handleAddEvent() {
    if (!newTitle.trim() || !newDate || !newTime) {
      toast('Please fill in title, date, and time.', 'warning')
      return
    }
    const event: CalendarEvent = {
      id: String(Date.now()),
      title: newTitle.trim(),
      date: newDate,
      time: newTime,
      color: newColor,
      description: newDescription.trim() || undefined,
    }
    setEvents((prev) => [...prev, event])
    setAddEventOpen(false)
    resetForm()
    toast('Event added successfully.', 'success')
  }

  /* Day detail */
  const selectedEvents = selectedDate ? eventsForDate(selectedDate) : []

  function formatSelectedDate() {
    if (!selectedDate) return ''
    const [y, m, d] = selectedDate.split('-').map(Number)
    const dt = new Date(y, m - 1, d)
    return dt.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
  }

  return (
    <div className="space-y-6">
      {/* ─── Header ─── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-(length:--font-size-feature-title) font-bold text-primary">Calendar</h1>
          <p className="text-(length:--font-size-small) text-secondary mt-0.5">Schedule and events</p>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="secondary" onClick={goToday}>Today</Button>
          <Button size="sm" variant="primary" onClick={() => { resetForm(); setAddEventOpen(true) }}>New Event</Button>
        </div>
      </div>

      {/* ─── Month navigation ─── */}
      <Card padding="none">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <button
            onClick={prevMonth}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-secondary hover:text-primary hover:bg-bg-subtle transition-colors"
            aria-label="Previous month"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <h2 className="text-(length:--font-size-body-xs) font-bold text-primary">
            {MONTH_NAMES[currentMonth]} {currentYear}
          </h2>
          <button
            onClick={nextMonth}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-secondary hover:text-primary hover:bg-bg-subtle transition-colors"
            aria-label="Next month"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* ─── Day-of-week headers ─── */}
        <div className="grid grid-cols-7 border-b border-border">
          {DAY_LABELS.map((d) => (
            <div key={d} className="py-2.5 text-center text-(length:--font-size-caption) font-semibold text-secondary">
              {d}
            </div>
          ))}
        </div>

        {/* ─── Calendar grid ─── */}
        <div className="grid grid-cols-7">
          {grid.map((cell, i) => {
            const dateStr = formatDate(cell.year, cell.month, cell.day)
            const isToday = dateStr === today
            const dayEvents = eventsForDate(dateStr)
            const isSelected = dateStr === selectedDate

            return (
              <button
                key={i}
                onClick={() => setSelectedDate(dateStr)}
                className={[
                  'relative flex flex-col items-center gap-1 py-2 sm:py-3 border-b border-r border-border transition-colors text-left',
                  'min-h-[60px] sm:min-h-[80px]',
                  'hover:bg-bg-subtle',
                  isSelected && 'bg-bg-subtle',
                  // Remove right border on last column
                  (i + 1) % 7 === 0 && 'border-r-0',
                  // Remove bottom border on last row
                  i >= 35 && 'border-b-0',
                ].filter(Boolean).join(' ')}
              >
                <span
                  className={[
                    'w-7 h-7 flex items-center justify-center rounded-full text-(length:--font-size-caption) font-medium',
                    isToday
                      ? 'bg-brand text-white font-bold'
                      : cell.current
                        ? 'text-primary'
                        : 'text-muted',
                  ].filter(Boolean).join(' ')}
                >
                  {cell.day}
                </span>

                {/* Event dots */}
                {dayEvents.length > 0 && (
                  <div className="flex flex-wrap items-center justify-center gap-1 px-1 w-full">
                    {dayEvents.slice(0, 3).map((ev) => (
                      <span
                        key={ev.id}
                        className={`hidden sm:block w-1.5 h-1.5 rounded-full ${dotColor[ev.color]}`}
                        title={ev.title}
                      />
                    ))}
                    {/* On mobile, just show a single indicator */}
                    <span
                      className={`sm:hidden w-1.5 h-1.5 rounded-full ${dotColor[dayEvents[0].color]}`}
                    />
                    {dayEvents.length > 3 && (
                      <span className="hidden sm:block text-(length:--font-size-nano) text-muted">+{dayEvents.length - 3}</span>
                    )}
                  </div>
                )}

                {/* Small pill labels on larger screens */}
                {dayEvents.length > 0 && cell.current && (
                  <div className="hidden md:flex flex-col gap-0.5 w-full px-1">
                    {dayEvents.slice(0, 2).map((ev) => (
                      <span
                        key={ev.id}
                        className={`truncate text-[10px] leading-tight px-1 py-px rounded ${dotColor[ev.color]}/15 font-medium`}
                        style={{ color: `var(--color-${ev.color === 'error' ? 'red-500' : ev.color})` }}
                      >
                        {ev.title}
                      </span>
                    ))}
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </Card>

      {/* ─── Day detail modal ─── */}
      <Modal
        open={selectedDate !== null}
        onClose={() => setSelectedDate(null)}
        title={formatSelectedDate()}
        description={selectedEvents.length > 0 ? `${selectedEvents.length} event${selectedEvents.length > 1 ? 's' : ''}` : 'No events scheduled'}
        size="sm"
      >
        {selectedEvents.length > 0 ? (
          <div className="space-y-3">
            {selectedEvents.map((ev) => (
              <div key={ev.id} className="flex items-start gap-3 p-3 rounded-lg border border-border bg-(--color-bg-input)">
                <span className={`mt-1.5 w-2.5 h-2.5 rounded-full flex-shrink-0 ${dotColor[ev.color]}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-(length:--font-size-body-xs) font-semibold text-primary truncate">{ev.title}</span>
                    <Badge color={badgeColor[ev.color]} size="sm">{ev.time}</Badge>
                  </div>
                  {ev.description && (
                    <p className="text-(length:--font-size-small) text-secondary mt-1">{ev.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-(length:--font-size-body-xs) text-muted text-center py-4">
            Click "New Event" to add something here.
          </p>
        )}
      </Modal>

      {/* ─── Add event modal ─── */}
      <Modal
        open={addEventOpen}
        onClose={() => { setAddEventOpen(false); resetForm() }}
        title="New Event"
        description="Add a new event to the calendar."
        size="sm"
        footer={
          <>
            <Button size="sm" variant="ghost" onClick={() => { setAddEventOpen(false); resetForm() }}>Cancel</Button>
            <Button size="sm" variant="primary" onClick={handleAddEvent}>Add Event</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Title"
            placeholder="e.g. Team standup"
            value={newTitle}
            onChange={(e) => setNewTitle((e.target as HTMLInputElement).value)}
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Date"
              type="date"
              value={newDate}
              onChange={(e) => setNewDate((e.target as HTMLInputElement).value)}
            />
            <Input
              label="Time"
              type="time"
              value={newTime}
              onChange={(e) => setNewTime((e.target as HTMLInputElement).value)}
            />
          </div>

          <Select
            label="Color"
            value={newColor}
            onChange={(e) => setNewColor(e.target.value as CalendarEvent['color'])}
            options={[
              { value: 'brand', label: 'Brand' },
              { value: 'purple', label: 'Purple' },
              { value: 'success', label: 'Green' },
              { value: 'warning', label: 'Yellow' },
              { value: 'error', label: 'Red' },
            ]}
          />

          <Input
            label="Description"
            placeholder="Optional details..."
            value={newDescription}
            onChange={(e) => setNewDescription((e.target as HTMLInputElement).value)}
          />
        </div>
      </Modal>
    </div>
  )
}
