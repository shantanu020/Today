import { getDB } from '../storage/db'
import { createId } from '../utils/id'
import type { NewTask, Task } from '../types'

export async function listTasks(): Promise<Task[]> {
  const db = await getDB()
  const all = await db.getAll('tasks')
  // Newest first, but keep it stable for equal timestamps.
  return all.sort((a, b) => a.createdAt.localeCompare(b.createdAt))
}

export async function createTask(input: NewTask): Promise<Task> {
  const db = await getDB()
  const task: Task = {
    id: createId(),
    title: input.title.trim(),
    estimatedMinutes: input.estimatedMinutes,
    priority: input.priority,
    status: 'pending',
    createdAt: new Date().toISOString(),
    completedAt: null,
    focusedSeconds: 0,
  }
  await db.put('tasks', task)
  return task
}

export async function updateTask(id: string, patch: Partial<Task>): Promise<Task | undefined> {
  const db = await getDB()
  const existing = await db.get('tasks', id)
  if (!existing) return undefined
  const updated = { ...existing, ...patch }
  await db.put('tasks', updated)
  return updated
}

export async function deleteTask(id: string): Promise<void> {
  const db = await getDB()
  await db.delete('tasks', id)
}

export async function completeTask(id: string): Promise<Task | undefined> {
  return updateTask(id, { status: 'completed', completedAt: new Date().toISOString() })
}

export async function reopenTask(id: string): Promise<Task | undefined> {
  return updateTask(id, { status: 'pending', completedAt: null })
}

/** Marks a task active (the current focus) and demotes any other active task back to pending. */
export async function setActiveTask(id: string): Promise<void> {
  const db = await getDB()
  const all = await db.getAll('tasks')
  const tx = db.transaction('tasks', 'readwrite')
  for (const t of all) {
    if (t.id === id && t.status !== 'completed') {
      await tx.store.put({ ...t, status: 'active' })
    } else if (t.status === 'active') {
      await tx.store.put({ ...t, status: 'pending' })
    }
  }
  await tx.done
}

export async function addFocusedSeconds(id: string, seconds: number): Promise<void> {
  const db = await getDB()
  const existing = await db.get('tasks', id)
  if (!existing) return
  await db.put('tasks', { ...existing, focusedSeconds: existing.focusedSeconds + seconds })
}
