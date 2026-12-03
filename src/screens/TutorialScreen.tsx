import { useState } from 'react'
import { KEY_LAYER_PRIORITY } from '../lib/keymap/router'
import { useKeyLayer } from '../lib/keymap/useKeyLayer'
import { hintLinesForContext } from '../lib/keymap/catalog'
import { KeymapHelpPanel } from '../components/KeymapHelpPanel'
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
  const completeTutorial = useSettingsStore((s) => s.completeTutorial)
  const slide = tutorialSlides[idx]!

  const goNext = () => {
    if (idx < tutorialSlides.length - 1) {
      sfxMenuMove()
      setIdx((i) => i + 1)
    } else {
      completeTutorial()
      useGameStore.getState().enterLesson(defaultFirstChapterId())
    }
  }

  useKeyLayer(
    'tutorial',
    KEY_LAYER_PRIORITY.tutorial,
    (e) => {
      if (e.key === 'ArrowRight' || e.key === ']' || e.key === 'PageDown') {
        e.preventDefault()
        goNext()
        return true
      }
      if (e.key === 'Enter') {
        e.preventDefault()
        goNext()
        return true
      }
      if (e.key === 'ArrowLeft' || e.key === '[' || e.key === 'PageUp') {
        e.preventDefault()
        sfxMenuMove()
        setIdx((i) => Math.max(0, i - 1))
        return true
      }
      if (e.key === 'Escape') {
        e.preventDefault()
        completeTutorial()
        useGameStore.getState().enterLesson(defaultFirstChapterId())
        return true
      }
      return false
    },
    true,
  )

  return (
    <div className="screen learning-shell">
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

        <div className="hints" data-testid="tutorial-dock-hints">
          {hintLinesForContext('tutorial').map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
        {idx >= tutorialSlides.length - 1 ? (
          <KeymapHelpPanel />
        ) : null}
      </main>

      <footer className="dock">
        <div className="wrap dock-in">
          <DsButton variant="ghost" onClick={() => setIdx((i) => Math.max(0, i - 1))}>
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