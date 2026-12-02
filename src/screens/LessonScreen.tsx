import { useEffect, useState } from 'react'
import { getLesson } from '../data/lessons'
import type { LessonWarmup } from '../data/lessons'
import { playNodeAudio } from '../lib/audio'
import { sfxMenuMove, sfxSuccess } from '../lib/sfx'
import { useGameStore } from '../store/gameStore'
import { AppChrome } from '../components/layout/AppChrome'
import { PixelButton } from '../components/ui/PixelButton'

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
        if (slide.hanzi) void playNodeAudio({ hanzi: slide.hanzi, pinyin: slide.pinyin })
      }
      if (e.key === 'Escape') setScreen('chapter-select')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [slide, idx, lesson, finishLessonAndStart, setScreen, warmupDone])

  if (!lesson || !slide) {
    return <div className="p-8">Không có bài học.</div>
  }

  return (
    <div className="min-h-full flex flex-col game-bg">
      <AppChrome
        config={{
          back: { label: 'Bản đồ', onClick: () => setScreen('chapter-select') },
          settings: true,
        }}
      />
      <div className="p-6 max-w-2xl mx-auto w-full flex-1">
      <div className="pixel-panel p-6">
        <p className="text-xs text-[var(--pixel-muted)]">
          {lesson.title} · {idx + 1}/{lesson.slides.length}
        </p>
        <h2 className="text-xl text-[var(--pixel-gold)] mt-2 mb-3">{slide.title}</h2>
        <p className="whitespace-pre-wrap leading-relaxed mb-4">{slide.body}</p>
        {slide.toneDiagram ? (
          <pre className="text-sm bg-[#120c1c] p-3 border-4 border-[var(--pixel-border)] mb-4">
            {slide.toneDiagram}
          </pre>
        ) : null}
        {slide.hanzi ? (
          <p className="font-hanzi text-3xl">
            {slide.hanzi} <span className="text-lg">{slide.pinyin}</span>
          </p>
        ) : null}
        {slide.warmup ? (
          <WarmupBlock warmup={slide.warmup} done={!!warmupDone[slide.warmup.id]} />
        ) : null}
        <div className="flex gap-2 mt-6 flex-wrap">
          <PixelButton onClick={() => setIdx((i) => Math.max(0, i - 1))}>← Trước</PixelButton>
          <PixelButton
            variant="accent"
            onClick={() => {
              if (lesson && idx < lesson.slides.length - 1) setIdx((i) => i + 1)
              else finishLessonAndStart()
            }}
          >
            {lesson && idx < lesson.slides.length - 1 ? 'Trang sau' : 'Vào chương →'}
          </PixelButton>
        </div>
        <p className="text-xs text-[var(--pixel-muted)] mt-4">[R] nghe · phím · chuột</p>
      </div>
      </div>
    </div>
  )
}

function WarmupBlock({ warmup, done }: { warmup: LessonWarmup; done: boolean }) {
  return (
    <div className="mt-4 border-4 border-dashed border-[var(--pixel-accent)] p-3 text-sm">
      <p className="text-[var(--pixel-accent)] mb-1">Khởi động (không HP)</p>
      <p>{warmup.prompt}</p>
      {done ? <p className="text-[var(--pixel-success)] mt-2">{warmup.success}</p> : null}
    </div>
  )
}