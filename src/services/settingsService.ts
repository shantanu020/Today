import { getDB } from '../storage/db'
import type { Settings } from '../types'

const SETTINGS_KEY = 'app-settings'

const DEFAULT_SETTINGS: Settings = {
  theme: 'system',
}

export async function getSettings(): Promise<Settings> {
  const db = await getDB()
  const settings = await db.get('settings', SETTINGS_KEY)
  return settings ?? DEFAULT_SETTINGS
}

export async function saveSettings(settings: Settings): Promise<void> {
  const db = await getDB()
  await db.put('settings', settings, SETTINGS_KEY)
}
