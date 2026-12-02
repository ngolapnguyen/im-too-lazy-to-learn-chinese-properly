import { useEffect } from 'react'
import { useGameStore } from '../store/gameStore'

export function ChapterSelectScreen() {
  const chapters = useGameStore((s) => s.chapters)
  const menuIndex = useGameStore((s) => s.menuIndex)
  const menuDown = useGameStore((s) => s.menuDown)
  const selectChapter = useGameStore((s) => s.selectChapter)
  const startChapter = useGameStore((s) => s.startChapter)
  const setScreen = useGameStore((s) => s.setScreen)
  const completed = useGameStore((s) => s.completedChapters)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'j' || e.key === 'J') {
        e.preventDefault()
        menuDown(1)
      }
      if (e.key === 'ArrowUp' || e.key === 'k' || e.key === 'K') {
        e.preventDefault()
        menuDown(-1)
      }
      if (e.key === 'Escape') {
        e.preventDefault()
        setScreen('menu')
      }
      if (e.key === 'Enter') {
        e.preventDefault()
        const ch = chapters[menuIndex]
        if (ch) {
          selectChapter(ch.id)
          startChapter()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuIndex, menuDown, chapters, selectChapter, startChapter, setScreen])

  return (
    <div className="min-h-full p-8 max-w-2xl mx-auto">
      <h2 className="text-2xl text-[var(--accent)] mb-6">Chọn chương</h2>
      <ul className="space-y-3">
        {chapters.map((ch, i) => (
          <li
            key={ch.id}
            className={`border p-4 ${i === menuIndex ? 'border-[var(--accent)] bg-[#15202b]' : 'border-[var(--border)]'}`}
          >
            <div className="flex justify-between">
              <span className="font-bold">{ch.title}</span>
              {completed.includes(ch.id) ? (
                <span className="text-[var(--success)]">HOÀN THÀNH</span>
              ) : null}
            </div>
            <p className="text-sm text-[var(--muted)] mt-2">{ch.description}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-[var(--muted)]">
        [Enter] vào chương · [Esc] menu · HP 5 · Boss 3 HP
      </p>
    </div>
  )
}