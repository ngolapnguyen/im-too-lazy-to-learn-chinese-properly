import { useEffect, useState } from 'react'
import { useGameStore } from '../store/gameStore'
import { useSettingsStore } from '../store/settingsStore'
import { MenuIcon } from '../ds/MenuIcons'
import { sfxMenuMove } from '../lib/sfx'

const ITEMS = [
  { icon: 'play', label: 'Tiếp tục', key: 'Esc', action: 'resume' as const },
  { icon: 'redo', label: 'Chơi lại node này', key: 'R', action: 'reset' as const },
  { icon: 'gear', label: 'Cài đặt', key: 'S', action: 'settings' as const },
  { icon: 'map', label: 'Về bản đồ', key: 'M', action: 'map' as const },
]

export function PauseOverlay() {
  const paused = useGameStore((s) => s.paused)
  const resumeFromPause = useGameStore((s) => s.resumeFromPause)
  const setScreen = useGameStore((s) => s.setScreen)
  const closePause = useGameStore((s) => s.closePause)
  const resetCurrentNode = useGameStore((s) => s.resetCurrentNode)
  const timerOn = useSettingsStore((s) => s.timerOn)
  const [menuIndex, setMenuIndex] = useState(0)

  useEffect(() => {
    if (paused) setMenuIndex(0)
  }, [paused])

  useEffect(() => {
    if (!paused) return
    const run = (action: (typeof ITEMS)[number]['action']) => {
      if (action === 'resume') resumeFromPause()
      if (action === 'reset') {
        resetCurrentNode()
        resumeFromPause()
      }
      if (action === 'settings') {
        closePause()
        setScreen('settings')
      }
      if (action === 'map') {
        closePause()
        setScreen('chapter-select')
      }
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'j' || e.key === 'J') {
        e.preventDefault()
        sfxMenuMove()
        setMenuIndex((i) => Math.min(ITEMS.length - 1, i + 1))
      }
      if (e.key === 'ArrowUp' || e.key === 'k' || e.key === 'K') {
        e.preventDefault()
        sfxMenuMove()
        setMenuIndex((i) => Math.max(0, i - 1))
      }
      if (e.key === 'Enter') {
        e.preventDefault()
        run(ITEMS[menuIndex]!.action)
      }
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
      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault()
        resetCurrentNode()
        resumeFromPause()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [paused, closePause, setScreen, menuIndex, resumeFromPause, resetCurrentNode])

  if (!paused) return null

  const runClick = (action: (typeof ITEMS)[number]['action']) => {
    if (action === 'resume') resumeFromPause()
    if (action === 'reset') {
      resetCurrentNode()
      resumeFromPause()
    }
    if (action === 'settings') {
      closePause()
      setScreen('settings')
    }
    if (action === 'map') {
      closePause()
      setScreen('chapter-select')
    }
  }

  return (
    <div className="scrim scrim-fixed" role="dialog" aria-modal="true" aria-labelledby="pause-title" data-ui-chrome>
      <div className="modal">
        <div className="modal-h">
          <MenuIcon name="pause" className="" />
          <h2 id="pause-title" className="t-h2" style={{ flex: 1 }}>
            Tạm dừng
          </h2>
          {timerOn ? (
            <span className="chip sky">
              <MenuIcon name="timer" className="" /> Đồng hồ đã dừng
            </span>
          ) : null}
        </div>
        <div className="modal-b">
          <div className="callout sky t-small">
            Tiến độ node được giữ nguyên. Chơi lại sẽ làm lại từ câu 1 của nút hiện tại.
          </div>
          {ITEMS.map((item, i) => (
            <button
              key={item.label}
              type="button"
              className={`menu-item ${i === menuIndex ? 'is-cur' : ''}`}
              onClick={() => runClick(item.action)}
              onMouseEnter={() => setMenuIndex(i)}
            >
              <MenuIcon name={item.icon} />
              <span className="grow">{item.label}</span>
              <kbd className="key wide">{item.key}</kbd>
            </button>
          ))}
        </div>
        <div className="dock" style={{ position: 'static' }}>
          <div className="dock-in" style={{ padding: '0.5rem 1.5rem' }}>
            <div className="hints">
              <span>
                <kbd className="key inline">↑ ↓</kbd>chọn
              </span>
              <span>
                <kbd className="key inline">Enter</kbd>xác nhận
              </span>
              <span>
                <kbd className="key inline">Esc</kbd>tiếp tục
              </span>
              <span>
                <kbd className="key inline">← →</kbd>xem lại câu (ngoài menu tạm dừng)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}