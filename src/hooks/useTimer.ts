import { useEffect, useState } from 'react'

export function useTimer(
  limitMs: number | undefined,
  startedAt: number | null,
  active: boolean,
  onExpire: () => void,
): number {
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    if (!active || !limitMs || !startedAt) return
    const id = window.setInterval(() => setNow(Date.now()), 50)
    return () => window.clearInterval(id)
  }, [active, limitMs, startedAt])

  useEffect(() => {
    if (!active || !limitMs || !startedAt) return
    const elapsed = Date.now() - startedAt
    if (elapsed >= limitMs) onExpire()
  }, [now, active, limitMs, startedAt, onExpire])

  if (!limitMs || !startedAt) return 100
  const elapsed = now - startedAt
  return Math.max(0, 100 - (elapsed / limitMs) * 100)
}