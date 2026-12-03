import { useEffect, useRef, useState } from 'react'
import { getLesson } from '../data/lessons'
import type { LessonWarmup } from '../data/lessons'
import { toneChartExamples } from '../data/toneExamples'
import { sfxMenuMove, sfxSuccess } from '../lib/sfx'
import { useGameStore } from '../store/gameStore'
import { useSettingsStore } from '../store/settingsStore'
import { ToneChart } from '../art/diagrams/ToneChart'
import { RadicalComposition } from '../art/diagrams/RadicalComposition'
import { PixelArt } from '../art/pixel/PixelArt'
import { DsButton } from '../ds/Button'
import { SpeakerButton } from '../ds/SpeakerButton'
import { ToneGlyph } from '../ds/ToneGlyph'
import { IconCheck } from '../ds/icons'
import { HskLexiconRow } from '../ds/HskLexiconRow'
import { StrokeOrder } from '../components/StrokeOrder'
import { LessonMinimalPairSection } from '../components/LessonMinimalPairSection'
import { LessonRadicalDeck } from '../components/LessonRadicalDeck'
import { LessonVocabDeck } from '../components/LessonVocabDeck'
import { LessonGrammarCard } from '../components/LessonGrammarCard'
import { LessonConceptDeck } from '../components/LessonConceptDeck'
import { shouldShowLegacyVocabRow, shouldShowSlideLexiconPanel } from '../lib/lessonSlideLayout'
import { hydrateLessonDrills } from '../lib/lessonDrills'
import { LessonUnavailableFallback } from '../components/LessonUnavailableFallback'
import { isDeferredHskChapterId } from '../lib/saveRepair'
import { hintLinesForContext } from '../lib/keymap/catalog'
import { KEY_LAYER_PRIORITY } from '../lib/keymap/router'
import { useKeyLayer } from '../lib/keymap/useKeyLayer'

export function LessonScreen() {
  const chapterId = useGameStore((s) => s.selectedChapterId)
  const curriculumReady = useGameStore((s) => s.curriculumReady)
  const lesson = chapterId ? getLesson(chapterId) : undefined
  const lessonSlideProgress = useSettingsStore((s) => s.lessonSlideProgress)
  const rawSaved =
    chapterId && lessonSlideProgress[chapterId] != null && lessonSlideProgress[chapterId] >= 0
      ? lessonSlideProgress[chapterId]!
      : 0
  const resumeIdx =
    lesson && lesson.slides.length > 0
      ? Math.max(0, Math.min(rawSaved, lesson.slides.length - 1))
      : rawSaved
  const [idx, setIdx] = useState(resumeIdx)
  const [warmupDone, setWarmupDone] = useState<Record<string, boolean>>({})
  const [conceptDeckDone, setConceptDeckDone] = useState<Record<string, boolean>>({})
  const [radicalDeckDone, setRadicalDeckDone] = useState<Record<string, boolean>>({})
  const finishLessonAndStart = useGameStore((s) => s.finishLessonAndStart)
  const setScreen = useGameStore((s) => s.setScreen)
  const markLessonSlideProgress = useSettingsStore((s) => s.markLessonSlideProgress)
  const slide = lesson?.slides[idx]
  const pairDrills = slide?.minimalPairDrills ? hydrateLessonDrills(slide.minimalPairDrills) : null
  const toneRowRefs = useRef<(HTMLTableRowElement | null)[]>([])

  useEffect(() => {
    const savedRaw =
      chapterId && lessonSlideProgress[chapterId] != null && lessonSlideProgress[chapterId] >= 0
        ? lessonSlideProgress[chapterId]!
        : 0
    const saved =
      lesson && lesson.slides.length > 0
        ? Math.max(0, Math.min(savedRaw, lesson.slides.length - 1))
        : savedRaw
    setIdx(saved)
    setWarmupDone({})
    setConceptDeckDone({})
    setRadicalDeckDone({})
  }, [chapterId, lessonSlideProgress, lesson])

  useEffect(() => {
    if (!lesson?.slides.length) return
    if (idx > lesson.slides.length - 1) {
      setIdx(lesson.slides.length - 1)
    }
  }, [idx, lesson])

  useEffect(() => {
    if (chapterId) markLessonSlideProgress(chapterId, idx)
  }, [chapterId, idx, markLessonSlideProgress])

  const conceptOk = !slide?.conceptDeck || slide?.radicalDeck || !slide || !!conceptDeckDone[slide.id]
  const deckOk = !slide?.radicalDeck || !slide || radicalDeckDone[slide.radicalDeck.id]
  const canAdvanceSlide =
    slide &&
    lesson &&
    (!slide.warmup || warmupDone[slide.warmup.id]) &&
    conceptOk &&
    deckOk

  useKeyLayer(
    'lesson.slide',
    KEY_LAYER_PRIORITY.lessonSlide,
    (e) => {
      if (!slide || !lesson) return false
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (slide.warmup && !warmupDone[slide.warmup.id]) {
        const keys = slide.warmup.acceptKeys.map((k) => k.toLowerCase())
        if (keys.includes(key) || (e.code === 'Space' && keys.includes(' '))) {
          e.preventDefault()
          sfxSuccess()
          setWarmupDone((w) => ({ ...w, [slide.warmup!.id]: true }))
          return true
        }
        return false
      }
      if (e.key === 'Escape') {
        e.preventDefault()
        setScreen('chapter-select')
        return true
      }
      if (e.key === '[' || e.key === 'PageUp') {
        e.preventDefault()
        sfxMenuMove()
        setIdx((i) => Math.max(0, i - 1))
        return true
      }
      if (e.key === ']' || e.key === 'PageDown') {
        e.preventDefault()
        if (!canAdvanceSlide) return true
        if (idx < lesson.slides.length - 1) {
          sfxMenuMove()
          setIdx((i) => i + 1)
        } else {
          finishLessonAndStart()
        }
        return true
      }
      if (e.key === 'Enter' && canAdvanceSlide) {
        e.preventDefault()
        if (idx < lesson.slides.length - 1) {
          sfxMenuMove()
          setIdx((i) => i + 1)
        } else {
          finishLessonAndStart()
        }
        return true
      }
      return false
    },
    Boolean(slide && lesson),
  )

  if (!chapterId) {
    return <LessonUnavailableFallback chapterId={null} reason="missing-lesson" />
  }
  if (!lesson) {
    const loading = isDeferredHskChapterId(chapterId) && !curriculumReady
    return (
      <LessonUnavailableFallback
        chapterId={chapterId}
        reason={loading ? 'loading' : 'missing-lesson'}
        loading={loading}
      />
    )
  }
  if (!slide) {
    return <LessonUnavailableFallback chapterId={chapterId} reason="slide-range" />
  }

  const chTitle = lesson.title

  return (
    <div className="screen is-fluid">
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

      <main className="wrap wide lesson-main" style={{ paddingTop: '1.5rem', flex: 1 }}>
        <div className="two-col">
          <nav className="stepper" aria-label="Các bước bài học">
            {lesson.slides.map((s, i) => {
              const done = i < idx
              const cur = i === idx
              return (
                <button
                  key={s.id}
                  type="button"
                  className={`step ${done ? 'done' : ''} ${cur ? 'cur' : ''}`}
                  style={{ width: '100%', textAlign: 'left', border: 'none', background: 'transparent', cursor: 'pointer', font: 'inherit', color: 'inherit' }}
                  onClick={() => {
                    const canLeaveRadical =
                      !lesson.slides[idx]?.radicalDeck ||
                      radicalDeckDone[lesson.slides[idx]!.radicalDeck!.id]
                    if (lesson.slides[idx]?.radicalDeck && !canLeaveRadical && i > idx) return
                    sfxMenuMove()
                    setIdx(i)
                  }}
                >
                  <span className="n">{done ? <IconCheck /> : i + 1}</span>
                  {s.title}
                </button>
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
                  {slide.vocabDeck || slide.grammarReveal || slide.conceptDeck ? (
                    <p className="t-small faint" style={{ whiteSpace: 'pre-line' }}>
                      {slide.body}
                    </p>
                  ) : (
                    <span style={{ whiteSpace: 'pre-line' }}>{slide.body}</span>
                  )}
                </div>
              </div>
            </div>

            {slide.vocabDeck ? (
              <LessonVocabDeck words={slide.vocabDeck.words} title={slide.title} />
            ) : null}

            {slide.grammarReveal ? <LessonGrammarCard grammar={slide.grammarReveal} /> : null}

            {slide.conceptDeck && !slide.radicalDeck ? (
              <LessonConceptDeck
                cards={slide.conceptDeck.cards}
                title={slide.title}
                onDeckComplete={() => setConceptDeckDone((d) => ({ ...d, [slide.id]: true }))}
              />
            ) : null}

            {shouldShowSlideLexiconPanel(slide) && slide.hanzi ? (
              <section className="panel" data-testid="hsk-lexicon-panel">
                <HskLexiconRow
                  hanzi={slide.hanzi}
                  pinyin={slide.pinyin}
                  meaningVi={slide.meaningVi}
                  hanViet={slide.hanViet}
                  mnemonic={slide.mnemonic}
                  strokeHint={slide.strokeHint}
                />
              </section>
            ) : null}

            {slide.showToneChart ? (
              <>
                <section className="panel">
                  <ToneChart
                    focusIndex={idx === 1 ? 3 : undefined}
                    onToneKey={(n) => {
                      const row = toneRowRefs.current[n - 1]
                      row?.querySelector<HTMLButtonElement>('.spk')?.click()
                    }}
                  />
                </section>
                <section className="panel">
                  <div className="panel-title">
                    <h2 className="t-h2" style={{ margin: 0 }}>
                      Nghe thử cùng âm “ma”
                    </h2>
                  </div>
                  <table className="tbl lesson" data-testid="tone-vocab-table">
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
                      {toneChartExamples.map((row, i) => (
                        <tr
                          key={row.num}
                          ref={(el) => {
                            toneRowRefs.current[i] = el
                          }}
                        >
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
                            <SpeakerButton
                              size="sm"
                              label={row.pinyin}
                              hanzi={row.hanzi}
                              rawPinyin={row.rawPinyin}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="t-small faint" style={{ marginTop: '1rem' }}>
                    Gõ số <span className="mono">1</span>–<span className="mono">5</span> để nghe mẫu
                    tương ứng.
                  </p>
                </section>
              </>
            ) : null}

            {slide.radicalDeck ? (
                <LessonRadicalDeck
                  deck={slide.radicalDeck}
                  slideTitle={slide.title}
                  onComplete={() => {
                    const deckId = slide.radicalDeck!.id
                    setRadicalDeckDone((r) => ({ ...r, [deckId]: true }))
                    if (lesson && idx < lesson.slides.length - 1) {
                      sfxMenuMove()
                      setIdx((i) => i + 1)
                    }
                  }}
                />
            ) : null}

            {pairDrills?.length ? (
              <section className="panel">
                <LessonMinimalPairSection drills={pairDrills} />
              </section>
            ) : null}

            {slide.radicalCompose ? (
              <section className="panel">
                <RadicalComposition {...slide.radicalCompose} caption={slide.radicalCompose.caption} />
              </section>
            ) : null}

            {slide.strokeGallery ? (
              <section className="panel stack" style={{ gap: '1.25rem' }}>
                <h3 className="t-h3" style={{ margin: 0 }}>
                  Vẽ từng nét
                </h3>
                {slide.strokeOrderHanzi ? (
                  <StrokeOrder
                    hanzi={slide.strokeOrderHanzi}
                    labelVi="Luyện nét — dùng , . để từng bước"
                    keyboardEnabled
                  />
                ) : null}
                <p className="t-small faint">
                  Điều khiển: <kbd className="key inline">R</kbd> phát lại · <kbd className="key inline">Space</kbd>{' '}
                  tạm dừng · <kbd className="key inline">,</kbd>
                  <kbd className="key inline">.</kbd> lùi/tiến nét (không dùng ←→ trang).
                </p>
                <div>
                  <p className="t-cap faint" style={{ marginBottom: '0.5rem' }}>
                    Nét cơ bản
                  </p>
                  <div className="stroke-order-gallery stroke-order-gallery--basics">
                    {slide.strokeGallery.basics.map((b) => (
                      <StrokeOrder key={b.hanzi} hanzi={b.hanzi} labelVi={b.labelVi} compact />
                    ))}
                  </div>
                </div>
                <div>
                  <p className="t-cap faint" style={{ marginBottom: '0.5rem' }}>
                    Ví dụ quy tắc
                  </p>
                  <div className="stroke-order-gallery">
                    {slide.strokeGallery.examples.map((ex) => (
                      <StrokeOrder key={ex.hanzi} hanzi={ex.hanzi} labelVi={ex.captionVi} compact />
                    ))}
                  </div>
                </div>
              </section>
            ) : null}

            {slide.strokeOrderHanzi && !slide.strokeGallery ? (
              <section className="panel">
                <StrokeOrder hanzi={slide.strokeOrderHanzi} />
              </section>
            ) : null}

            {shouldShowLegacyVocabRow(slide) ? (
              <section className="panel inset vocab-stack" data-testid="legacy-vocab-row">
                {slide.strokeOrderHanzi && slide.strokeGallery ? (
                  <StrokeOrder
                    hanzi={slide.strokeOrderHanzi}
                    labelVi={slide.pinyin ? `« ${slide.pinyin} »` : undefined}
                    keyboardEnabled
                  />
                ) : null}
                <div className="vocab-row">
                  <span className="vocab-hanzi hanzi t-hanzi-m" lang="zh-Hans">
                    {slide.hanzi}
                  </span>
                  <span className="vocab-pinyin t-pinyin">{slide.pinyin}</span>
                  <span className="vocab-meaning" />
                  <div className="vocab-spk">
                    <SpeakerButton
                      label={slide.pinyin ?? slide.hanzi}
                      hanzi={slide.hanzi}
                      pinyin={slide.pinyin}
                    />
                  </div>
                </div>
              </section>
            ) : null}

            {slide.warmup ? <WarmupBlock warmup={slide.warmup} done={!!warmupDone[slide.warmup.id]} /> : null}
          </div>
        </div>
      </main>

      <footer className="dock">
        <div className="wrap wide dock-in">
          <div className="hints" data-testid="lesson-dock-hints">
            {hintLinesForContext('lesson.slide').map((line) => (
              <span key={line}>{line.split('—')[0]?.trim()}</span>
            ))}
          </div>
          <div style={{ flex: 1 }} />
          <DsButton variant="ghost" onClick={() => setIdx((i) => Math.max(0, i - 1))}>
            Quay lại
          </DsButton>
          <DsButton
            variant="primary"
            disabled={
              !!(slide.warmup && !warmupDone[slide.warmup.id]) ||
              !!(slide.conceptDeck && !slide.radicalDeck && !conceptDeckDone[slide.id]) ||
              !!(slide.radicalDeck && !radicalDeckDone[slide.radicalDeck.id])
            }
            onClick={() => {
              if (slide.warmup && !warmupDone[slide.warmup.id]) return
              if (slide.conceptDeck && !slide.radicalDeck && !conceptDeckDone[slide.id]) return
              if (slide.radicalDeck && !radicalDeckDone[slide.radicalDeck.id]) return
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