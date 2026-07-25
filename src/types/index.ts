// Core domain types for Today.
// Kept intentionally small — see design brief: no tags, no projects, no due dates.

export type Priority = 'low' | 'medium' | 'high'

export type TaskStatus = 'pending' | 'active' | 'completed'

export interface Task {
  id: string
  title: string
  estimatedMinutes: number
  priority: Priority
  status: TaskStatus
  createdAt: string // ISO date string
  completedAt: string | null // ISO date string
  /** Total seconds actually focused on this task, accumulated across sessions. */
  focusedSeconds: number
}

export type NewTask = Pick<Task, 'title' | 'estimatedMinutes' | 'priority'>

export type Mood = 'great' | 'good' | 'okay' | 'bad'

export interface DailyReview {
  id: string
  date: string // YYYY-MM-DD, one review per day
  mood: Mood
  win: string
  distraction: string
  createdAt: string
}

export type ThemePreference = 'light' | 'dark' | 'system'

export interface Settings {
  theme: ThemePreference
}

/** Persisted focus-timer state so a session survives lock/minimize/rotate. */
export interface TimerSession {
  taskId: string
  startedAt: string // ISO timestamp the current run began
  /** Seconds already accumulated before the current run (from pauses). */
  accumulatedSeconds: number
  isRunning: boolean
}

export interface DayStats {
  date: string // YYYY-MM-DD
  focusSeconds: number
  tasksCompleted: number
}
