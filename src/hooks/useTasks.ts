import { useCallback, useEffect, useState } from 'react'
import * as taskService from '../services/taskService'
import type { NewTask, Task } from '../types'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    const all = await taskService.listTasks()
    setTasks(all)
  }, [])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const all = await taskService.listTasks()
      if (!cancelled) {
        setTasks(all)
        setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const addTask = useCallback(
    async (input: NewTask) => {
      await taskService.createTask(input)
      await refresh()
    },
    [refresh],
  )

  const editTask = useCallback(
    async (id: string, patch: Partial<Task>) => {
      await taskService.updateTask(id, patch)
      await refresh()
    },
    [refresh],
  )

  const removeTask = useCallback(
    async (id: string) => {
      await taskService.deleteTask(id)
      await refresh()
    },
    [refresh],
  )

  const completeTask = useCallback(
    async (id: string) => {
      await taskService.completeTask(id)
      await refresh()
    },
    [refresh],
  )

  const reopenTask = useCallback(
    async (id: string) => {
      await taskService.reopenTask(id)
      await refresh()
    },
    [refresh],
  )

  const setActiveTask = useCallback(
    async (id: string) => {
      await taskService.setActiveTask(id)
      await refresh()
    },
    [refresh],
  )

  const pendingTasks = tasks.filter((t) => t.status !== 'completed')
  const completedTasks = tasks.filter((t) => t.status === 'completed')
  const activeTask = tasks.find((t) => t.status === 'active') ?? null
  const progress = tasks.length === 0 ? 0 : completedTasks.length / tasks.length

  return {
    tasks,
    pendingTasks,
    completedTasks,
    activeTask,
    progress,
    loading,
    addTask,
    editTask,
    removeTask,
    completeTask,
    reopenTask,
    setActiveTask,
    refresh,
  }
}
