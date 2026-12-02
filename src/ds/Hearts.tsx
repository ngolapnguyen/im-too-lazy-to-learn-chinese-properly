import { PixelHeart } from '../art/pixel/PixelArt'

export function Hearts({ current, max, label = 'Máu' }: { current: number; max: number; label?: string }) {
  return (
    <div className="hearts" role="img" aria-label={`${label}: ${current} trên ${max}`}>
      {Array.from({ length: max }, (_, i) => {
        const full = i < current
        return (
          <PixelHeart
            key={i}
            full={full}
            className={`heart ${full ? 'full' : 'lost'}`}
          />
        )
      })}
      <span className="hp-num mono">{current}/{max}</span>
    </div>
  )
}