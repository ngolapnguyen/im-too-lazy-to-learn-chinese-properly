import { useEffect, useRef } from 'react'
import { toneChartExamples } from '../../data/toneExamples'
import { PronunciationRow } from '../../components/ui/PronunciationRow'
const W = 320
const H = 160
const BASE_Y = 130
const SCALE = 22

/** Pitch paths (normalized 0–1) across x */
const curves: Record<string, string> = {
  '1': `M 20 ${BASE_Y - 3.8 * SCALE} L ${W - 20} ${BASE_Y - 3.8 * SCALE}`,
  '2': `M 20 ${BASE_Y - 2 * SCALE} L ${W - 20} ${BASE_Y - 4.2 * SCALE}`,
  '3': `M 20 ${BASE_Y - 2.5 * SCALE} Q ${W / 2} ${BASE_Y + 0.3 * SCALE} ${W - 20} ${BASE_Y - 3.5 * SCALE}`,
  '4': `M 20 ${BASE_Y - 4 * SCALE} L ${W - 20} ${BASE_Y - 1 * SCALE}`,
  '5': `M ${W / 2 - 40} ${BASE_Y - 3 * SCALE} L ${W / 2 + 40} ${BASE_Y - 3 * SCALE}`,
}

export function ToneChart({ focusIndex }: { focusIndex?: number }) {
  const rowRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key)
      if (n >= 1 && n <= 5) {
        const row = rowRefs.current[n - 1]
        row?.querySelector<HTMLButtonElement>('.speak-btn')?.click()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <figure className="tone-chart-figure" aria-labelledby="tone-chart-title">
      <h3 id="tone-chart-title" className="font-ui text-sm text-[var(--gold)] mb-2">
        Biểu đồ năm thanh (mā · má · mǎ · mà · ma)
      </h3>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="tonechart tone-chart-svg mb-4"
        role="img"
        aria-label="Đồ thị cao độ năm thanh tiếng Trung"
      >
        <text x={8} y={16} className="tone-axis-label font-pinyin" fontSize={12} fill="var(--mist)">
          5 cao
        </text>
        {[1, 2, 3, 4].map((lv) => (
          <line
            key={lv}
            x1={16}
            y1={BASE_Y - lv * (SCALE * 0.85)}
            x2={W - 8}
            y2={BASE_Y - lv * (SCALE * 0.85)}
            stroke="var(--indigo-light)"
            strokeWidth={1}
            strokeDasharray="4 6"
            opacity={0.5}
          />
        ))}
        <text x={8} y={BASE_Y + 4} className="font-pinyin" fontSize={12} fill="var(--mist)">
          1 thấp
        </text>
        {toneChartExamples.map((t) => (
          <g key={t.num} opacity={focusIndex === Number(t.num) ? 1 : 0.35}>
            <path
              d={curves[t.num]}
              fill="none"
              stroke={t.color}
              strokeWidth={t.num === '5' ? 3 : 4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x={W - 16}
              y={Number(t.num) === 3 ? BASE_Y - 2.2 * SCALE : BASE_Y - 3.8 * SCALE + Number(t.num) * 6}
              textAnchor="end"
              fill={t.color}
              className="tone-num font-pinyin"
              fontSize={14}
            >
              {t.num}
            </text>
          </g>
        ))}
      </svg>
      <ul className="space-y-2">
        {toneChartExamples.map((t, i) => (
          <li key={t.num} ref={(el) => { rowRefs.current[i] = el }}>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-pinyin tone-num-badge" aria-label={`Thanh ${t.num}`}>
                {t.num}
              </span>
              <span className="font-body text-xs text-[var(--mist)]">{t.label}</span>
            </div>
            <PronunciationRow
              hanzi={t.hanzi}
              pinyin={t.pinyin}
              rawPinyin={t.rawPinyin}
              meaningVi={t.meaningVi}
            />
          </li>
        ))}
      </ul>
      <figcaption className="font-body prose-lesson text-sm text-[var(--paper)] mt-4">
        Gõ số <span className="font-pinyin">1</span>–<span className="font-pinyin">5</span> sau mỗi âm
        tiết: <span className="font-pinyin">ma1</span> <span className="font-pinyin">ma2</span>{' '}
        <span className="font-pinyin">ma3</span> <span className="font-pinyin">ma4</span>{' '}
        <span className="font-pinyin">ma5</span>. Phím <span className="font-pinyin">1–5</span> trên
        trang này = nghe mẫu.
      </figcaption>
    </figure>
  )
}