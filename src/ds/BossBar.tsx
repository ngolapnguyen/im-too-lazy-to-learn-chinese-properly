export function BossBar({ filled, total = 20 }: { filled: number; total?: number }) {
  const n = Math.max(0, Math.min(total, filled))
  return (
    <div className="boss-bar" role="img" aria-label={`Máu boss: ${n} khối trên ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <i key={i} className={i < n ? '' : 'off'} />
      ))}
    </div>
  )
}