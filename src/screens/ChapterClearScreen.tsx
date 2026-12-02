import { useEffect } from 'react'
import { useGameStore } from '../store/gameStore'

export function ChapterClearScreen() {
  const setScreen = useGameStore((s) => s.setScreen)
  const selectedChapterId = useGameStore((s) => s.selectedChapterId)
  const chapters = useGameStore((s) => s.chapters)
  const ch = chapters.find((c) => c.id === selectedChapterId)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter') setScreen('chapter-select')
      if (e.key === 'Escape') setScreen('menu')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setScreen])

  return (
    <div className="min-h-full flex flex-col items-center justify-center p-8">
      <h2 className="text-3xl text-[var(--success)] mb-4">CHƯƠNG HOÀN THÀNH</h2>
      <p className="text-xl mb-8">{ch?.title}</p>
      <p className="text-[var(--muted)] max-w-md text-center mb-8">
        Sai sót đã được thêm vào hàng đợi ôn (sẵn sàng cho FSRS ở milestone sau).
      </p>
      <p className="text-sm text-[var(--muted)]">[Enter] chọn chương · [Esc] menu</p>
    </div>
  )
}