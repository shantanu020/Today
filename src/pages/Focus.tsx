import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTasks } from '../hooks/useTasks'
import { useTimer } from '../hooks/useTimer'
import { Timer } from '../components/Timer'
import { Button } from '../components/Button'

export function Focus() {
  const navigate = useNavigate()
  const { activeTask, completeTask, loading } = useTasks()
  const timer = useTimer(activeTask?.id ?? null)

  // If there's nothing to focus on (e.g. deep-linked or refreshed with no
  // active task), bounce back to the home screen rather than showing a blank page.
  useEffect(() => {
    if (!loading && activeTask === null) {
      navigate('/', { replace: true })
    }
  }, [loading, activeTask, navigate])

  if (!activeTask) return null

  const handleFinish = async () => {
    await timer.finish()
    await completeTask(activeTask.id)
    navigate('/', { replace: true })
  }

  const handleCancel = async () => {
    await timer.cancel()
    navigate('/', { replace: true })
  }

  return (
    <div className="fixed inset-0 z-40 flex flex-col items-center justify-between bg-[#0B0D12] px-6 py-10 safe-top safe-bottom">
      <button
        type="button"
        onClick={handleCancel}
        aria-label="Cancel focus session"
        className="self-start text-[15px] font-medium text-white/50 active:opacity-70"
      >
        Cancel
      </button>

      <div className="flex flex-1 flex-col items-center justify-center gap-10 text-center">
        <div>
          <p className="mb-2 text-[13px] font-medium uppercase tracking-widest text-white/40">
            Focusing on
          </p>
          <h1 className="max-w-xs text-[26px] font-semibold leading-tight text-white">
            {activeTask.title}
          </h1>
        </div>

        <Timer seconds={timer.elapsed} isRunning={timer.isRunning} />
      </div>

      <div className="flex w-full max-w-xs items-center gap-3">
        <Button
          variant="ghost"
          size="lg"
          onClick={timer.isRunning ? timer.pause : timer.resume}
          className="flex-1 border border-white/15 text-white active:bg-white/10"
        >
          {timer.isRunning ? 'Pause' : 'Resume'}
        </Button>
        <Button size="lg" onClick={handleFinish} className="flex-1">
          Finish
        </Button>
      </div>
    </div>
  )
}
