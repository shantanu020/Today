import type { Mood } from '../types'

const moods: { value: Mood; emoji: string; label: string }[] = [
  { value: 'great', emoji: '😀', label: 'Great' },
  { value: 'good', emoji: '🙂', label: 'Good' },
  { value: 'okay', emoji: '😐', label: 'Okay' },
  { value: 'bad', emoji: '😞', label: 'Bad' },
]

interface MoodSelectorProps {
  value: Mood | null
  onChange: (mood: Mood) => void
}

export function MoodSelector({ value, onChange }: MoodSelectorProps) {
  return (
    <div className="flex justify-between gap-2" role="radiogroup" aria-label="How was today?">
      {moods.map((m) => {
        const selected = value === m.value
        return (
          <button
            key={m.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(m.value)}
            className={`flex flex-1 flex-col items-center gap-1.5 rounded-control py-3 transition-colors
              ${selected ? 'bg-accent-soft' : 'bg-bg'}`}
          >
            <span className="text-[28px] leading-none">{m.emoji}</span>
            <span className={`text-[12px] font-medium ${selected ? 'text-accent' : 'text-ink-soft'}`}>
              {m.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
