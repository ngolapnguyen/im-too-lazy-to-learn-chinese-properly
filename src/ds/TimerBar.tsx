export function TimerBar({
  timePct,
  timeLimitMs,
  paused,
}: {
  timePct: number
  timeLimitMs?: number
  paused?: boolean
}) {
  if (!timeLimitMs) return null
  const sec = Math.ceil((timePct / 100) * (timeLimitMs / 1000))
  const filled = Math.round((timePct / 100) * 20)
  const warn = timePct <= 30
  const crit = sec <= 5
  const cls = ['timer', warn ? 'warn' : '', crit ? 'crit' : '', paused ? 'paused' : '']
    .filter(Boolean)
    .join(' ')

  return (
    <div className={cls} role="timer" aria-label={`Thời gian: còn ${sec} giây`}>
      <div className="timer-bar" aria-hidden>
        {Array.from({ length: 20 }, (_, i) => (
          <i key={i} className={i < filled ? '' : 'off'} />
        ))}
      </div>
      <span className="timer-num">
        {crit ? <span aria-hidden>⚠</span> : null}
        {sec}s
      </span>
    </div>
  )
}
