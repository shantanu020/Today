import { Button } from './Button'

interface ReviewCardProps {
  onStart: () => void
}

export function ReviewCard({ onStart }: ReviewCardProps) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-card bg-card p-4 shadow-soft">
      <div>
        <p className="text-[15px] font-medium text-ink">How was today?</p>
        <p className="text-[13px] text-ink-soft">A quick close-out for the day.</p>
      </div>
      <Button variant="secondary" size="md" onClick={onStart}>
        Review
      </Button>
    </div>
  )
}
