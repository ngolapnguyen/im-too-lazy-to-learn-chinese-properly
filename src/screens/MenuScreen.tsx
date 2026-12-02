import { useEffect } from 'react'
import { useGameStore } from '../store/gameStore'
import { useSettingsStore } from '../store/settingsStore'
import { sfxMenuMove } from '../lib/sfx'
import { startBgm, stopBgm } from '../lib/bgm'
export function MenuScreen() {
  const menuIndex = useGameStore((s) => s.menuIndex)
  const setScreen = useGameStore((s) => s.setScreen)
  const menuDown = useGameStore((s) => s.menuDown)
  const setMenuIndex = (i: number) => useGameStore.setState({ menuIndex: i })
  const setShortcutMode = useGameStore((s) => s.setShortcutMode)
  const patch = useSettingsStore((s) => s.patch)

  const items = [
    {
      label: 'Chơi',
      sub: 'Vào bản đồ — có HP và thời gian',
      key: 'Enter',
      action: () => {
        patch({ practiceMode: false })
        setScreen('chapter-select')
      },
    },
    {
      label: 'Luyện tập',
      sub: 'Không trừ HP · tắt đồng hồ',
      key: '',
      action: () => {
        patch({ practiceMode: true })
        setScreen('chapter-select')
      },
    },
    {
      label: 'Cài đặt',
      sub: 'Độ khó, phím, âm thanh',
      key: 'S',
      action: () => setScreen('settings'),
    },
  ]

  useEffect(() => {
    setShortcutMode('menu')
    startBgm()
    return () => stopBgm()
  }, [setShortcutMode])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 's' || e.key === 'S') {
        e.preventDefault()
        setScreen('settings')
      }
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
      if (e.key === 'Enter') {
        e.preventDefault()
        items[menuIndex]?.action()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuIndex, menuDown, setScreen, patch])

  return (
    <div className="screen title">
      <main className="wrap wide stack" style={{ flex: 1, justifyContent: 'center', padding: '2rem 1.5rem' }}>
        <div className="stack" style={{ alignItems: 'center', textAlign: 'center', gap: '0.5rem' }}>
          <h1 className="t-display px">Hán Võ Quán</h1>
          <p className="t-h2" style={{ color: 'var(--red)', letterSpacing: '0.35em' }} lang="zh-Hans">
            汉武馆
          </p>
          <p className="t-lead faint">Võ lâm học viện — học Hán qua ải. Chuột & bàn phím đều dùng được.</p>
        </div>

        <div className="panel menu" style={{ width: '100%', maxWidth: '27rem', margin: '1.5rem auto 0' }}>
          <ul className="menu stack" style={{ listStyle: 'none' }}>
            {items.map((item, i) => (
              <li key={item.label}>
                <button
                  type="button"
                  className={`menu-it ${i === menuIndex ? 'is-current' : ''}`}
                  onClick={() => {
                    setMenuIndex(i)
                    item.action()
                  }}
                  onMouseEnter={() => setMenuIndex(i)}
                >
                  <span>
                    <b>{item.label}</b>
                    <span className="sub">{item.sub}</span>
                  </span>
                  {item.key ? <kbd className="key inline">{item.key}</kbd> : null}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </main>

      <footer className="dock">
        <div className="wrap dock-in">
          <p className="t-small faint">Phím ↑↓ hoặc J/K · Enter chọn · S cài đặt</p>
        </div>
      </footer>
    </div>
  )
}