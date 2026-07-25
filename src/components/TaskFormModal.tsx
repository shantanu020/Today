import { useEffect, useState } from 'react'
import { Modal } from './Modal'
import { Input } from './Input'
import { Button } from './Button'
import type { NewTask, Priority, Task } from '../types'
import { priorityMeta } from '../utils/format'

interface TaskFormModalProps {
  open: boolean
  onClose: () => void
  onSave: (input: NewTask) => void | Promise<void>
  onDelete?: () => void | Promise<void>
  initial?: Task | null
}

const priorities: Priority[] = ['low', 'medium', 'high']

export function TaskFormModal({ open, onClose, onSave, onDelete, initial }: TaskFormModalProps) {
  const [title, setTitle] = useState('')
  const [minutes, setMinutes] = useState(30)
  const [priority, setPriority] = useState<Priority>('medium')

  useEffect(() => {
    if (!open) return
    setTitle(initial?.title ?? '')
    setMinutes(initial?.estimatedMinutes ?? 30)
    setPriority(initial?.priority ?? 'medium')
  }, [open, initial])

  const canSave = title.trim().length > 0 && minutes > 0

  const handleSave = async () => {
    if (!canSave) return
    await onSave({ title: title.trim(), estimatedMinutes: minutes, priority })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title={initial ? 'Edit task' : 'New task'}>
      <div className="flex flex-col gap-4">
        <Input
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs doing?"
          autoFocus
          maxLength={80}
        />

        <div className="flex flex-col gap-1.5">
          <span className="px-0.5 text-[13px] font-medium text-ink-soft">Estimated time</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Decrease estimated time"
              onClick={() => setMinutes((m) => Math.max(5, m - 5))}
              className="grid h-11 w-11 place-items-center rounded-control bg-bg text-[20px] text-ink active:opacity-70"
            >
              −
            </button>
            <span className="min-w-[64px] text-center text-[17px] font-semibold text-ink">
              {minutes} min
            </span>
            <button
              type="button"
              aria-label="Increase estimated time"
              onClick={() => setMinutes((m) => Math.min(240, m + 5))}
              className="grid h-11 w-11 place-items-center rounded-control bg-bg text-[20px] text-ink active:opacity-70"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="px-0.5 text-[13px] font-medium text-ink-soft">Priority</span>
          <div className="flex gap-2">
            {priorities.map((p) => {
              const meta = priorityMeta[p]
              const selected = priority === p
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  aria-pressed={selected}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-control py-2.5 text-[14px] font-medium transition-colors
                    ${selected ? 'bg-accent-soft text-accent' : 'bg-bg text-ink-soft'}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                  {meta.label}
                </button>
              )
            })}
          </div>
        </div>

        <Button size="lg" onClick={handleSave} disabled={!canSave} className="mt-2 w-full">
          {initial ? 'Save changes' : 'Add task'}
        </Button>

        {onDelete && (
          <Button variant="danger" size="md" onClick={onDelete} className="w-full">
            Delete task
          </Button>
        )}
      </div>
    </Modal>
  )
}
