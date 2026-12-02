import { TONE_PATH } from './data'

const W = 720
const H = 300

const COLS: Record<1 | 2 | 3 | 4, string> = {
  1: '#62CCFF',
  2: '#43E0A0',
  3: '#F6C445',
  4: '#FF6A4D',
}

export type ToneChartProps = {
  className?: string
  width?: number
  height?: number
}

export function ToneChart({ className = 'tonechart', width, height }: ToneChartProps) {
  const L = 70
  const R = W - 30
  const T = 24
  const B = H - 46

  const ys = (lvl: number) => B - ((lvl - 1) * (B - T)) / 4
  const xs = (x: number) => L + x * (R - L - 24) + 12

  const chartTones = [1, 2, 3, 4] as const

  return (
    <svg
      className={className}
      viewBox={`0 0 ${W} ${H}`}
      width={width}
      height={height}
      role="img"
      aria-label="Biểu đồ bốn thanh điệu: thanh 1 ngang cao, thanh 2 đi lên, thanh 3 xuống rồi lên, thanh 4 đi xuống"
    >
      <rect x={0} y={0} width={W} height={H} fill="#15101F" />

      {[1, 2, 3, 4, 5].map((lvl) => (
        <g key={`grid-${lvl}`}>
          <line
            x1={L}
            x2={R}
            y1={ys(lvl)}
            y2={ys(lvl)}
            stroke="#4A3F78"
            strokeWidth={2}
            strokeDasharray={lvl === 1 || lvl === 5 ? '0' : '4 6'}
          />
          <text
            x={L - 14}
            y={ys(lvl) + 5}
            textAnchor="end"
            fontFamily="IBM Plex Mono, monospace"
            fontWeight={700}
            fontSize={15}
            fill="#A298BE"
          >
            {lvl}
          </text>
        </g>
      ))}

      {(
        [
          [5, 'cao'],
          [3, 'giữa'],
          [1, 'thấp'],
        ] as const
      ).map(([lvl, t]) => (
        <text
          key={t}
          x={12}
          y={ys(lvl) + 5}
          fontFamily="Be Vietnam Pro, sans-serif"
          fontSize={12}
          fill="#A298BE"
        >
          {t}
        </text>
      ))}

      <text x={L} y={H - 12} fontFamily="Be Vietnam Pro, sans-serif" fontSize={13} fill="#C9C0DD">
        thời gian →
      </text>

      {chartTones.map((t) => {
        let pts = TONE_PATH[t].map(([x, y]) => [xs(x), ys(y)] as [number, number])
        if (t === 3) {
          pts = [
            [xs(0), ys(2)],
            [xs(0.25), ys(1.4)],
            [xs(0.5), ys(1.2)],
            [xs(0.75), ys(2.6)],
            [xs(1), ys(4)],
          ]
        }
        const d = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
        const [sx, sy] = pts[0]!
        const [ex, ey] = pts[pts.length - 1]!
        const col = COLS[t]

        return (
          <g key={t}>
            <polyline
              points={d}
              fill="none"
              stroke="#0D0A14"
              strokeWidth={12}
              strokeLinejoin="round"
              strokeLinecap="square"
            />
            <polyline
              points={d}
              fill="none"
              stroke={col}
              strokeWidth={6}
              strokeLinejoin="round"
              strokeLinecap="square"
            />
            <circle cx={sx} cy={sy} r={5} fill="#0D0A14" stroke={col} strokeWidth={3} />
            {t === 1 ? (
              <circle cx={ex} cy={ey} r={12} fill={col} stroke="#0D0A14" strokeWidth={3} />
            ) : null}
            {t === 2 ? (
              <rect x={ex - 11} y={ey - 11} width={22} height={22} fill={col} stroke="#0D0A14" strokeWidth={3} />
            ) : null}
            {t === 3 ? (
              <path
                d={`M${ex} ${ey - 15}L${ex + 15} ${ey}L${ex} ${ey + 15}L${ex - 15} ${ey}z`}
                fill={col}
                stroke="#0D0A14"
                strokeWidth={3}
              />
            ) : null}
            {t === 4 ? (
              <path
                d={`M${ex - 14} ${ey - 12}L${ex + 14} ${ey - 12}L${ex} ${ey + 13}z`}
                fill={col}
                stroke="#0D0A14"
                strokeWidth={3}
              />
            ) : null}
            <text
              x={ex}
              y={ey + (t === 4 ? 2 : 5)}
              textAnchor="middle"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight={700}
              fontSize={15}
              fill="#1A0A06"
            >
              {t}
            </text>
          </g>
        )
      })}
    </svg>
  )
}