export function ProgressPips({
  done,
  current,
  total,
  className = '',
}: {
  /** Count of completed steps (0-based index of first incomplete). */
  done: number
  /** 0-based index of current step. */
  current: number
  total: number
  className?: string
}) {
  return (
    <div
      className={`progress-pips ${className}`.trim()}
      role="img"
      aria-label={`Câu ${current + 1} trên ${total}`}
    >
      {Array.from({ length: total }, (_, i) => (
        <i key={i} className={i < done ? 'done' : i === current ? 'cur' : ''} />
      ))}
    </div>
  )
}