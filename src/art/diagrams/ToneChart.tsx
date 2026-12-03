import { useRef } from 'react'
import { KEY_LAYER_PRIORITY } from '../../lib/keymap/router'
import { useKeyLayer } from '../../lib/keymap/useKeyLayer'
import { toneChartExamples } from '../../data/toneExamples'
import { ToneChart as ToneChartSvg } from '../pixel/ToneChart'

const LEGEND: { tone: 1 | 2 | 3 | 4; text: string }[] = [
  { tone: 1, text: 'cao, ngang' },
  { tone: 2, text: 'đi lên' },
  { tone: 3, text: 'xuống rồi lên' },
  { tone: 4, text: 'rơi nhanh' },
]

/** DS tone chart panel (mockup 04-lesson): chart + legend only — vocabulary lives in lesson table. */
export function ToneChart({
  focusIndex,
  onToneKey,
}: {
  focusIndex?: number
  onToneKey?: (toneNum: number) => void
}) {
  const onToneKeyRef = useRef(onToneKey)
  onToneKeyRef.current = onToneKey

  useKeyLayer('lesson.tone-chart', KEY_LAYER_PRIORITY.toneChart, (e) => {
    const n = Number(e.key)
    if (n >= 1 && n <= 5) {
      e.preventDefault()
      onToneKeyRef.current?.(n)
      return true
    }
    return false
  })

  return (
    <div className="tone-chart-panel stack" data-testid="tone-chart-panel" style={{ gap: '.9rem' }}>
      <div className="panel-title">
        <h2 className="t-h2" style={{ margin: 0 }}>
          Biểu đồ 4 thanh điệu
        </h2>
        <span className="chip" style={{ marginLeft: 'auto' }}>
          5 mức cao độ
        </span>
      </div>
      <ToneChartSvg className="tonechart" />
      <div className="legend" role="list" aria-label="Chú thích thanh điệu">
        {LEGEND.map(({ tone, text }) => (
          <span key={tone} className={`lg t${tone}`} role="listitem">
            <span className={`tone-tag t${tone}`}>{tone}</span>
            {text}
          </span>
        ))}
        <span className="lg t5 muted" role="listitem">
          <span className="tone-tag t5">5</span>
          thanh nhẹ (không nét trong biểu đồ)
        </span>
      </div>
      {focusIndex != null ? (
        <p className="t-small faint" role="status">
          Đang nhấn mạnh thanh <span className="tone-tag t3">{focusIndex}</span> trên ải — luyện thanh 3.
        </p>
      ) : null}
    </div>
  )
}

export { toneChartExamples }