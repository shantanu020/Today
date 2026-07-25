import type { Task } from '../types'
import { formatMinutes } from '../utils/date'
import { Button } from './Button'

interface FocusCardProps {
  task: Task | null
  onStart: () => void
  onPickFocus: () => void
}

export function FocusCard({ task, onStart, onPickFocus }: FocusCardProps) {
  if (!task) {
    return (
      <div className="rounded-card bg-card p-5 shadow-soft">
        <p className="mb-3 text-[15px] text-ink-soft">No task in focus yet.</p>
        <Button variant="secondary" size="md" onClick={onPickFocus} className="w-full">
          Choose today's focus
        </Button>
      </div>
    )
  }

  return (
    <div className="rounded-card bg-card p-5 shadow-soft">
      <span className="text-[13px] font-medium uppercase tracking-wide text-accent">
        Current focus
      </span>
      <h2 className="mt-1.5 text-[22px] font-semibold leading-tight text-ink">{task.title}</h2>
      <p className="mt-1 text-[14px] text-ink-soft">
        Estimated time · {formatMinutes(task.estimatedMinutes)}
      </p>
      <Button size="lg" onClick={onStart} className="mt-5 w-full">
        Start
      </Button>
    </div>
  )
}
