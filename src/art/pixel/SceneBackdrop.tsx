import { useMemo, type ReactNode } from 'react'
import { PyRandom } from './pyRandom'

const BANDS = ['#0D0A14', '#120D1F', '#18102A', '#1F1535', '#291A40', '#35214B', '#442A55']

export type SceneBackdropProps = {
  className?: string
  width?: number
  height?: number
  moon?: boolean
  pagoda?: boolean
  moonX?: number
}

export function SceneBackdrop({
  className = 'scene',
  width = 320,
  height = 120,
  moon = true,
  pagoda = true,
  moonX = 0.78,
}: SceneBackdropProps) {
  const elements = useMemo(
    () => buildScene(width, height, { moon, pagoda, moonX }),
    [width, height, moon, pagoda, moonX],
  )

  return (
    <svg
      className={className}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      shapeRendering="crispEdges"
      aria-hidden
    >
      {elements}
    </svg>
  )
}

function buildScene(
  w: number,
  h: number,
  opts: { moon: boolean; pagoda: boolean; moonX: number },
): ReactNode[] {
  const o: ReactNode[] = []
  const bh = (h / BANDS.length) * 0.8

  BANDS.forEach((c, i) => {
    o.push(<rect key={`band-${i}`} x={0} y={i * bh} width={w} height={bh + 1} fill={c} />)
  })
  o.push(<rect key="band-fill" x={0} y={BANDS.length * bh} width={w} height={h} fill="#442A55" />)

  const rnd = new PyRandom(7)
  for (let i = 0; i < 45; i++) {
    const x = rnd.randrange(w)
    const y = rnd.randrange(Math.floor(h * 0.5))
    const opacity = rnd.choice([0.9, 0.6, 0.4])
    o.push(
      <rect key={`star-${i}`} x={x} y={y} width={1} height={1} fill="#F6F0E4" opacity={opacity} />,
    )
  }

  if (opts.moon) {
    const cx = w * opts.moonX
    const cy = h * 0.28
    for (let dy = -9; dy <= 9; dy++) {
      const hw = Math.floor(Math.sqrt(81 - dy * dy))
      o.push(
        <rect
          key={`moon-${dy}`}
          x={cx - hw}
          y={cy + dy}
          width={2 * hw}
          height={1}
          fill="#F6E7B0"
        />,
      )
    }
    for (let dy = -6; dy <= 6; dy++) {
      const hw = Math.floor(Math.sqrt(36 - dy * dy))
      o.push(
        <rect
          key={`moon-sh-${dy}`}
          x={cx - hw - 3}
          y={cy + dy - 2}
          width={2 * hw}
          height={1}
          fill="#E3CF8D"
          opacity={0.5}
        />,
      )
    }
  }

  ridge(o, w, h, h * 0.62, 22, '#3A2650', 3, 8)
  ridge(o, w, h, h * 0.72, 16, '#2A1B3E', 11, 8)

  if (opts.pagoda) {
    const px = w * 0.3
    let y = h * 0.74
    const tiers: [number, number][] = [
      [30, 5],
      [24, 5],
      [18, 5],
      [12, 4],
    ]
    o.push(<rect key="pagoda-base" x={px - 9} y={y - 10} width={18} height={10} fill="#150E22" />)
    y -= 10
    tiers.forEach(([wd, ht], ti) => {
      o.push(
        <rect key={`pagoda-eave-${ti}`} x={px - wd / 2 - 3} y={y - 3} width={wd + 6} height={3} fill="#E8503A" />,
      )
      o.push(
        <rect key={`pagoda-body-${ti}`} x={px - wd / 2} y={y - ht - 3} width={wd} height={ht} fill="#150E22" />,
      )
      o.push(<rect key={`pagoda-gold-${ti}`} x={px - 2} y={y - ht - 1} width={4} height={3} fill="#F6C445" />)
      y -= ht + 3
    })
    o.push(<rect key="pagoda-spire" x={px - 1} y={y - 8} width={2} height={8} fill="#150E22" />)
  }

  ridge(o, w, h, h * 0.86, 10, '#150E22', 5, 6)
  o.push(<rect key="ground" x={0} y={h * 0.93} width={w} height={h} fill="#0D0A14" />)
  return o
}

function ridge(
  o: ReactNode[],
  w: number,
  h: number,
  base: number,
  amp: number,
  col: string,
  seed: number,
  step = 8,
) {
  const r = new PyRandom(seed)
  let y = base
  let idx = 0
  for (let x = 0; x <= w; x += step) {
    y = Math.max(base - amp, Math.min(base + amp * 0.3, y + r.choice([-6, -3, 0, 3, 6])))
    o.push(
      <rect key={`ridge-${seed}-${idx++}`} x={x} y={Math.round(y)} width={step} height={h} fill={col} />,
    )
  }
}