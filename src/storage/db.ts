import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { Task, DailyReview, Settings, TimerSession } from '../types'

const DB_NAME = 'today-app'
const DB_VERSION = 1

interface TodayDB extends DBSchema {
  tasks: {
    key: string
    value: Task
    indexes: { 'by-status': string; 'by-createdAt': string }
  }
  reviews: {
    key: string
    value: DailyReview
    indexes: { 'by-date': string }
  }
  settings: {
    key: string
    value: Settings
  }
  timer: {
    key: string
    value: TimerSession
  }
}

let dbPromise: Promise<IDBPDatabase<TodayDB>> | null = null

/** Lazily opens (and migrates) the single shared database connection. */
export function getDB(): Promise<IDBPDatabase<TodayDB>> {
  if (!dbPromise) {
    dbPromise = openDB<TodayDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('tasks')) {
          const tasks = db.createObjectStore('tasks', { keyPath: 'id' })
          tasks.createIndex('by-status', 'status')
          tasks.createIndex('by-createdAt', 'createdAt')
        }
        if (!db.objectStoreNames.contains('reviews')) {
          const reviews = db.createObjectStore('reviews', { keyPath: 'id' })
          reviews.createIndex('by-date', 'date', { unique: true })
        }
        if (!db.objectStoreNames.contains('settings')) {
          db.createObjectStore('settings')
        }
        if (!db.objectStoreNames.contains('timer')) {
          db.createObjectStore('timer')
        }
      },
    })
  }
  return dbPromise
}

/** Wipes every store. Used by Settings → Reset App. */
export async function resetDatabase(): Promise<void> {
  const db = await getDB()
  await Promise.all([
    db.clear('tasks'),
    db.clear('reviews'),
    db.clear('settings'),
    db.clear('timer'),
  ])
}

export interface ExportedData {
  version: number
  exportedAt: string
  tasks: Task[]
  reviews: DailyReview[]
  settings: Settings | undefined
}

/** Serializes everything to a single JSON-friendly object for export. */
export async function exportAllData(): Promise<ExportedData> {
  const db = await getDB()
  const [tasks, reviews, settings] = await Promise.all([
    db.getAll('tasks'),
    db.getAll('reviews'),
    db.get('settings', 'app-settings'),
  ])
  return {
    version: DB_VERSION,
    exportedAt: new Date().toISOString(),
    tasks,
    reviews,
    settings,
  }
}

/** Replaces all local data with a previously exported snapshot. */
export async function importAllData(data: ExportedData): Promise<void> {
  const db = await getDB()
  const tx = db.transaction(['tasks', 'reviews', 'settings'], 'readwrite')
  await tx.objectStore('tasks').clear()
  await tx.objectStore('reviews').clear()
  for (const task of data.tasks ?? []) {
    await tx.objectStore('tasks').put(task)
  }
  for (const review of data.reviews ?? []) {
    await tx.objectStore('reviews').put(review)
  }
  if (data.settings) {
    await tx.objectStore('settings').put(data.settings, 'app-settings')
  }
  await tx.done
}
