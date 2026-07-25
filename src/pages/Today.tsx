import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTasks } from '../hooks/useTasks'
import { ProgressBar } from '../components/ProgressBar'
import { FocusCard } from '../components/FocusCard'
import { TaskCard } from '../components/TaskCard'
import { EmptyState } from '../components/EmptyState'
import { FloatingActionButton } from '../components/FloatingActionButton'
import { TaskFormModal } from '../components/TaskFormModal'
import { FocusPickerModal } from '../components/FocusPickerModal'
import { ReviewModal } from '../components/ReviewModal'
import { ReviewCard } from '../components/ReviewCard'
import { greetingForHour, formatFriendlyDate } from '../utils/date'
import { getReviewForToday, saveTodayReview } from '../services/reviewService'
import type { DailyReview, NewTask, Task } from '../types'

const VISIBLE_TASK_LIMIT = 5

export function Today() {
  const navigate = useNavigate()
  const {
    tasks,
    pendingTasks,
    activeTask,
    progress,
    addTask,
    editTask,
    removeTask,
    completeTask,
    reopenTask,
    setActiveTask,
  } = useTasks()

  const [formOpen, setFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [pickerOpen, setPickerOpen] = useState(false)
  const [reviewOpen, setReviewOpen] = useState(false)
  const [todayReview, setTodayReview] = useState<DailyReview | null>(null)

  useEffect(() => {
    getReviewForToday().then((r) => setTodayReview(r ?? null))
  }, [reviewOpen])

  const handleToggleComplete = (id: string) => {
    const task = tasks.find((t) => t.id === id)
    if (!task) return
    if (task.status === 'completed') {
      reopenTask(id)
    } else {
      completeTask(id)
    }
  }

  const handleSelectTask = (id: string) => {
    const task = tasks.find((t) => t.id === id)
    if (task) setEditingTask(task)
    setFormOpen(true)
  }

  const handleSaveTask = async (input: NewTask) => {
    if (editingTask) {
      await editTask(editingTask.id, input)
    } else {
      await addTask(input)
    }
  }

  const handleDeleteTask = async () => {
    if (editingTask) {
      await removeTask(editingTask.id)
      setFormOpen(false)
    }
  }

  const handleStartFocus = () => {
    if (activeTask) navigate('/focus')
  }

  const visibleTasks = pendingTasks.slice(0, VISIBLE_TASK_LIMIT)
  // Reviewing is meant for the evening, but stays reachable manually all day.
  const showReviewPrompt = !todayReview

  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-5 pb-28 pt-14 safe-top safe-bottom">
      <header>
        <h1 className="text-[26px] font-semibold leading-tight text-ink">
          {greetingForHour()}
        </h1>
        <p className="mt-0.5 text-[14px] text-ink-soft">{formatFriendlyDate()}</p>
      </header>

      <ProgressBar value={progress} label="Today's progress" />

      <FocusCard
        task={activeTask}
        onStart={handleStartFocus}
        onPickFocus={() => setPickerOpen(true)}
      />

      {showReviewPrompt && <ReviewCard onStart={() => setReviewOpen(true)} />}

      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="text-[15px] font-semibold text-ink">Today's tasks</h2>
          {activeTask && (
            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className="text-[13px] font-medium text-accent active:opacity-70"
            >
              Change focus
            </button>
          )}
        </div>

        {visibleTasks.length === 0 ? (
          <EmptyState
            title="Nothing on the list"
            hint="Tap the + button to add today's first task."
          />
        ) : (
          <div className="flex flex-col gap-2.5">
            {visibleTasks.map((t) => (
              <TaskCard
                key={t.id}
                task={t}
                onToggleComplete={handleToggleComplete}
                onSelect={handleSelectTask}
              />
            ))}
          </div>
        )}
      </section>

      <FloatingActionButton
        onClick={() => {
          setEditingTask(null)
          setFormOpen(true)
        }}
      />

      <TaskFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSave={handleSaveTask}
        onDelete={editingTask ? handleDeleteTask : undefined}
        initial={editingTask}
      />

      <FocusPickerModal
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        tasks={pendingTasks}
        onPick={(id) => setActiveTask(id)}
      />

      <ReviewModal
        open={reviewOpen}
        onClose={() => setReviewOpen(false)}
        onSave={async (input) => {
          await saveTodayReview(input)
        }}
        initial={todayReview}
      />
    </div>
  )
}
