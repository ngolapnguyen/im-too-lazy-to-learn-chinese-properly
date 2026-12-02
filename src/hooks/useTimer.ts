import { useEffect, useRef, useState } from 'react'

export function useTimer(
  limitMs: number | undefined,
  startedAt: number | null,
  carryMs: number,
  active: boolean,
  onExpire: () => void,
): number {
  const [now, setNow] = useState(Date.now())
  const fired = useRef(false)

  useEffect(() => {
    fired.current = false
  }, [limitMs, startedAt, carryMs])

  useEffect(() => {
    if (!active || !limitMs) return
    const id = window.setInterval(() => setNow(Date.now()), 50)
    return () => window.clearInterval(id)
  }, [active, limitMs, startedAt, carryMs])

  const elapsed = carryMs + (startedAt ? now - startedAt : 0)

  useEffect(() => {
    if (!active || !limitMs) return
    if (elapsed >= limitMs && !fired.current) {
      fired.current = true
      onExpire()
    }
  }, [elapsed, active, limitMs, onExpire])

  if (!limitMs) return 100
  return Math.max(0, 100 - (elapsed / limitMs) * 100)
}