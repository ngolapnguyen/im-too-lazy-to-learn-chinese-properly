import { useEffect, useState } from 'react'
import { tutorialSlides } from '../data/lessons'
import { playNodeAudio } from '../lib/audio'
import { sfxMenuMove } from '../lib/sfx'
import { useGameStore } from '../store/gameStore'
import { useSettingsStore } from '../store/settingsStore'
import { AppChrome } from '../components/layout/AppChrome'
import { PixelButton } from '../components/ui/PixelButton'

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
      if (e.key === 'r' || e.key === 'R') {
        if (slide.hanzi) void playNodeAudio({ hanzi: slide.hanzi, pinyin: slide.pinyin })
      }
      if (e.key === 'Escape') {
        completeTutorial()
        setScreen('menu')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [idx, setScreen, completeTutorial, slide])

  return (
    <div className="min-h-full flex flex-col game-bg">
      <AppChrome config={{ menu: true, settings: true }} />
      <TutorialWrap>
      <TutorialPanel>
        <p className="text-[var(--pixel-muted)] text-xs mb-2">
          HƯỚNG DẪN {idx + 1}/{tutorialSlides.length}
        </p>
        <h2 className="text-xl mb-4 text-[var(--pixel-gold)]">{slide.title}</h2>
        <p className="leading-relaxed whitespace-pre-wrap mb-4">{slide.body}</p>
        {slide.hanzi ? (
          <p className="font-hanzi text-2xl mb-2">
            {slide.hanzi} <span className="text-base">{slide.pinyin}</span>
          </p>
        ) : null}
        <p className="text-xs text-[var(--pixel-muted)] mt-6">
          [Enter] / [L] tiếp · [H] lùi · [R] nghe ví dụ · [Esc] bỏ qua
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
      </TutorialPanel>
      </TutorialWrap>
    </div>
  )
}

function TutorialWrap({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 flex-1">{children}</div>
  )
}

function TutorialPanel({ children }: { children: React.ReactNode }) {
  return <div className="pixel-panel max-w-xl w-full p-6">{children}</div>
}