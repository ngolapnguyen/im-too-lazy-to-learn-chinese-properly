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
  const [strokeGalleryTab, setStrokeGalleryTab] = useState<'practice' | 'basics' | 'rules'>('practice')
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
  }, [chapterId, lessonSlideProgress, lesson])

  useEffect(() => {
    setWarmupDone({})
    setConceptDeckDone({})
    setRadicalDeckDone({})
    setStrokeGalleryTab('practice')
  }, [chapterId, idx])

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
  const showPostConceptPanels =
    !slide?.conceptDeck || slide.radicalDeck || (slide && !!conceptDeckDone[slide.id])
  const hideFinishedConceptDeck = Boolean(
    slide?.conceptDeck &&
      slide &&
      !!conceptDeckDone[slide.id] &&
      (slide.showToneChart || slide.radicalCompose || slide.strokeOrderHanzi || slide.strokeGallery),
  )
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
  const compactMentor = Boolean(
    slide.radicalDeck ||
      slide.strokeGallery ||
      slide.showToneChart ||
      slide.vocabDeck ||
      slide.conceptDeck ||
      slide.minimalPairDrills?.length,
  )

  return (
    <div className="screen is-fluid learning-shell lesson-shell">
      <header className="hud hud--tight">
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

      <main className="wrap wide lesson-main">
        <div className="two-col lesson-layout">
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

          <div className="lesson-stage" data-testid="lesson-stage">
            <div className={`npc ${compactMentor ? 'npc--lesson-compact' : ''}`}>
              <PixelArt name="master" className="sprite" />
              <div className="bubble">
                <div className="who">Sư phụ Lý</div>
                <div className="t-body">
                  <strong
                    className={compactMentor ? 'lesson-mentor-title' : 't-h3'}
                    style={compactMentor ? undefined : { display: 'block', marginBottom: '0.35rem' }}
                  >
                    {slide.title}
                  </strong>
                  <span className="lesson-mentor-body">
                    {slide.vocabDeck || slide.grammarReveal || slide.conceptDeck ? (
                      <p className="t-small faint" style={{ whiteSpace: 'pre-line', margin: compactMentor ? 0 : undefined }}>
                        {slide.body}
                      </p>
                    ) : (
                      <span style={{ whiteSpace: 'pre-line' }}>{slide.body}</span>
                    )}
                  </span>
                </div>
              </div>
            </div>

            <div className="lesson-stage__body">
            {slide.vocabDeck ? (
              <LessonVocabDeck words={slide.vocabDeck.words} title={slide.title} />
            ) : null}

            {slide.grammarReveal ? <LessonGrammarCard grammar={slide.grammarReveal} /> : null}

            {slide.conceptDeck && !slide.radicalDeck && !hideFinishedConceptDeck ? (
              <LessonConceptDeck
                cards={slide.conceptDeck.cards}
                title={slide.title}
                deckLayerId={`lesson.concept-deck.${slide.id}`}
                deckFinished={!!conceptDeckDone[slide.id]}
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

            {slide.showToneChart && showPostConceptPanels ? (
              <div className="stack lesson-stack-compact tone-lesson-compact">
                <section className="panel" style={{ flex: '0 0 auto' }}>
                  <ToneChart
                    focusIndex={idx === 1 ? 3 : undefined}
                    onToneKey={(n) => {
                      const row = toneRowRefs.current[n - 1]
                      row?.querySelector<HTMLButtonElement>('.spk')?.click()
                    }}
                  />
                </section>
                <section className="panel" style={{ flex: '1 1 auto', minHeight: 0, overflow: 'hidden' }}>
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
                        <th className="tone-col-note">Ghi chú</th>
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
                          <td className="muted t-small tone-col-note">{row.label}</td>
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
              </div>
            ) : null}

            {slide.radicalDeck ? (
                <LessonRadicalDeck
                  deck={slide.radicalDeck}
                  deckLayerId={`lesson.radical-deck.${slide.id}`}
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

            {slide.radicalCompose && showPostConceptPanels ? (
              <section className="panel" data-testid="radical-compose-panel">
                <RadicalComposition {...slide.radicalCompose} caption={slide.radicalCompose.caption} />
              </section>
            ) : null}

            {slide.strokeGallery ? (
              <section className="panel stack lesson-stack-compact" style={{ gap: '0.5rem' }}>
                <div className="lesson-inline-tabs" role="tablist">
                  {(
                    [
                      ['practice', 'Luyện nét'],
                      ['basics', 'Nét cơ bản'],
                      ['rules', 'Ví dụ quy tắc'],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={strokeGalleryTab === id}
                      className={`seg-row ${strokeGalleryTab === id ? 'sel' : ''}`}
                      onClick={() => setStrokeGalleryTab(id)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                {strokeGalleryTab === 'practice' && slide.strokeOrderHanzi ? (
                  <>
                    <StrokeOrder
                      hanzi={slide.strokeOrderHanzi}
                      labelVi="Luyện nét — , ."
                      keyboardEnabled
                      fitLesson
                      className="stroke-order--radical-inline"
                    />
                    <p className="t-small faint" style={{ margin: 0 }}>
                      <kbd className="key inline">R</kbd> phát lại · <kbd className="key inline">Space</kbd> ·{' '}
                      <kbd className="key inline">,</kbd>/<kbd className="key inline">.</kbd>
                    </p>
                  </>
                ) : null}
                {strokeGalleryTab === 'basics' ? (
                  <div className="stroke-order-gallery stroke-order-gallery--basics">
                    {slide.strokeGallery.basics.map((b) => (
                      <StrokeOrder key={b.hanzi} hanzi={b.hanzi} labelVi={b.labelVi} compact />
                    ))}
                  </div>
                ) : null}
                {strokeGalleryTab === 'rules' ? (
                  <div className="stroke-order-gallery">
                    {slide.strokeGallery.examples.map((ex) => (
                      <StrokeOrder key={ex.hanzi} hanzi={ex.hanzi} labelVi={ex.captionVi} compact />
                    ))}
                  </div>
                ) : null}
              </section>
            ) : null}

            {slide.strokeOrderHanzi && !slide.strokeGallery && showPostConceptPanels ? (
              <section className="panel" data-testid="stroke-order-panel">
                <StrokeOrder
                  hanzi={slide.strokeOrderHanzi}
                  fitLesson
                  keyboardEnabled
                  className="stroke-order--radical-inline"
                />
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
        </div>
      </main>

      <footer className="dock dock--tight">
        <div className="wrap wide dock-in">
          <div className="hints" data-testid="lesson-dock-hints">
            {idx >= lesson.slides.length - 1 && canAdvanceSlide ? (
              <span data-testid="lesson-dock-enter-arena-hint">Enter — Vào ải</span>
            ) : (
              hintLinesForContext('lesson.slide').map((line) => (
                <span key={line}>{line.split('—')[0]?.trim()}</span>
              ))
            )}
          </div>
          <div style={{ flex: 1 }} />
          <DsButton variant="ghost" data-testid="lesson-dock-back" onClick={() => setIdx((i) => Math.max(0, i - 1))}>
            Quay lại
          </DsButton>
          <DsButton
            variant="primary"
            data-testid="lesson-dock-next"
            title={
              slide.conceptDeck && !slide.radicalDeck && !conceptDeckDone[slide.id]
                ? 'Xong hết thẻ concept (→ / Enter) trước khi sang slide'
                : slide.radicalDeck && !radicalDeckDone[slide.radicalDeck.id]
                  ? 'Hoàn tất bộ thủ / quiz trước'
                  : slide.warmup && !warmupDone[slide.warmup.id]
                    ? `Khởi động: gõ ${slide.warmup.acceptKeys.join(', ')}`
                    : undefined
            }
            disabled={!canAdvanceSlide}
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
    <div className="callout jade t-body" role="status" aria-live="polite" data-testid="lesson-warmup">
      <p className="t-cap" style={{ color: 'var(--jade)', marginBottom: '0.35rem' }}>
        Khởi động — không HP
      </p>
      <p>{warmup.prompt}</p>
      {done ? <p style={{ color: 'var(--gold)', marginTop: '0.5rem' }}>✓ {warmup.success}</p> : null}
    </div>
  )
}