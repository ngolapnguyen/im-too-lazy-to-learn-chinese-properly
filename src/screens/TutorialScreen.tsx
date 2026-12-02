import { useEffect, useState } from 'react'
import { tutorialSlides } from '../data/lessons'
import { defaultFirstChapterId } from '../lib/freshStart'
import { useGameStore } from '../store/gameStore'
import { useSettingsStore } from '../store/settingsStore'
import { sfxMenuMove } from '../lib/sfx'
import { DsButton } from '../ds/Button'
import { SpeakerButton } from '../ds/SpeakerButton'
import { PixelArt } from '../art/pixel/PixelArt'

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
          const ch = defaultFirstChapterId()
          useGameStore.getState().enterLesson(ch)
        }
      }
      if (e.key === 'ArrowLeft' || e.key === 'h' || e.key === 'H') {
        e.preventDefault()
        sfxMenuMove()
        setIdx((i) => Math.max(0, i - 1))
      }
      if (e.key === 'Escape') {
        completeTutorial()
        useGameStore.getState().enterLesson(defaultFirstChapterId())
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [idx, setScreen, completeTutorial])

  return (
    <div className="screen">
      <header className="hud">
        <div className="wrap hud-in">
          <div className="brand px">Hướng dẫn</div>
          <div className="grow" />
          <span className="chip">
            {idx + 1}/{tutorialSlides.length}
          </span>
        </div>
      </header>

      <main className="wrap stack" style={{ flex: 1, padding: '2rem 1.5rem', maxWidth: '36rem', margin: '0 auto' }}>
        <section className="panel">
          <div className="npc" style={{ marginBottom: '1rem' }}>
            <PixelArt name="master" className="sprite" />
            <div className="bubble">
              <div className="who">Sư phụ Lý</div>
              <div className="t-h3" style={{ marginBottom: '0.35rem' }}>
                {slide.title}
              </div>
              <p className="t-body muted">{slide.body}</p>
            </div>
          </div>
          {slide.hanzi ? (
            <div className="row" style={{ flexWrap: 'wrap' }}>
              <span className="t-hanzi-m hanzi">{slide.hanzi}</span>
              <span className="t-pinyin">{slide.pinyin}</span>
              <SpeakerButton hanzi={slide.hanzi} pinyin={slide.pinyin ?? ''} label={slide.pinyin} />
            </div>
          ) : null}
        </section>

        <div className="hints">
          <span>
            <kbd className="key inline">Enter</kbd>tiếp
          </span>
          <span>
            <kbd className="key inline">H</kbd>lùi
          </span>
          <span>
            <kbd className="key inline">Esc</kbd>bỏ qua
          </span>
        </div>
      </main>

      <footer className="dock">
        <div className="wrap dock-in">
          <DsButton variant="ghost" onClick={() => setIdx((i) => Math.max(0, i - 1))} keyHint="H">
            Quay lại
          </DsButton>
          <div className="grow" />
          <DsButton
            variant="primary"
            onClick={() => {
              if (idx < tutorialSlides.length - 1) setIdx((i) => i + 1)
              else {
                completeTutorial()
                useGameStore.getState().enterLesson(defaultFirstChapterId())
              }
            }}
            keyHint="Enter"
          >
            Tiếp
          </DsButton>
        </div>
      </footer>
    </div>
  )
}