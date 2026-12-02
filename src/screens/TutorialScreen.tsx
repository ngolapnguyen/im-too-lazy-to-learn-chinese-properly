import { useEffect, useState } from 'react'
import { tutorialSlides } from '../data/lessons'
import { useGameStore } from '../store/gameStore'
import { useSettingsStore } from '../store/settingsStore'
import { sfxMenuMove } from '../lib/sfx'
import { AppChrome } from '../components/layout/AppChrome'
import { PixelButton } from '../components/ui/PixelButton'
import { AcademyShell } from '../components/layout/AcademyShell'
import { TypewriterDialog } from '../art/TypewriterDialog'
import { PronunciationRow } from '../components/ui/PronunciationRow'

export function TutorialScreen() {
  const [idx, setIdx] = useState(0)
  const setScreen = useGameStore((s) => s.setScreen)
  const completeTutorial = useSettingsStore((s) => s.completeTutorial)
  const slide = tutorialSlides[idx]!

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'l' || e.key === 'L' || e.key === 'Enter') {
        e.preventDefault()
        if (idx < tutorialSlides.length - 1) {
          sfxMenuMove()
          setIdx((i) => i + 1)
        } else {
          completeTutorial()
          setScreen('menu')
        }
      }
      if (e.key === 'ArrowLeft' || e.key === 'h' || e.key === 'H') {
        e.preventDefault()
        sfxMenuMove()
        setIdx((i) => Math.max(0, i - 1))
      }
      if (e.key === 'Escape') {
        completeTutorial()
        setScreen('menu')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [idx, setScreen, completeTutorial])

  return (
    <AcademyShell theme="menu">
      <AppChrome config={{ menu: true, settings: true }} />
      <main className="flex flex-col items-center justify-center p-8 flex-1 max-w-xl mx-auto w-full">
        <p className="font-ui text-xs text-[var(--mist)] mb-2 w-full">
          HƯỚNG DẪN {idx + 1}/{tutorialSlides.length}
        </p>
        <TypewriterDialog slideTitle={slide.title} body={slide.body} />
        <div className="pixel-plaque w-full p-6 mt-4">
          {slide.hanzi ? (
            <PronunciationRow hanzi={slide.hanzi} pinyin={slide.pinyin ?? ''} />
          ) : null}
          <p className="font-body text-xs text-[var(--mist)] mt-6">
            [Enter] tiếp · [H] lùi · [Esc] bỏ qua
          </p>
          <div className="flex gap-2 mt-4 flex-wrap">
            <PixelButton onClick={() => setIdx((i) => Math.max(0, i - 1))}>← Trước</PixelButton>
            <PixelButton
              variant="accent"
              onClick={() => {
                if (idx < tutorialSlides.length - 1) setIdx((i) => i + 1)
                else {
                  completeTutorial()
                  setScreen('menu')
                }
              }}
            >
              Tiếp →
            </PixelButton>
          </div>
        </div>
      </main>
    </AcademyShell>
  )
}