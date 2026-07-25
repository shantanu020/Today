import { useCallback, useEffect, useState } from 'react'
import * as settingsService from '../services/settingsService'
import type { Settings, ThemePreference } from '../types'

function resolveIsDark(pref: ThemePreference): boolean {
  if (pref === 'dark') return true
  if (pref === 'light') return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function applyTheme(pref: ThemePreference) {
  const isDark = resolveIsDark(pref)
  document.documentElement.classList.toggle('dark', isDark)
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', isDark ? '#0B0D12' : '#FAFAFA')
}

export function useSettings() {
  const [settings, setSettings] = useState<Settings>({ theme: 'system' })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const loaded = await settingsService.getSettings()
      if (!cancelled) {
        setSettings(loaded)
        applyTheme(loaded.theme)
        setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  // Follow OS theme changes live when the user has chosen "system".
  useEffect(() => {
    if (settings.theme !== 'system') return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => applyTheme('system')
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [settings.theme])

  const setTheme = useCallback(async (theme: ThemePreference) => {
    const next = { theme }
    setSettings(next)
    applyTheme(theme)
    await settingsService.saveSettings(next)
  }, [])

  return { settings, loading, setTheme }
}
