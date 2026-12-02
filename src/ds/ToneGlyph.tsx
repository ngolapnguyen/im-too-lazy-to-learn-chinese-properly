import { TONE_PATH } from '../art/pixel/data'

export function ToneGlyph({ tone, colors = true }: { tone: 1 | 2 | 3 | 4 | 5; colors?: boolean }) {
  const pts = TONE_PATH[tone].map(([x, y]) => [4 + x * 32, 28 - (y - 1) * 6] as const)
  const points = pts.map(([x, y]) => `${Math.round(x)},${Math.round(y)}`).join(' ')
  const [ex, ey] = pts[pts.length - 1]!

  const stroke = colors ? 'var(--tc)' : 'currentColor'

  return (
    <svg
      className={`tone-g t${tone}`}
      viewBox="0 0 44 32"
      aria-hidden
    >
      <polyline points={points} fill="none" stroke={stroke} strokeWidth={4} strokeLinejoin="miter" />
      <rect x={ex - 3} y={ey - 3} width={7} height={7} fill={stroke} />
    </svg>
  )
}