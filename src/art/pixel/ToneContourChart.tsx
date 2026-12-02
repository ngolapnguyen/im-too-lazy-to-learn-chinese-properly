import { TONE_PATH } from './data'

export type ToneContourChartProps = {
  tone: 1 | 2 | 3 | 4 | 5
  width?: number
  height?: number
  user?: [number, number][]
  className?: string
}

export function ToneContourChart({
  tone,
  width = 360,
  height = 180,
  user,
  className = 'tonechart',
}: ToneContourChartProps) {
  const L = 40
  const R = width - 16
  const T = 14
  const B = height - 16

  const ys = (lvl: number) => B - ((lvl - 1) * (B - T)) / 4
  const xs = (x: number) => L + x * (R - L)

  let pts = TONE_PATH[tone].map(([x, y]) => [xs(x), ys(y)] as [number, number])
  if (tone === 3) {
    pts = [
      [xs(0), ys(2)],
      [xs(0.25), ys(1.4)],
      [xs(0.5), ys(1.2)],
      [xs(0.75), ys(2.6)],
      [xs(1), ys(4)],
    ]
  }
  const d = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')

  return (
    <svg
      className={className}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Đường cao độ chuẩn và giọng của bạn"
    >
      <rect width={width} height={height} fill="#0D0A14" />

      {[1, 2, 3, 4, 5].map((lvl) => (
        <g key={lvl}>
          <line x1={L} x2={R} y1={ys(lvl)} y2={ys(lvl)} stroke="#2B2347" strokeWidth={2} />
          <text
            x={L - 10}
            y={ys(lvl) + 4}
            textAnchor="end"
            fontFamily="IBM Plex Mono, monospace"
            fontWeight={700}
            fontSize={12}
            fill="#A298BE"
          >
            {lvl}
          </text>
        </g>
      ))}

      <polyline
        points={d}
        fill="none"
        stroke="#62CCFF"
        strokeWidth={10}
        strokeLinejoin="round"
        strokeLinecap="square"
        opacity={0.9}
      />
      <polyline
        points={d}
        fill="none"
        stroke="#0D0A14"
        strokeWidth={3}
        strokeDasharray="2 8"
        strokeLinecap="square"
      />

      {user ? (
        <>
          <polyline
            points={user.map(([x, y]) => `${xs(x).toFixed(1)},${ys(y).toFixed(1)}`).join(' ')}
            fill="none"
            stroke="#F6C445"
            strokeWidth={5}
            strokeLinejoin="round"
            strokeLinecap="square"
          />
          {user.filter((_, i) => i % 2 === 0).map(([x, y], i) => (
            <rect
              key={i}
              x={xs(x) - 4}
              y={ys(y) - 4}
              width={8}
              height={8}
              fill="#F6C445"
              stroke="#0D0A14"
              strokeWidth={2}
            />
          ))}
        </>
      ) : null}
    </svg>
  )
}