import { Modal } from './Modal'
import { EmptyState } from './EmptyState'
import { formatMinutes } from '../utils/date'
import { priorityMeta } from '../utils/format'
import type { Task } from '../types'

interface FocusPickerModalProps {
  open: boolean
  onClose: () => void
  tasks: Task[]
  onPick: (id: string) => void
}

export function FocusPickerModal({ open, onClose, tasks, onPick }: FocusPickerModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="Choose today's focus">
      {tasks.length === 0 ? (
        <EmptyState title="No tasks yet" hint="Add a task first, then bring it into focus." />
      ) : (
        <div className="flex max-h-[50vh] flex-col gap-2 overflow-y-auto no-scrollbar">
          {tasks.map((t) => {
            const meta = priorityMeta[t.priority]
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  onPick(t.id)
                  onClose()
                }}
                className="flex items-center justify-between gap-3 rounded-control bg-bg px-4 py-3.5 text-left active:opacity-70"
              >
                <span className="min-w-0 flex-1 truncate text-[15px] font-medium text-ink">
                  {t.title}
                </span>
                <span className="flex shrink-0 items-center gap-1.5 text-[13px] text-ink-soft">
                  <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                  {formatMinutes(t.estimatedMinutes)}
                </span>
              </button>
            )
          })}
        </div>
      )}
    </Modal>
  )
}
