import { useEffect, useState } from 'react'
import { getStatsSummary, type StatsSummary } from '../services/statsService'

export function useStats() {
  const [stats, setStats] = useState<StatsSummary | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const summary = await getStatsSummary()
      if (!cancelled) {
        setStats(summary)
        setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  return { stats, loading }
}
