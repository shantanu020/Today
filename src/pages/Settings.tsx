import { useRef, useState } from 'react'
import { useSettings } from '../hooks/useSettings'
import { SettingsTile } from '../components/SettingsTile'
import { Modal } from '../components/Modal'
import { Button } from '../components/Button'
import { exportAllData, importAllData, resetDatabase, type ExportedData } from '../storage/db'
import type { ThemePreference } from '../types'

const themeOptions: { value: ThemePreference; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
]

export function Settings() {
  const { settings, setTheme } = useSettings()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [confirmReset, setConfirmReset] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const showToast = (message: string) => {
    setToast(message)
    setTimeout(() => setToast(null), 2200)
  }

  const handleExport = async () => {
    const data = await exportAllData()
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `today-export-${data.exportedAt.slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    showToast('Data exported')
  }

  const handleImportFile = async (file: File) => {
    try {
      const text = await file.text()
      const data = JSON.parse(text) as ExportedData
      await importAllData(data)
      showToast('Data imported — reloading…')
      setTimeout(() => window.location.reload(), 900)
    } catch {
      showToast('Import failed — check the file')
    }
  }

  const handleReset = async () => {
    await resetDatabase()
    setConfirmReset(false)
    showToast('App reset — reloading…')
    setTimeout(() => window.location.reload(), 900)
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-5 pb-28 pt-10 safe-top safe-bottom">
      <header>
        <h1 className="text-[26px] font-semibold leading-tight text-ink">Settings</h1>
      </header>

      <section className="flex flex-col gap-2.5">
        <p className="px-0.5 text-[13px] font-medium text-ink-soft">Theme</p>
        <div className="flex gap-2 rounded-card bg-card p-1.5 shadow-soft">
          {themeOptions.map((opt) => {
            const selected = settings.theme === opt.value
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setTheme(opt.value)}
                aria-pressed={selected}
                className={`flex-1 rounded-control py-2.5 text-[14px] font-medium transition-colors
                  ${selected ? 'bg-accent text-white' : 'text-ink-soft'}`}
              >
                {opt.label}
              </button>
            )
          })}
        </div>
      </section>

      <section className="flex flex-col gap-2.5">
        <p className="px-0.5 text-[13px] font-medium text-ink-soft">Your data</p>
        <SettingsTile label="Export data" description="Save everything as a JSON file" onClick={handleExport} />
        <SettingsTile
          label="Import data"
          description="Replace local data from a file"
          onClick={() => fileInputRef.current?.click()}
        />
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) handleImportFile(file)
            e.target.value = ''
          }}
        />
        <SettingsTile
          label="Reset app"
          description="Erase all tasks, reviews, and stats"
          tone="danger"
          onClick={() => setConfirmReset(true)}
        />
      </section>

      <section className="flex flex-col gap-2.5">
        <p className="px-0.5 text-[13px] font-medium text-ink-soft">About</p>
        <SettingsTile label="About Today" description="One screen. One focus." onClick={() => setAboutOpen(true)} />
      </section>

      <Modal open={confirmReset} onClose={() => setConfirmReset(false)} title="Reset app?">
        <p className="mb-5 text-[15px] text-ink-soft">
          This permanently deletes every task, review, and stat stored on this device. This can't be undone.
        </p>
        <div className="flex gap-3">
          <Button variant="ghost" size="lg" onClick={() => setConfirmReset(false)} className="flex-1">
            Cancel
          </Button>
          <Button variant="danger" size="lg" onClick={handleReset} className="flex-1">
            Reset
          </Button>
        </div>
      </Modal>

      <Modal open={aboutOpen} onClose={() => setAboutOpen(false)} title="About Today">
        <p className="text-[15px] leading-relaxed text-ink-soft">
          Today is built around one idea: one screen, one focus, one productive day. Everything
          stays on this device — no account, no sync, no clutter.
        </p>
      </Modal>

      {toast && (
        <div className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-4 py-2.5 text-[13px] font-medium text-bg shadow-focus">
          {toast}
        </div>
      )}
    </div>
  )
}
