import { useEffect, useState } from 'react'
import { KEY_LAYER_PRIORITY } from '../lib/keymap/router'
import { useKeyLayer } from '../lib/keymap/useKeyLayer'
import { hintLinesForContext } from '../lib/keymap/catalog'
import { useGameStore } from '../store/gameStore'
import { useSettingsStore } from '../store/settingsStore'
import { MenuIcon } from '../ds/MenuIcons'
import { sfxMenuMove } from '../lib/sfx'

const ITEMS = [
  { icon: 'play', label: 'Tiếp tục', key: 'Esc', action: 'resume' as const },
  { icon: 'redo', label: 'Chơi lại node này', key: 'N', action: 'reset' as const },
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

  const runAction = (action: (typeof ITEMS)[number]['action']) => {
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

  useKeyLayer(
    'playing.paused',
    KEY_LAYER_PRIORITY.playingPaused,
    (e) => {
      if (!paused) return false
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        sfxMenuMove()
        setMenuIndex((i) => Math.min(ITEMS.length - 1, i + 1))
        return true
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        sfxMenuMove()
        setMenuIndex((i) => Math.max(0, i - 1))
        return true
      }
      if (e.key === 'Enter') {
        e.preventDefault()
        runAction(ITEMS[menuIndex]!.action)
        return true
      }
      if (e.key === 'm' || e.key === 'M') {
        e.preventDefault()
        closePause()
        setScreen('chapter-select')
        return true
      }
      if (e.key === 's' || e.key === 'S') {
        e.preventDefault()
        closePause()
        setScreen('settings')
        return true
      }
      if (e.key === 'n' || e.key === 'N') {
        e.preventDefault()
        resetCurrentNode()
        resumeFromPause()
        return true
      }
      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        e.preventDefault()
        resumeFromPause()
        return true
      }
      return false
    },
    paused,
  )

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
            <div className="hints" data-testid="pause-dock-hints">
              {hintLinesForContext('playing.paused').map((line) => (
                <span key={line}>{line.split('—')[0]?.trim()}</span>
              ))}
              <span className="faint">← → chỉ khi xem lại câu (không tạm dừng)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}