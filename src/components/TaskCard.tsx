import type { Task } from '../types'
import { formatMinutes } from '../utils/date'
import { priorityMeta } from '../utils/format'

interface TaskCardProps {
  task: Task
  onToggleComplete: (id: string) => void
  onSelect: (id: string) => void
}

export function TaskCard({ task, onToggleComplete, onSelect }: TaskCardProps) {
  const isDone = task.status === 'completed'
  const meta = priorityMeta[task.priority]

  return (
    <div
      className={`flex items-center gap-3 rounded-card bg-card px-4 py-3.5 shadow-soft
        transition-opacity duration-150 ${isDone ? 'opacity-50' : ''}`}
    >
      <button
        type="button"
        aria-label={isDone ? 'Mark task as not done' : 'Mark task as done'}
        aria-pressed={isDone}
        onClick={() => onToggleComplete(task.id)}
        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 transition-colors
          ${isDone ? 'border-success bg-success' : 'border-black/15 dark:border-white/20'}`}
      >
        {isDone && (
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3 8.5L6.2 11.5L13 4.5"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      <button
        type="button"
        onClick={() => onSelect(task.id)}
        className="flex min-w-0 flex-1 flex-col items-start text-left"
      >
        <span className={`truncate text-[16px] font-medium text-ink ${isDone ? 'line-through' : ''}`}>
          {task.title}
        </span>
        <span className="mt-0.5 flex items-center gap-1.5 text-[13px] text-ink-soft">
          <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} aria-hidden="true" />
          {meta.label} · {formatMinutes(task.estimatedMinutes)}
        </span>
      </button>
    </div>
  )
}
