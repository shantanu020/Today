import { useCallback, useEffect, useState } from 'react'
import * as timerService from '../services/timerService'
import * as taskService from '../services/taskService'
import type { TimerSession } from '../types'

/**
 * Drives the full-screen focus timer. Elapsed time is always derived from
 * wall-clock timestamps (startedAt + accumulatedSeconds), never from a
 * setInterval tick count — so the timer stays correct across a locked
 * screen, a minimized tab, or a device rotation, and only needs to
 * re-render on an interval for display purposes.
 */
export function useTimer(taskId: string | null) {
  const [session, setSession] = useState<TimerSession | null>(null)
  const [elapsed, setElapsed] = useState(0)

  // Load or start a session for this task.
  useEffect(() => {
    if (!taskId) return
    let cancelled = false
    ;(async () => {
      const existing = await timerService.getTimerSession()
      if (cancelled) return
      if (existing && existing.taskId === taskId) {
        setSession(existing)
      } else {
        const fresh: TimerSession = {
          taskId,
          startedAt: new Date().toISOString(),
          accumulatedSeconds: 0,
          isRunning: true,
        }
        await timerService.saveTimerSession(fresh)
        if (!cancelled) setSession(fresh)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [taskId])

  // Tick the displayed elapsed time. Uses setInterval for simplicity; the
  // underlying value is always recomputed from timestamps so drift/pausing
  // the JS timer (e.g. while the screen is locked) self-corrects on resume.
  useEffect(() => {
    if (!session) return
    const tick = () => setElapsed(timerService.elapsedSeconds(session))
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [session])

  // Recompute immediately when the tab/app regains visibility.
  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === 'visible' && session) {
        setElapsed(timerService.elapsedSeconds(session))
      }
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => document.removeEventListener('visibilitychange', onVisible)
  }, [session])

  const pause = useCallback(async () => {
    if (!session || !session.isRunning) return
    const total = timerService.elapsedSeconds(session)
    const updated: TimerSession = {
      ...session,
      isRunning: false,
      accumulatedSeconds: total,
    }
    await timerService.saveTimerSession(updated)
    setSession(updated)
    setElapsed(total)
  }, [session])

  const resume = useCallback(async () => {
    if (!session || session.isRunning) return
    const updated: TimerSession = {
      ...session,
      isRunning: true,
      startedAt: new Date().toISOString(),
    }
    await timerService.saveTimerSession(updated)
    setSession(updated)
  }, [session])

  /** Ends the session: banks focused seconds onto the task and clears state. */
  const finish = useCallback(async () => {
    if (!session) return 0
    const total = Math.round(timerService.elapsedSeconds(session))
    await taskService.addFocusedSeconds(session.taskId, total)
    await timerService.clearTimerSession()
    setSession(null)
    return total
  }, [session])

  /** Discards the session without banking any time. */
  const cancel = useCallback(async () => {
    await timerService.clearTimerSession()
    setSession(null)
  }, [])

  return {
    isRunning: session?.isRunning ?? false,
    elapsed,
    pause,
    resume,
    finish,
    cancel,
  }
}
