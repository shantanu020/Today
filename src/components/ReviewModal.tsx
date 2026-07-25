import { useEffect, useState } from 'react'
import { Modal } from './Modal'
import { MoodSelector } from './MoodSelector'
import { Button } from './Button'
import type { DailyReview, Mood } from '../types'

interface ReviewModalProps {
  open: boolean
  onClose: () => void
  onSave: (input: { mood: Mood; win: string; distraction: string }) => void | Promise<void>
  initial?: DailyReview | null
}

export function ReviewModal({ open, onClose, onSave, initial }: ReviewModalProps) {
  const [mood, setMood] = useState<Mood | null>(null)
  const [win, setWin] = useState('')
  const [distraction, setDistraction] = useState('')

  useEffect(() => {
    if (!open) return
    setMood(initial?.mood ?? null)
    setWin(initial?.win ?? '')
    setDistraction(initial?.distraction ?? '')
  }, [open, initial])

  const canSave = mood !== null

  const handleSave = async () => {
    if (!mood) return
    await onSave({ mood, win, distraction })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="How was today?">
      <div className="flex flex-col gap-5">
        <MoodSelector value={mood} onChange={setMood} />

        <div className="flex flex-col gap-1.5">
          <label htmlFor="win" className="px-0.5 text-[13px] font-medium text-ink-soft">
            Biggest win
          </label>
          <textarea
            id="win"
            value={win}
            onChange={(e) => setWin(e.target.value)}
            placeholder="What went well?"
            rows={2}
            maxLength={200}
            className="resize-none rounded-control bg-bg px-4 py-3 text-[15px] text-ink
              border border-black/[0.06] dark:border-white/10
              placeholder:text-ink-soft/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="distraction" className="px-0.5 text-[13px] font-medium text-ink-soft">
            Biggest distraction
          </label>
          <textarea
            id="distraction"
            value={distraction}
            onChange={(e) => setDistraction(e.target.value)}
            placeholder="What pulled focus away?"
            rows={2}
            maxLength={200}
            className="resize-none rounded-control bg-bg px-4 py-3 text-[15px] text-ink
              border border-black/[0.06] dark:border-white/10
              placeholder:text-ink-soft/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
        </div>

        <Button size="lg" onClick={handleSave} disabled={!canSave} className="w-full">
          Save review
        </Button>
      </div>
    </Modal>
  )
}
