import { KEY_LAYER_PRIORITY } from '../lib/keymap/router'
import { useKeyLayer } from '../lib/keymap/useKeyLayer'
import { useGameStore } from '../store/gameStore'
import { AppChrome } from '../components/layout/AppChrome'
import { PixelButton } from '../components/ui/PixelButton'

export function ChapterClearScreen() {
  const setScreen = useGameStore((s) => s.setScreen)
  const selectedChapterId = useGameStore((s) => s.selectedChapterId)
  const chapters = useGameStore((s) => s.chapters)
  const ch = chapters.find((c) => c.id === selectedChapterId)

  useKeyLayer(
    'chapter-clear',
    KEY_LAYER_PRIORITY.chapterClear,
    (e) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        setScreen('chapter-select')
        return true
      }
      if (e.key === 'Escape') {
        e.preventDefault()
        setScreen('menu')
        return true
      }
      return false
    },
    true,
  )

  return (
    <div className="min-h-full flex flex-col game-bg">
      <AppChrome config={{ menu: true, settings: true }} />
      <div className="flex flex-col items-center justify-center p-8 flex-1">
        <h2 className="text-3xl text-[var(--pixel-success)] mb-4">CHƯƠNG HOÀN THÀNH</h2>
        <p className="text-xl mb-8">{ch?.title}</p>
        <p className="text-[var(--pixel-muted)] max-w-md text-center mb-8">
          Sai sót đã được thêm vào hàng đợi ôn (sẵn sàng cho FSRS ở milestone sau).
        </p>
        <div className="flex gap-2">
          <PixelButton onClick={() => setScreen('chapter-select')}>Chọn chương</PixelButton>
          <PixelButton onClick={() => setScreen('menu')}>Menu chính</PixelButton>
        </div>
      </div>
    </div>
  )
}