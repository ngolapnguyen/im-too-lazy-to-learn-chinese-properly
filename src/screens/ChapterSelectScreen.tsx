import { useEffect } from 'react'
import { useGameStore } from '../store/gameStore'
import { useSettingsStore } from '../store/settingsStore'
import { sfxMenuMove } from '../lib/sfx'
import { AppChrome } from '../components/layout/AppChrome'
import { PixelButton } from '../components/ui/PixelButton'

export function ChapterSelectScreen() {
  const chapters = useGameStore((s) => s.chapters)
  const menuIndex = useGameStore((s) => s.menuIndex)
  const menuDown = useGameStore((s) => s.menuDown)
  const setMenuIndex = (i: number) => useGameStore.setState({ menuIndex: i })
  const selectChapter = useGameStore((s) => s.selectChapter)
  const enterLesson = useGameStore((s) => s.enterLesson)
  const startChapter = useGameStore((s) => s.startChapter)
  const setScreen = useGameStore((s) => s.setScreen)
  const completed = useGameStore((s) => s.completedChapters)
  const lessonsSeen = useSettingsStore((s) => s.lessonsSeen)

  const goLesson = (i: number) => {
    const ch = chapters[i]
    if (ch) {
      selectChapter(ch.id)
      enterLesson(ch.id)
    }
  }

  const goPlay = (i: number) => {
    const ch = chapters[i]
    if (ch) {
      selectChapter(ch.id)
      startChapter()
    }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'j' || e.key === 'J') {
        e.preventDefault()
        sfxMenuMove()
        menuDown(1)
      }
      if (e.key === 'ArrowUp' || e.key === 'k' || e.key === 'K') {
        e.preventDefault()
        sfxMenuMove()
        menuDown(-1)
      }
      if (e.key === 'Escape') setScreen('menu')
      if (e.key === 'Enter') {
        e.preventDefault()
        goLesson(menuIndex)
      }
      if (e.key === 'l' || e.key === 'L') goLesson(menuIndex)
      if (e.key === 'p' || e.key === 'P') goPlay(menuIndex)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuIndex, menuDown, chapters, setScreen])

  return (
    <div className="min-h-full flex flex-col game-bg">
      <AppChrome
        config={{
          back: { label: 'Menu', onClick: () => setScreen('menu') },
          settings: true,
        }}
      />
      <div className="p-8 flex flex-col items-center flex-1">
        <h2 className="text-xl text-[var(--pixel-gold)] mb-8">🗺 Chọn màn</h2>
        <StagePath />
        <div className="flex gap-16 items-end mt-8 flex-wrap justify-center">
          {chapters.map((ch, i) => (
            <button
              type="button"
              key={ch.id}
              data-ui-chrome=""
              className="flex flex-col items-center gap-2 bg-transparent border-0 p-0 cursor-pointer"
              onClick={() => {
                setMenuIndex(i)
                goLesson(i)
              }}
              onDoubleClick={() => goPlay(i)}
            >
              <div className={`map-stage ${i === menuIndex ? 'map-stage-active' : ''}`}>
                {i + 1}
              </div>
              <div className="text-xs max-w-28 text-center text-[var(--pixel-fg)]">
                {ch.title}
                {completed.includes(ch.id) ? (
                  <span className="block text-[var(--pixel-success)]">✓</span>
                ) : null}
                {lessonsSeen[ch.id] ? (
                  <span className="block text-[var(--pixel-muted)]">đã học</span>
                ) : null}
              </div>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 justify-center mt-8">
          <PixelButton active onClick={() => goLesson(menuIndex)}>
            Bài học [Enter]
          </PixelButton>
          <PixelButton onClick={() => goPlay(menuIndex)}>Chơi ngay [P]</PixelButton>
        </div>
        <p className="text-xs text-[var(--pixel-muted)] mt-6 max-w-md text-center">
          Click màn hoặc [J/K] · double-click / [P] chơi bỏ qua bài
        </p>
      </div>
    </div>
  )
}

function StagePath() {
  return (
    <svg width="320" height="40" className="text-[var(--pixel-border)]" aria-hidden>
      <path
        d="M 40 20 H 140 M 140 20 L 180 20 M 180 20 H 280"
        stroke="currentColor"
        strokeWidth="6"
        fill="none"
        strokeDasharray="8 8"
      />
      <rect x="36" y="16" width="8" height="8" fill="var(--pixel-gold)" />
      <rect x="176" y="16" width="8" height="8" fill="var(--pixel-gold)" />
    </svg>
  )
}