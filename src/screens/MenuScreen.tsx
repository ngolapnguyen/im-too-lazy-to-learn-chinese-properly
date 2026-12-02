import { useEffect } from 'react'
import { useGameStore } from '../store/gameStore'

export function MenuScreen() {
  const menuIndex = useGameStore((s) => s.menuIndex)
  const setScreen = useGameStore((s) => s.setScreen)
  const menuDown = useGameStore((s) => s.menuDown)
  const setShortcutMode = useGameStore((s) => s.setShortcutMode)

  useEffect(() => {
    setShortcutMode('menu')
  }, [setShortcutMode])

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
      if (e.key === 'Enter') {
        e.preventDefault()
        if (menuIndex === 0) setScreen('chapter-select')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuIndex, menuDown, setScreen])

  const items = ['Bắt đầu chơi (Phase 1)', 'Thoát — đóng tab']

  return (
    <div className="min-h-full flex flex-col items-center justify-center p-8 scanlines">
      <h1 className="text-3xl text-[var(--accent)] mb-2">汉语 TERMINAL</h1>
      <p className="text-[var(--muted)] mb-10 text-center max-w-lg">
        Học tiếng Trung kiểu puzzle — 100% bàn phím, không khoan nhượng.
      </p>
      <ul className="w-full max-w-md space-y-2">
        {items.map((label, i) => (
          <li
            key={label}
            className={`border px-4 py-3 flex justify-between ${
              i === menuIndex
                ? 'border-[var(--accent)] bg-[#15202b]'
                : 'border-[var(--border)]'
            }`}
          >
            <span>{label}</span>
            <span className="text-[var(--muted)]">{i === menuIndex ? '▶' : ''}</span>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-[var(--muted)]">[J/K hoặc ↑/↓] chọn · [Enter] xác nhận</p>
    </div>
  )
}