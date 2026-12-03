import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { KEY_LAYER_PRIORITY } from '../lib/keymap/router'
import { useKeyLayer } from '../lib/keymap/useKeyLayer'
import { useSettingsStore } from '../store/settingsStore'
import {
  HANZI_GRAPHICS_VIEWBOX,
  medianPolylineToPath,
  polylineLength,
  type HanziGraphicsRecord,
} from '../lib/hanziGraphics'
import { getHanziStrokes, preloadStrokesBundle } from '../lib/hanziStrokesData'
import { DsButton } from '../ds/Button'

const DUR: Record<'slow' | 'normal', number> = { slow: 1400, normal: 650 }

export function StrokeOrder({
  hanzi,
  labelVi,
  compact = false,
  fitLesson = false,
  keyboardEnabled = !compact,
  className = '',
}: {
  hanzi: string
  labelVi?: string
  compact?: boolean
  /** Shorter tile + tighter controls for in-lesson decks. */
  fitLesson?: boolean
  /** When true, R/Space/,/. control this instance (off for compact gallery tiles). */
  keyboardEnabled?: boolean
  className?: string
}) {
  const [strokesReady, setStrokesReady] = useState(Boolean(getHanziStrokes(hanzi)))
  const record = useMemo(() => getHanziStrokes(hanzi), [hanzi, strokesReady])
  useEffect(() => {
    void preloadStrokesBundle().then(() => setStrokesReady(true))
  }, [hanzi])
  const reducedMotion = useSettingsStore((s) => s.reducedMotion)
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(!reducedMotion)
  const [speed, setSpeed] = useState<'slow' | 'normal'>('normal')
  const [dash, setDash] = useState(0)
  const animRef = useRef(0)
  const rootRef = useRef<HTMLDivElement>(null)

  const n = record?.strokes.length ?? 0

  const reset = useCallback(() => {
    setStep(0)
    setDash(0)
    setPlaying(!reducedMotion)
    cancelAnimationFrame(animRef.current)
  }, [reducedMotion])

  useEffect(() => {
    reset()
  }, [hanzi, reset])

  const activeIndex = reducedMotion ? Math.min(step, n) : step

  useEffect(() => {
    if (!record || reducedMotion || !playing || activeIndex >= n) return
    const median = record.medians[activeIndex] ?? []
    const total = polylineLength(median)
    const duration = DUR[speed]
    let start: number | null = null
    const tick = (t: number) => {
      if (start == null) start = t
      const p = Math.min(1, (t - start) / duration)
      setDash(p * total)
      if (p < 1) {
        animRef.current = requestAnimationFrame(tick)
      } else {
        setDash(total)
        window.setTimeout(() => {
          setStep((s) => s + 1)
          setDash(0)
        }, 80)
      }
    }
    animRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(animRef.current)
  }, [record, playing, activeIndex, n, speed, reducedMotion])

  useKeyLayer(
    `lesson.stroke.${hanzi}`,
    KEY_LAYER_PRIORITY.stroke,
    (e) => {
      if (!keyboardEnabled) return false
      if (!rootRef.current?.isConnected) return false
      const rect = rootRef.current.getBoundingClientRect()
      if (rect.height === 0) return false
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (key === 'r') {
        e.preventDefault()
        reset()
        return true
      }
      if (key === ' ') {
        e.preventDefault()
        setPlaying((p) => !p)
        return true
      }
      if (key === '.') {
        e.preventDefault()
        setPlaying(false)
        setStep((s) => Math.min(n, s + 1))
        setDash(0)
        return true
      }
      if (key === ',') {
        e.preventDefault()
        setPlaying(false)
        setStep((s) => Math.max(0, s - 1))
        setDash(0)
        return true
      }
      return false
    },
    keyboardEnabled,
  )

  if (!record) {
    return (
      <div className={`stroke-order stroke-order--missing ${className}`.trim()} data-testid="stroke-order-missing">
        <span className="t-small faint">Chưa có dữ liệu nét cho {hanzi}</span>
      </div>
    )
  }

  return (
    <div
      ref={rootRef}
      className={`stroke-order ${compact ? 'stroke-order--compact' : ''} ${fitLesson ? 'stroke-order--fit-lesson' : ''} ${className}`.trim()}
      data-testid={keyboardEnabled ? 'stroke-order-primary' : 'stroke-order'}
      data-hanzi={hanzi}
      data-strokes={n}
      data-step={activeIndex}
    >
      <div className="stroke-order__tile">
        <StrokeSvg record={record} activeIndex={activeIndex} dash={dash} reducedMotion={reducedMotion} />
        {activeIndex < n && n > 0 ? (
          <span className="stroke-order__badge" aria-hidden>
            {activeIndex + 1}
          </span>
        ) : null}
      </div>
      <div className="stroke-order__meta">
        <span className="stroke-order__hanzi hanzi" lang="zh-Hans">
          {hanzi}
        </span>
        {labelVi ? <span className="t-small muted">{labelVi}</span> : null}
      </div>
      {!compact ? (
        <div className="stroke-order__controls">
          <DsButton type="button" className="btn ghost" onClick={reset}>
            Phát lại <span className="kbd-in">R</span>
          </DsButton>
          <DsButton type="button" className="btn ghost" onClick={() => setPlaying((p) => !p)}>
            {playing ? 'Tạm dừng' : 'Phát'} <span className="kbd-in">Space</span>
          </DsButton>
          <DsButton
            type="button"
            className="btn ghost"
            onClick={() => {
              setPlaying(false)
              setStep((s) => Math.max(0, s - 1))
              setDash(0)
            }}
          >
            ◂ <span className="kbd-in">,</span>
          </DsButton>
          <DsButton
            type="button"
            className="btn ghost"
            onClick={() => {
              setPlaying(false)
              setStep((s) => Math.min(n, s + 1))
              setDash(0)
            }}
          >
            ▸ <span className="kbd-in">.</span>
          </DsButton>
          <label className="stroke-order__speed t-small">
            <span className="muted">Tốc độ</span>
            <select
              value={speed}
              onChange={(e) => setSpeed(e.target.value as 'slow' | 'normal')}
              className="stroke-order__select"
            >
              <option value="slow">Chậm</option>
              <option value="normal">Thường</option>
            </select>
          </label>
        </div>
      ) : (
        <div className="row" style={{ gap: '0.35rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn ghost btn-icon" title="Phát lại (R)" onClick={reset} aria-label="Phát lại">
            ↻
          </button>
        </div>
      )}
    </div>
  )
}

function StrokeSvg({
  record,
  activeIndex,
  dash,
  reducedMotion,
}: {
  record: HanziGraphicsRecord
  activeIndex: number
  dash: number
  reducedMotion: boolean
}) {
  const n = record.strokes.length
  return (
    <svg viewBox={HANZI_GRAPHICS_VIEWBOX} className="stroke-order__svg" role="img" aria-label={`Thứ tự nét ${record.character}`}>
      <g transform="scale(1,-1) translate(0,-900)">
        {record.strokes.map((d, i) => {
          const done = i < activeIndex
          const upcoming = i > activeIndex
          const isActive = !reducedMotion && i === activeIndex && activeIndex < n
          return (
            <path
              key={i}
              d={d}
              className="stroke-order__glyph"
              data-stroke-index={i}
              fill={done ? 'var(--t-1)' : upcoming ? 'var(--bg-3)' : 'var(--bg-2)'}
              stroke={upcoming ? 'var(--line)' : done ? 'none' : 'var(--gold)'}
              strokeWidth={upcoming ? 2 : isActive ? 3 : 0}
              opacity={upcoming ? 0.45 : 1}
            />
          )
        })}
        {activeIndex < n ? (
          <AnimatedMedian
            d={medianPolylineToPath(record.medians[activeIndex] ?? [])}
            total={polylineLength(record.medians[activeIndex] ?? [])}
            dash={reducedMotion ? polylineLength(record.medians[activeIndex] ?? []) : dash}
          />
        ) : null}
      </g>
    </svg>
  )
}

function AnimatedMedian({ d, total, dash }: { d: string; total: number; dash: number }) {
  if (!d || total <= 0) return null
  return (
    <path
      d={d}
      fill="none"
      stroke="var(--gold)"
      strokeWidth={28}
      strokeLinecap="round"
      strokeLinejoin="round"
      pathLength={total}
      strokeDasharray={`${dash} ${total}`}
      className="stroke-order__median"
    />
  )
}