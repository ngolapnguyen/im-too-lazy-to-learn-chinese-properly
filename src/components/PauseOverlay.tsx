import { useGameStore } from '../store/gameStore'
import { PixelButton } from './ui/PixelButton'

export function PauseOverlay() {
  const paused = useGameStore((s) => s.paused)
  const resumeFromPause = useGameStore((s) => s.resumeFromPause)
  const setScreen = useGameStore((s) => s.setScreen)
  const closePause = useGameStore((s) => s.closePause)
  const resetCurrentNode = useGameStore((s) => s.resetCurrentNode)

  if (!paused) return null

  const goMap = () => {
    closePause()
    setScreen('chapter-select')
  }

  const goSettings = () => {
    closePause()
    setScreen('settings')
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75"
      role="dialog"
      aria-modal="true"
      aria-label="Tạm dừng"
      data-ui-chrome=""
    >
      <div className="pixel-panel p-6 max-w-md w-full mx-4 space-y-3">
        <h2 className="text-xl text-[var(--pixel-gold)] text-center mb-4">⏸ Tạm dừng</h2>
        <PixelButton className="w-full" variant="accent" onClick={() => resumeFromPause()}>
          Tiếp tục [Enter]
        </PixelButton>
        <PixelButton
          className="w-full"
          onClick={() => {
            resetCurrentNode()
          }}
        >
          Làm lại nút
        </PixelButton>
        <PixelButton className="w-full" onClick={goSettings}>
          Cài đặt
        </PixelButton>
        <PixelButton className="w-full" onClick={goMap}>
          Về bản đồ chương
        </PixelButton>
        <p className="text-xs text-[var(--pixel-muted)] text-center pt-2">
          Chuột hoặc phím · [Esc]/[P] đóng menu tạm dừng
        </p>
      </div>
    </div>
  )
}