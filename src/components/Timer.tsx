import { formatClock } from '../utils/date'

interface TimerProps {
  seconds: number
  isRunning: boolean
}

export function Timer({ seconds, isRunning }: TimerProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span
        className="font-mono text-[64px] font-semibold tabular-nums tracking-tight text-white"
        aria-live="off"
      >
        {formatClock(seconds)}
      </span>
      <span className="text-[13px] font-medium uppercase tracking-widest text-white/40">
        {isRunning ? 'Focusing' : 'Paused'}
      </span>
    </div>
  )
}
