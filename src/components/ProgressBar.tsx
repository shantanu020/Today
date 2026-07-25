interface ProgressBarProps {
  /** 0–1 */
  value: number
  segments?: number
  label?: string
}

/**
 * Signature element: a discrete, segmented bar rather than a smooth gradient
 * fill — a direct, literal nod to the brief's own "██████░░░░ 60%" sketch,
 * rendered as rounded blocks instead of characters.
 */
export function ProgressBar({ value, segments = 10, label }: ProgressBarProps) {
  const filled = Math.round(Math.min(1, Math.max(0, value)) * segments)
  const percent = Math.round(Math.min(1, Math.max(0, value)) * 100)

  return (
    <div className="flex flex-col gap-2">
      {label && (
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-medium text-ink-soft">{label}</span>
          <span className="text-[13px] font-semibold text-ink">{percent}%</span>
        </div>
      )}
      <div
        className="flex gap-1"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        {Array.from({ length: segments }).map((_, i) => (
          <div
            key={i}
            className={`h-2 flex-1 rounded-full transition-colors duration-150 ${
              i < filled ? 'bg-accent' : 'bg-black/[0.07] dark:bg-white/10'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
