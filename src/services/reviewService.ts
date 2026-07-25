import { getDB } from '../storage/db'
import { createId } from '../utils/id'
import { todayKey } from '../utils/date'
import type { DailyReview, Mood } from '../types'

export async function getReviewForToday(): Promise<DailyReview | undefined> {
  const db = await getDB()
  return db.getFromIndex('reviews', 'by-date', todayKey())
}

export async function listReviews(): Promise<DailyReview[]> {
  const db = await getDB()
  const all = await db.getAll('reviews')
  return all.sort((a, b) => a.date.localeCompare(b.date))
}

export interface ReviewInput {
  mood: Mood
  win: string
  distraction: string
}

/** Creates or overwrites today's review — one per day, by design. */
export async function saveTodayReview(input: ReviewInput): Promise<DailyReview> {
  const db = await getDB()
  const existing = await getReviewForToday()
  const review: DailyReview = {
    id: existing?.id ?? createId(),
    date: todayKey(),
    mood: input.mood,
    win: input.win.trim(),
    distraction: input.distraction.trim(),
    createdAt: existing?.createdAt ?? new Date().toISOString(),
  }
  await db.put('reviews', review)
  return review
}
