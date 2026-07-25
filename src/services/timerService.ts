import { getDB } from '../storage/db'
import type { TimerSession } from '../types'

const TIMER_KEY = 'active-session'

export async function getTimerSession(): Promise<TimerSession | undefined> {
  const db = await getDB()
  return db.get('timer', TIMER_KEY)
}

export async function saveTimerSession(session: TimerSession): Promise<void> {
  const db = await getDB()
  await db.put('timer', session, TIMER_KEY)
}

export async function clearTimerSession(): Promise<void> {
  const db = await getDB()
  await db.delete('timer', TIMER_KEY)
}

/** Total elapsed seconds for a session, accounting for a run currently in progress. */
export function elapsedSeconds(session: TimerSession, now: number = Date.now()): number {
  if (!session.isRunning) return session.accumulatedSeconds
  const startedAt = new Date(session.startedAt).getTime()
  const runSeconds = Math.max(0, (now - startedAt) / 1000)
  return session.accumulatedSeconds + runSeconds
}
