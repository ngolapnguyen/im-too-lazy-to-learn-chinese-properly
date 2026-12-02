import { useEffect, useState } from 'react'
import { getLesson } from '../data/lessons'
import type { LessonWarmup } from '../data/lessons'
import { sfxMenuMove, sfxSuccess } from '../lib/sfx'
import { useGameStore } from '../store/gameStore'
import { AppChrome } from '../components/layout/AppChrome'
import { PixelButton } from '../components/ui/PixelButton'
import { AcademyShell } from '../components/layout/AcademyShell'
import { themeForChapter } from '../art/SceneBackground'
import { TypewriterDialog } from '../art/TypewriterDialog'
import { ScrollTalisman } from '../art/ScrollTalisman'
import { ToneChart } from '../art/diagrams/ToneChart'
import { RadicalComposition } from '../art/diagrams/RadicalComposition'
import { PronunciationRow } from '../components/ui/PronunciationRow'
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
        if (slide.warmup.acceptKeys.includes(key)) {
          e.preventDefault()
          sfxSuccess()
          setWarmupDone((w) => ({ ...w, [slide.warmup!.id]: true }))
        }
        return
      }
      if (e.key === 'Enter' || e.key === 'l' || e.key === 'L') {
        e.preventDefault()
        if (!lesson) return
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
      if (e.key === 'r' || e.key === 'R') {
        if (slide.hanzi) {
          document.querySelector<HTMLButtonElement>('.lesson-pronunciation .speak-btn')?.click()
        }
      }
      if (e.key === 'Escape') setScreen('chapter-select')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [slide, idx, lesson, finishLessonAndStart, setScreen, warmupDone])

  if (!lesson || !slide) {
    return <div className="p-8 font-body">Không có bài học.</div>
  }

  return (
    <AcademyShell theme={themeForChapter(chapterId)}>
      <AppChrome
        config={{
          back: { label: 'Bản đồ', onClick: () => setScreen('chapter-select') },
          settings: true,
        }}
      />
      <main className="p-6 max-w-2xl mx-auto w-full flex-1" aria-labelledby="lesson-heading">
        <h1 id="lesson-heading" className="sr-only">
          {lesson.title}
        </h1>
        <TypewriterDialog slideTitle={slide.title} npcLine={lesson.title} body={slide.body} />
        <div className="pixel-plaque p-4 mt-4">
          {slide.showToneChart ? <ToneChart /> : null}
          {slide.radicalCompose ? (
            <RadicalComposition {...slide.radicalCompose} caption={slide.radicalCompose.caption} />
          ) : null}
          {slide.hanzi ? (
            <div className="lesson-pronunciation mt-4">
              <ScrollTalisman hanzi={slide.hanzi} pinyin={slide.pinyin}>
                <PronunciationRow hanzi={slide.hanzi} pinyin={slide.pinyin ?? ''} meaningVi="Nghe mẫu" />
              </ScrollTalisman>
            </div>
          ) : null}
          {slide.id === 'ch1-s4' ? (
            <ul className="mt-4 space-y-2 font-body text-sm">
              <li className="flex flex-wrap items-center gap-2">
                <PronunciationRow hanzi="吃" pinyin="chī" meaningVi="ăn" compact />
              </li>
              <li className="flex flex-wrap items-center gap-2">
                <PronunciationRow hanzi="词" pinyin="cí" meaningVi="từ" compact />
              </li>
              <li className="flex flex-wrap items-center gap-2">
                <PronunciationRow hanzi="是" pinyin="shì" meaningVi="là" compact />
              </li>
              <li className="flex flex-wrap items-center gap-2">
                <PronunciationRow hanzi="四" pinyin="sì" meaningVi="bốn" compact />
              </li>
            </ul>
          ) : null}
          {slide.warmup ? (
            <WarmupBlock warmup={slide.warmup} done={!!warmupDone[slide.warmup.id]} />
          ) : null}
          <p className="font-body text-sm text-[var(--mist)] mt-4" aria-live="polite">
            Trang {idx + 1}/{lesson.slides.length}
          </p>
          <div className="flex gap-2 mt-4 flex-wrap" role="navigation" aria-label="Điều hướng bài học">
            <PixelButton onClick={() => setIdx((i) => Math.max(0, i - 1))}>← Trước [H]</PixelButton>
            <PixelButton
              variant="accent"
              onClick={() => {
                if (idx < lesson.slides.length - 1) setIdx((i) => i + 1)
                else finishLessonAndStart()
              }}
            >
              {idx < lesson.slides.length - 1 ? 'Trang sau [Enter]' : 'Vào ải →'}
            </PixelButton>
          </div>
          <p className="font-body text-xs text-[var(--mist)] mt-3">
            [Enter] tiếp · [H] lùi · [R] nghe mẫu · [1–5] nghe thanh (trang thanh điệu) · [Esc] bản đồ
          </p>
        </div>
      </main>
    </AcademyShell>
  )
}

function WarmupBlock({ warmup, done }: { warmup: LessonWarmup; done: boolean }) {
  return (
    <div
      className="mt-4 border-4 border-dashed border-[var(--jade)] p-3 font-body text-base"
      role="status"
      aria-live="polite"
    >
      <p className="text-[var(--jade)] mb-1 font-ui text-sm">Khởi động — không HP</p>
      <p>{warmup.prompt}</p>
      {done ? (
        <p className="text-[var(--gold)] mt-2">
          <span aria-hidden>✓ </span>
          {warmup.success}
        </p>
      ) : null}
    </div>
  )
}