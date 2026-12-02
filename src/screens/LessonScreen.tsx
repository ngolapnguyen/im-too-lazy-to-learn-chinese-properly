import { useEffect, useState } from 'react'
import { getLesson } from '../data/lessons'
import type { LessonWarmup } from '../data/lessons'
import { toneChartExamples } from '../data/toneExamples'
import { sfxMenuMove, sfxSuccess } from '../lib/sfx'
import { useGameStore } from '../store/gameStore'
import { ToneChart } from '../art/diagrams/ToneChart'
import { RadicalComposition } from '../art/diagrams/RadicalComposition'
import { PixelArt } from '../art/pixel/PixelArt'
import { DsButton } from '../ds/Button'
import { SpeakerButton } from '../ds/SpeakerButton'
import { ToneGlyph } from '../ds/ToneGlyph'
import { IconCheck } from '../ds/icons'

export function LessonScreen() {
  const chapterId = useGameStore((s) => s.selectedChapterId)
  const lesson = chapterId ? getLesson(chapterId) : undefined
  const [idx, setIdx] = useState(0)
  const [warmupDone, setWarmupDone] = useState<Record<string, boolean>>({})
  const finishLessonAndStart = useGameStore((s) => s.finishLessonAndStart)
  const setScreen = useGameStore((s) => s.setScreen)
  const slide = lesson?.slides[idx]

  useEffect(() => {
    setIdx(0)
    setWarmupDone({})
  }, [chapterId])

  useEffect(() => {
    if (!slide) return
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (slide.warmup && !warmupDone[slide.warmup.id]) {
        const keys = slide.warmup.acceptKeys.map((k) => k.toLowerCase())
        if (keys.includes(key) || (e.code === 'Space' && keys.includes(' '))) {
          e.preventDefault()
          sfxSuccess()
          setWarmupDone((w) => ({ ...w, [slide.warmup!.id]: true }))
        }
        return
      }
      const canAdvance = !slide.warmup || warmupDone[slide.warmup.id]
      if (e.key === 'Enter' || e.key === 'l' || e.key === 'L' || e.key === 'ArrowRight') {
        e.preventDefault()
        if (!lesson || !canAdvance) return
        if (idx < lesson.slides.length - 1) {
          sfxMenuMove()
          setIdx((i) => i + 1)
        } else {
          finishLessonAndStart()
        }
      }
      if (e.key === 'h' || e.key === 'H' || e.key === 'ArrowLeft') {
        e.preventDefault()
        sfxMenuMove()
        setIdx((i) => Math.max(0, i - 1))
      }
      if (e.key === 'Escape') setScreen('chapter-select')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [slide, idx, lesson, finishLessonAndStart, setScreen, warmupDone])

  if (!lesson || !slide) {
    return <div className="wrap panel" style={{ margin: '2rem auto' }}>Không có bài học.</div>
  }

  const chTitle = lesson.title

  return (
    <div className="screen">
      <header className="hud">
        <div className="wrap wide hud-in">
          <div className="hud-meta">
            <b>{lesson.title}</b>
            <span>{chTitle}</span>
          </div>
          <div className="grow" />
          <DsButton variant="ghost" onClick={() => setScreen('chapter-select')}>
            Bản đồ
          </DsButton>
        </div>
      </header>

      <main className="wrap wide" style={{ paddingTop: '1.5rem', paddingBottom: '2rem', flex: 1 }}>
        <div className="two-col">
          <nav className="stepper" aria-label="Các bước bài học">
            {lesson.slides.map((s, i) => {
              const done = i < idx
              const cur = i === idx
              return (
                <div key={s.id} className={`step ${done ? 'done' : ''} ${cur ? 'cur' : ''}`}>
                  <span className="n">{done ? <IconCheck /> : i + 1}</span>
                  {s.title}
                </div>
              )
            })}
          </nav>

          <div className="stack" style={{ gap: '1rem' }}>
            <div className="npc">
              <PixelArt name="master" className="sprite" />
              <div className="bubble">
                <div className="who">Sư phụ Lý</div>
                <div className="t-body">
                  <strong className="t-h3" style={{ display: 'block', marginBottom: '0.35rem' }}>
                    {slide.title}
                  </strong>
                  {slide.body}
                </div>
              </div>
            </div>

            {slide.showToneChart ? (
              <section className="panel">
                <ToneChart focusIndex={idx === 1 ? 3 : undefined} />
                <table className="tbl lesson" style={{ marginTop: '1rem' }}>
                  <thead>
                    <tr>
                      <th>Thanh</th>
                      <th>Pinyin</th>
                      <th>Đường</th>
                      <th>Hán</th>
                      <th>Nghĩa</th>
                      <th>Ghi chú</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {toneChartExamples.map((row) => (
                      <tr key={row.num}>
                        <td>
                          <span className={`tone-tag t${row.num}`}>{row.num}</span>
                        </td>
                        <td>
                          <span className="t-pinyin">{row.pinyin}</span>
                        </td>
                        <td>
                          <ToneGlyph tone={Number(row.num) as 1 | 2 | 3 | 4 | 5} />
                        </td>
                        <td className="hanzi" style={{ fontSize: '1.75rem' }}>
                          {row.hanzi}
                        </td>
                        <td>{row.meaningVi}</td>
                        <td className="muted t-small">{row.label}</td>
                        <td style={{ textAlign: 'right' }}>
                          <SpeakerButton label={row.pinyin} hanzi={row.hanzi} rawPinyin={row.rawPinyin} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            ) : null}

            {slide.radicalCompose ? (
              <section className="panel">
                <RadicalComposition {...slide.radicalCompose} caption={slide.radicalCompose.caption} />
              </section>
            ) : null}

            {slide.hanzi ? (
              <section className="panel inset row" style={{ gap: '1rem', flexWrap: 'wrap' }}>
                <span className="t-hanzi-m hanzi">{slide.hanzi}</span>
                <span className="t-pinyin">{slide.pinyin}</span>
                <SpeakerButton label={slide.pinyin ?? slide.hanzi} hanzi={slide.hanzi} pinyin={slide.pinyin} />
              </section>
            ) : null}

            {slide.warmup ? <WarmupBlock warmup={slide.warmup} done={!!warmupDone[slide.warmup.id]} /> : null}
          </div>
        </div>
      </main>

      <footer className="dock">
        <div className="wrap wide dock-in">
          <div className="hints">
            <span>
              <kbd className="key inline">H</kbd>lùi
            </span>
            <span>
              <kbd className="key inline">←</kbd>
              <kbd className="key inline">→</kbd>trang
            </span>
            <span>
              <kbd className="key inline">Enter</kbd>tiếp
            </span>
            <span>
              <kbd className="key inline">Esc</kbd>bản đồ
            </span>
          </div>
          <div style={{ flex: 1 }} />
          <DsButton variant="ghost" onClick={() => setIdx((i) => Math.max(0, i - 1))} keyHint="H">
            Quay lại
          </DsButton>
          <DsButton
            variant="primary"
            disabled={!!(slide.warmup && !warmupDone[slide.warmup.id])}
            onClick={() => {
              if (slide.warmup && !warmupDone[slide.warmup.id]) return
              if (idx < lesson.slides.length - 1) setIdx((i) => i + 1)
              else finishLessonAndStart()
            }}
            keyHint="Enter"
          >
            {idx < lesson.slides.length - 1 ? 'Tiếp' : 'Vào ải'}
          </DsButton>
        </div>
      </footer>
    </div>
  )
}

/** Avoid shadowing HTML motion element */
function motion(props: React.PropsWithChildren<{ className?: string; style?: React.CSSProperties }>) {
  return <motion.div {...props}>{props.children}</motion.div>
}
motion.div = function Div(props: React.PropsWithChildren<{ className?: string; style?: React.CSSProperties }>) {
  return <div className={props.className} style={props.style}>{props.children}</div>
}

function WarmupBlock({ warmup, done }: { warmup: LessonWarmup; done: boolean }) {
  return (
    <div className="callout jade t-body" role="status" aria-live="polite">
      <p className="t-cap" style={{ color: 'var(--jade)', marginBottom: '0.35rem' }}>
        Khởi động — không HP
      </p>
      <p>{warmup.prompt}</p>
      {done ? <p style={{ color: 'var(--gold)', marginTop: '0.5rem' }}>✓ {warmup.success}</p> : null}
    </div>
  )
}