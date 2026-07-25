import { listTasks } from './taskService'
import { listReviews } from './reviewService'
import { lastNDayKeys, todayKey } from '../utils/date'
import type { DailyReview, Mood, Task } from '../types'

export interface StatsSummary {
  focusSecondsToday: number
  tasksCompletedToday: number
  completionRate: number // 0–1, all-time
  currentStreak: number // consecutive days with >=1 completed task, ending today or yesterday
  longestStreak: number
  moodTrend: { date: string; mood: Mood | null }[] // last 7 days
}

function dateKeyOf(iso: string): string {
  return iso.slice(0, 10) === iso ? iso : new Date(iso).toISOString().slice(0, 10)
}

function localDateKeyOf(iso: string): string {
  const d = new Date(iso)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function computeStreaks(completedDateKeys: Set<string>): { current: number; longest: number } {
  if (completedDateKeys.size === 0) return { current: 0, longest: 0 }

  const sorted = Array.from(completedDateKeys).sort()
  let longest = 1
  let run = 1
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1] + 'T00:00:00')
    const cur = new Date(sorted[i] + 'T00:00:00')
    const diffDays = Math.round((cur.getTime() - prev.getTime()) / 86_400_000)
    run = diffDays === 1 ? run + 1 : 1
    longest = Math.max(longest, run)
  }

  // Current streak: walk back from today (or yesterday, so a not-yet-done today doesn't break it)
  const today = todayKey()
  let cursor = completedDateKeys.has(today) ? new Date() : new Date(Date.now() - 86_400_000)
  let current = 0
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const key = localDateKeyOf(cursor.toISOString())
    if (completedDateKeys.has(key)) {
      current += 1
      cursor = new Date(cursor.getTime() - 86_400_000)
    } else {
      break
    }
  }

  return { current, longest }
}

export async function getStatsSummary(): Promise<StatsSummary> {
  const [tasks, reviews] = await Promise.all([listTasks(), listReviews()])

  const today = todayKey()
  const completedTasks = tasks.filter((t: Task) => t.status === 'completed' && t.completedAt)

  const focusSecondsToday = tasks.reduce((sum: number, t: Task) => {
    // We only track cumulative focused time per task, not per-day; approximate
    // "today" by tasks completed today plus the active task's live total.
    if (t.completedAt && dateKeyOf(t.completedAt) === today) return sum + t.focusedSeconds
    if (t.status === 'active') return sum + t.focusedSeconds
    return sum
  }, 0)

  const tasksCompletedToday = completedTasks.filter(
    (t: Task) => t.completedAt && dateKeyOf(t.completedAt) === today,
  ).length

  const completionRate = tasks.length === 0 ? 0 : completedTasks.length / tasks.length

  const completedDateKeys = new Set(
    completedTasks.map((t: Task) => localDateKeyOf(t.completedAt as string)),
  )
  const { current, longest } = computeStreaks(completedDateKeys)

  const reviewsByDate = new Map<string, DailyReview>(reviews.map((r) => [r.date, r]))
  const moodTrend = lastNDayKeys(7).map((date) => ({
    date,
    mood: reviewsByDate.get(date)?.mood ?? null,
  }))

  return {
    focusSecondsToday,
    tasksCompletedToday,
    completionRate,
    currentStreak: current,
    longestStreak: longest,
    moodTrend,
  }
}
