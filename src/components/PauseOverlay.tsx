import { useEffect } from 'react'
import { useGameStore } from '../store/gameStore'
import { DsButton } from '../ds/Button'

export function PauseOverlay() {
  const paused = useGameStore((s) => s.paused)
  const resumeFromPause = useGameStore((s) => s.resumeFromPause)
  const setScreen = useGameStore((s) => s.setScreen)
  const closePause = useGameStore((s) => s.closePause)
  const resetCurrentNode = useGameStore((s) => s.resetCurrentNode)

  useEffect(() => {
    if (!paused) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'm' || e.key === 'M') {
        e.preventDefault()
        closePause()
        setScreen('chapter-select')
      }
      if (e.key === 's' || e.key === 'S') {
        e.preventDefault()
        closePause()
        setScreen('settings')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [paused, closePause, setScreen])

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
    <div className="scrim scrim-fixed" role="presentation" data-ui-chrome>
      <div className="modal modal-b" role="dialog" aria-modal="true" aria-label="Tạm dừng">
        <h2 className="t-h2" style={{ marginBottom: '1rem' }}>
          Tạm dừng
        </h2>
        <ul className="menu stack" style={{ listStyle: 'none' }}>
          <li>
            <DsButton variant="primary" className="w-full" onClick={() => resumeFromPause()} keyHint="Enter">
              Tiếp tục
            </DsButton>
          </li>
          <li>
            <DsButton variant="secondary" className="w-full" onClick={() => resetCurrentNode()}>
              Làm lại nút
            </DsButton>
          </li>
          <li>
            <DsButton variant="secondary" className="w-full" onClick={goSettings} keyHint="S">
              Cài đặt
            </DsButton>
          </li>
          <li>
            <DsButton variant="ghost" className="w-full" onClick={goMap} keyHint="M">
              Về bản đồ
            </DsButton>
          </li>
        </ul>
      </div>
    </div>
  )
}