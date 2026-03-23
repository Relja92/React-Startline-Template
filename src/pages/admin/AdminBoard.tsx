import { useState, type DragEvent } from 'react'
import {
  Card, Badge, Avatar, Button, Input, DropdownMenu, Modal,
} from '@/components/ui'
import { useToast } from '@/components/ui'

/* ─── Types ─── */

interface Task {
  id: string
  title: string
  priority: 'low' | 'medium' | 'high' | 'urgent'
  labels: string[]
  assignee: string
  dueDate: string
  column: 'todo' | 'in-progress' | 'in-review' | 'done'
}

type Column = Task['column']

/* ─── Constants ─── */

const columns: { key: Column; label: string }[] = [
  { key: 'todo', label: 'To Do' },
  { key: 'in-progress', label: 'In Progress' },
  { key: 'in-review', label: 'In Review' },
  { key: 'done', label: 'Done' },
]

const priorityConfig: Record<Task['priority'], { label: string; color: 'neutral' | 'brand' | 'warning' | 'success'; className?: string }> = {
  low: { label: 'Low', color: 'neutral' },
  medium: { label: 'Medium', color: 'brand' },
  high: { label: 'High', color: 'warning' },
  urgent: { label: 'Urgent', color: 'neutral', className: 'bg-red-500/10 text-red-500' },
}

const avatarColors: ('brand' | 'purple' | 'success' | 'warning' | 'neutral')[] = [
  'brand', 'purple', 'success', 'warning', 'neutral',
]

function getAvatarColor(name: string) {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash)
  return avatarColors[Math.abs(hash) % avatarColors.length]
}

/* ─── Seed Data ─── */

const initialTasks: Task[] = [
  { id: '1', title: 'Design onboarding flow', priority: 'high', labels: ['Design', 'UX'], assignee: 'Sarah Chen', dueDate: '2026-03-28', column: 'todo' },
  { id: '2', title: 'Fix auth redirect bug', priority: 'urgent', labels: ['Bug', 'Auth'], assignee: 'Alex Kim', dueDate: '2026-03-24', column: 'todo' },
  { id: '3', title: 'Write API documentation', priority: 'medium', labels: ['Docs'], assignee: 'Jordan Lee', dueDate: '2026-04-02', column: 'todo' },
  { id: '4', title: 'Implement dark mode toggle', priority: 'medium', labels: ['Feature', 'UI'], assignee: 'Sarah Chen', dueDate: '2026-04-05', column: 'in-progress' },
  { id: '5', title: 'Set up CI/CD pipeline', priority: 'high', labels: ['DevOps'], assignee: 'Morgan Patel', dueDate: '2026-03-30', column: 'in-progress' },
  { id: '6', title: 'Migrate database schema', priority: 'urgent', labels: ['Backend', 'DB'], assignee: 'Alex Kim', dueDate: '2026-03-25', column: 'in-progress' },
  { id: '7', title: 'Add unit tests for auth module', priority: 'medium', labels: ['Testing'], assignee: 'Jordan Lee', dueDate: '2026-04-08', column: 'in-review' },
  { id: '8', title: 'Create email templates', priority: 'low', labels: ['Design', 'Email'], assignee: 'Riley Cho', dueDate: '2026-04-10', column: 'in-review' },
  { id: '9', title: 'Optimize image loading', priority: 'high', labels: ['Performance'], assignee: 'Morgan Patel', dueDate: '2026-03-27', column: 'in-review' },
  { id: '10', title: 'Update privacy policy page', priority: 'low', labels: ['Legal', 'Content'], assignee: 'Riley Cho', dueDate: '2026-03-20', column: 'done' },
  { id: '11', title: 'Integrate Stripe payments', priority: 'high', labels: ['Feature', 'Payments'], assignee: 'Alex Kim', dueDate: '2026-03-18', column: 'done' },
  { id: '12', title: 'Fix responsive nav layout', priority: 'medium', labels: ['Bug', 'UI'], assignee: 'Sarah Chen', dueDate: '2026-03-15', column: 'done' },
]

/* ─── Component ─── */

export default function AdminBoard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalColumn, setModalColumn] = useState<Column>('todo')
  const [newTitle, setNewTitle] = useState('')
  const [newPriority, setNewPriority] = useState<Task['priority']>('medium')
  const [dragOverColumn, setDragOverColumn] = useState<Column | null>(null)
  const { toast } = useToast()

  /* ── Handlers ── */

  const openAddModal = (column: Column) => {
    setModalColumn(column)
    setNewTitle('')
    setNewPriority('medium')
    setModalOpen(true)
  }

  const addTask = () => {
    if (!newTitle.trim()) return
    const task: Task = {
      id: Date.now().toString(),
      title: newTitle.trim(),
      priority: newPriority,
      labels: [],
      assignee: 'You',
      dueDate: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
      column: modalColumn,
    }
    setTasks((prev) => [...prev, task])
    setModalOpen(false)
    toast(`Task added to ${columns.find((c) => c.key === modalColumn)?.label}`, 'success')
  }

  const moveTask = (taskId: string, to: Column) => {
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, column: to } : t)))
    const target = columns.find((c) => c.key === to)
    toast(`Moved to ${target?.label}`, 'info')
  }

  /* ── Drag & Drop ── */

  const handleDragStart = (e: DragEvent, taskId: string) => {
    e.dataTransfer.setData('text/plain', taskId)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e: DragEvent, column: Column) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (dragOverColumn !== column) setDragOverColumn(column)
  }

  const handleDragLeave = (e: DragEvent) => {
    // Only clear if leaving the column container (not entering a child)
    const related = e.relatedTarget as HTMLElement | null
    if (!related || !e.currentTarget.contains(related)) {
      setDragOverColumn(null)
    }
  }

  const handleDrop = (e: DragEvent, column: Column) => {
    e.preventDefault()
    setDragOverColumn(null)
    const taskId = e.dataTransfer.getData('text/plain')
    if (!taskId) return
    const task = tasks.find((t) => t.id === taskId)
    if (task && task.column !== column) {
      moveTask(taskId, column)
    }
  }

  const tasksByColumn = (col: Column) => tasks.filter((t) => t.column === col)

  /* ── Render ── */

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-(length:--font-size-feature-title) font-bold text-primary">Board</h1>
          <p className="text-(length:--font-size-small) text-secondary mt-0.5">Drag and drop tasks between columns</p>
        </div>
        <Button size="sm" onClick={() => openAddModal('todo')}>New Task</Button>
      </div>

      {/* Kanban Columns */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        {columns.map((col) => {
          const colTasks = tasksByColumn(col.key)
          const isDragOver = dragOverColumn === col.key
          return (
            <div
              key={col.key}
              className={`w-72 flex-shrink-0 rounded-(--radius-card) p-2 transition-colors duration-(--duration-default) ${
                isDragOver ? 'bg-brand-soft/50 ring-2 ring-brand/30' : 'bg-(--color-bg-alt)/50'
              }`}
              onDragOver={(e) => handleDragOver(e, col.key)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, col.key)}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-(length:--font-size-body-xs) font-semibold text-primary">{col.label}</h2>
                  <Badge color="neutral" size="sm">{colTasks.length}</Badge>
                </div>
                <button
                  onClick={() => openAddModal(col.key)}
                  className="w-6 h-6 flex items-center justify-center rounded-(--radius-inner-sm) text-muted hover:text-primary hover:bg-bg-subtle transition-colors cursor-pointer"
                  aria-label={`Add task to ${col.label}`}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 2v10M2 7h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              {/* Task Cards */}
              <div className="space-y-3 min-h-[60px]">
                {colTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    currentColumn={col.key}
                    onMove={moveTask}
                    onDragStart={handleDragStart}
                  />
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* Add Task Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="New Task"
        description={`Adding to ${columns.find((c) => c.key === modalColumn)?.label}`}
        size="sm"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button size="sm" onClick={addTask} disabled={!newTitle.trim()}>Add Task</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Input
            label="Title"
            placeholder="What needs to be done?"
            value={newTitle}
            onChange={(e) => setNewTitle((e.target as HTMLInputElement).value)}
            autoFocus
          />

          <div className="flex flex-col gap-1.5">
            <label className="text-(length:--font-size-caption) font-medium text-primary">Priority</label>
            <div className="flex flex-wrap gap-2">
              {(['low', 'medium', 'high', 'urgent'] as const).map((p) => {
                const cfg = priorityConfig[p]
                const isActive = newPriority === p
                return (
                  <button
                    key={p}
                    onClick={() => setNewPriority(p)}
                    className={`
                      px-(--space-3) py-(--space-1) rounded-(--radius-pill) text-(length:--font-size-tag) font-semibold
                      transition-all duration-(--duration-default) cursor-pointer
                      ${isActive
                        ? 'ring-2 ring-brand ring-offset-1 scale-105'
                        : 'opacity-60 hover:opacity-100'
                      }
                    `}
                  >
                    <Badge color={cfg.color} size="sm" className={cfg.className}>{cfg.label}</Badge>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </Modal>
    </div>
  )
}

/* ─── Task Card ─── */

function TaskCard({
  task,
  currentColumn,
  onMove,
  onDragStart,
}: {
  task: Task
  currentColumn: Column
  onMove: (taskId: string, to: Column) => void
  onDragStart: (e: DragEvent, taskId: string) => void
}) {
  const cfg = priorityConfig[task.priority]
  const moveTargets = columns.filter((c) => c.key !== currentColumn)

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e as unknown as DragEvent, task.id)}
      className="cursor-grab active:cursor-grabbing"
    >
      <Card
        padding="sm"
        hover="glow"
        className="shadow-(--shadow-sm) group"
      >
        <div className="space-y-2.5">
          {/* Top row: priority + move menu */}
          <div className="flex items-center justify-between">
            <Badge color={cfg.color} size="sm" className={cfg.className}>{cfg.label}</Badge>
            <DropdownMenu
              align="right"
              trigger={
                <button
                  className="w-6 h-6 flex items-center justify-center rounded-(--radius-inner-sm) text-muted opacity-0 group-hover:opacity-100 hover:text-primary hover:bg-bg-subtle transition-all cursor-pointer"
                  aria-label="Move task"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="3" r="1" fill="currentColor" />
                    <circle cx="7" cy="7" r="1" fill="currentColor" />
                    <circle cx="7" cy="11" r="1" fill="currentColor" />
                  </svg>
                </button>
              }
              items={[
                { label: 'Move to...', disabled: true },
                { divider: true },
                ...moveTargets.map((col) => ({
                  label: col.label,
                  onClick: () => onMove(task.id, col.key),
                })),
              ]}
            />
          </div>

          {/* Title */}
          <p className="text-(length:--font-size-body-xs) font-medium text-primary leading-snug">{task.title}</p>

          {/* Labels */}
          {task.labels.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {task.labels.map((label) => (
                <Badge key={label} color="neutral" size="sm">{label}</Badge>
              ))}
            </div>
          )}

          {/* Footer: avatar + due date */}
          <div className="flex items-center justify-between pt-1">
            <Avatar name={task.assignee} size="xs" color={getAvatarColor(task.assignee)} />
            <span className="text-(length:--font-size-nano) text-muted">
              {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
          </div>
        </div>
      </Card>
    </div>
  )
}
