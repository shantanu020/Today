import { useStats } from '../hooks/useStats'
import { formatMinutes } from '../utils/date'

const moodEmoji: Record<string, string> = {
  great: '😀',
  good: '🙂',
  okay: '😐',
  bad: '😞',
}

export function Stats() {
  const { stats, loading } = useStats()

  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-5 pb-28 pt-14 safe-top safe-bottom">
      <header>
        <h1 className="text-[26px] font-semibold leading-tight text-ink">Stats</h1>
        <p className="mt-0.5 text-[14px] text-ink-soft">A quiet look back, nothing more.</p>
      </header>

      {loading || !stats ? (
        <div className="py-14 text-center text-[14px] text-ink-soft">Loading…</div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3">
            <StatTile label="Focus time" value={formatMinutes(stats.focusSecondsToday / 60)} />
            <StatTile label="Tasks completed" value={String(stats.tasksCompletedToday)} />
            <StatTile
              label="Completion rate"
              value={`${Math.round(stats.completionRate * 100)}%`}
            />
            <StatTile label="Current streak" value={`${stats.currentStreak}d`} />
          </div>

          <div className="rounded-card bg-card p-4 shadow-soft">
            <p className="text-[13px] font-medium text-ink-soft">Longest streak</p>
            <p className="mt-1 text-[22px] font-semibold text-ink">
              {stats.longestStreak} {stats.longestStreak === 1 ? 'day' : 'days'}
            </p>
          </div>

          <section className="rounded-card bg-card p-4 shadow-soft">
            <p className="mb-3 text-[13px] font-medium text-ink-soft">Mood · last 7 days</p>
            <div className="flex justify-between">
              {stats.moodTrend.map((d) => (
                <div key={d.date} className="flex flex-col items-center gap-1.5">
                  <span className="text-[20px]">{d.mood ? moodEmoji[d.mood] : '·'}</span>
                  <span className="text-[11px] text-ink-soft">
                    {new Date(d.date + 'T00:00:00').toLocaleDateString(undefined, {
                      weekday: 'narrow',
                    })}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  )
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-card bg-card p-4 shadow-soft">
      <p className="text-[13px] font-medium text-ink-soft">{label}</p>
      <p className="mt-1 text-[22px] font-semibold text-ink">{value}</p>
    </div>
  )
}
