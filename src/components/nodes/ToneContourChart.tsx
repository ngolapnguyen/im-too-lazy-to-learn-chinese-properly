import { sampleToneEnvelope } from '../../lib/pitchCompare'

type ToneNum = 1 | 2 | 3 | 4 | 5

export function ToneContourChart({
  tone,
  user,
  width = 520,
  height = 250,
}: {
  tone: ToneNum
  user?: [number, number][]
  width?: number
  height?: number
}) {
  const L = 40
  const R = width - 16
  const T = 14
  const B = height - 16
  const ys = (lvl: number) => B - ((lvl - 1) * (B - T)) / 4
  const xs = (x: number) => L + x * (R - L)

  const ref = sampleToneEnvelope(tone, 24)
  const refPoints = ref.map(([x, y]) => `${xs(x).toFixed(1)},${ys(y).toFixed(1)}`).join(' ')
  const userPoints = user?.map(([x, y]) => `${xs(x).toFixed(1)},${ys(y).toFixed(1)}`).join(' ')

  return (
    <svg
      className="tonechart"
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
            fontFamily="IBM Plex Mono"
            fontWeight={700}
            fontSize={12}
            fill="#A298BE"
          >
            {lvl}
          </text>
        </g>
      ))}
      <polyline
        points={refPoints}
        fill="none"
        stroke="#62CCFF"
        strokeWidth={10}
        strokeLinejoin="round"
        strokeLinecap="square"
        opacity={0.9}
      />
      <polyline
        points={refPoints}
        fill="none"
        stroke="#0D0A14"
        strokeWidth={3}
        strokeDasharray="2 8"
        strokeLinecap="square"
      />
      {userPoints ? (
        <>
          <polyline
            points={userPoints}
            fill="none"
            stroke="#F6C445"
            strokeWidth={5}
            strokeLinejoin="round"
            strokeLinecap="square"
          />
          {user?.filter((_, i) => i % 2 === 0).map(([x, y], i) => (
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