import { useEffect } from 'react'
import { useGameStore } from '../store/gameStore'
import { useSettingsStore } from '../store/settingsStore'
import { sfxMenuMove } from '../lib/sfx'
import { AppChrome } from '../components/layout/AppChrome'
import { PixelButton } from '../components/ui/PixelButton'
import { AcademyShell } from '../components/layout/AcademyShell'
import { isChapterUnlocked } from '../lib/chapterFlow'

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
  const chapterStars = useGameStore((s) => s.chapterStars)
  const lessonsSeen = useSettingsStore((s) => s.lessonsSeen)
  const practiceMode = useSettingsStore((s) => s.practiceMode)

  const pickChapter = (i: number) => {
    const ch = chapters[i]
    if (!ch || !isChapterUnlocked(ch, completed)) return
    setMenuIndex(i)
    selectChapter(ch.id)
  }

  const goLesson = (i: number) => {
    pickChapter(i)
    const ch = chapters[i]
    if (ch) enterLesson(ch.id)
  }

  const goPlay = (i: number) => {
    pickChapter(i)
    const ch = chapters[i]
    if (ch) startChapter()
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
    <AcademyShell theme="mountain">
      <AppChrome
        config={{
          back: { label: 'Menu', onClick: () => setScreen('menu') },
          settings: true,
        }}
      />
      <div className="p-8 flex flex-col items-center flex-1">
        <h2 className="text-xl text-[var(--gold)] mb-2 font-ui">Bản đồ ải</h2>
        <p className="text-xs text-[var(--mist)] font-body mb-6">
          {practiceMode ? 'Chế độ luyện · không mất HP' : 'Chế độ chính'}
        </p>
        <svg
          width="360"
          height="140"
          className="mb-4 max-w-full"
          role="img"
          aria-label="Đường ải nối các chương"
        >
          <path
            d="M 48 90 Q 120 40 180 70 T 312 50"
            className="map-path-line"
            fill="none"
          />
          {chapters.map((ch, i) => {
            const x = 48 + i * 132
            const y = i === 0 ? 90 : i === 1 ? 55 : 70
            return (
              <circle
                key={ch.id}
                cx={x}
                cy={y}
                r={10}
                fill={isChapterUnlocked(ch, completed) ? 'var(--gold)' : 'var(--indigo-light)'}
              />
            )
          })}
        </svg>
        <ol className="font-body text-xs text-[var(--mist)] mb-2 list-none flex gap-4">
          <li>Bài học → Khởi động → Thử thách → Boss</li>
        </ol>
        <div className="flex gap-12 items-end flex-wrap justify-center">
          {chapters.map((ch, i) => {
            const locked = !isChapterUnlocked(ch, completed)
            const stars = chapterStars[ch.id] ?? 0
            return (
              <button
                type="button"
                key={ch.id}
                data-ui-chrome=""
                disabled={locked}
                className={`flex flex-col items-center gap-2 bg-transparent border-0 p-0 ${locked ? 'map-node-locked cursor-not-allowed' : 'cursor-pointer'}`}
                onClick={() => !locked && goLesson(i)}
                onDoubleClick={() => !locked && goPlay(i)}
              >
                <div className={`map-stage ${i === menuIndex ? 'map-stage-active' : ''}`}>
                  {locked ? '🔒' : i + 1}
                </div>
                <div className="text-xs max-w-28 text-center font-body">
                  <span className="block text-[var(--paper)]">{ch.mapLabel}</span>
                  <span className="text-[10px] text-[var(--mist)]">{ch.title}</span>
                  {stars > 0 ? (
                    <span className="block text-[var(--gold)]">
                      {'★'.repeat(stars)}
                      {'☆'.repeat(3 - stars)}
                    </span>
                  ) : null}
                  {lessonsSeen[ch.id] ? (
                    <span className="block text-[var(--jade)]">đã học</span>
                  ) : null}
                </div>
              </button>
            )
          })}
        </div>
        <div className="flex flex-wrap gap-2 justify-center mt-10">
          <PixelButton active onClick={() => goLesson(menuIndex)}>
            Bài học [Enter]
          </PixelButton>
          <PixelButton onClick={() => goPlay(menuIndex)}>Vào ải [P]</PixelButton>
        </div>
      </div>
    </AcademyShell>
  )
}