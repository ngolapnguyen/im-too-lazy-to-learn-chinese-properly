import { useEffect } from 'react'
import { useGameStore } from '../store/gameStore'
import { useSettingsStore } from '../store/settingsStore'
import type { DifficultyPreset } from '../types/settings'
import { sfxMenuMove } from '../lib/sfx'
import { PRESET_HP } from '../lib/gameLogic'
import { AppChrome } from '../components/layout/AppChrome'
import { PixelButton } from '../components/ui/PixelButton'

const DIFF_LABEL: Record<DifficultyPreset, string> = {
  easy: 'Dễ',
  medium: 'Trung bình',
  hard: 'Khó',
}

export function MenuScreen() {
  const menuIndex = useGameStore((s) => s.menuIndex)
  const setScreen = useGameStore((s) => s.setScreen)
  const menuDown = useGameStore((s) => s.menuDown)
  const setMenuIndex = (i: number) => useGameStore.setState({ menuIndex: i })
  const setShortcutMode = useGameStore((s) => s.setShortcutMode)
  const difficulty = useSettingsStore((s) => s.difficulty)
  const setDifficulty = useSettingsStore((s) => s.setDifficulty)
  const practiceMode = useSettingsStore((s) => s.practiceMode)

  const actions = [
    () => setScreen('chapter-select'),
    () => {
      const order: DifficultyPreset[] = ['easy', 'medium', 'hard']
      const i = order.indexOf(difficulty)
      setDifficulty(order[(i + 1) % order.length]!)
    },
    () => setScreen('settings'),
    () => setScreen('tutorial'),
  ]

  useEffect(() => {
    setShortcutMode('menu')
  }, [setShortcutMode])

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
      if (e.key === 'Enter') {
        e.preventDefault()
        actions[menuIndex]?.()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuIndex, menuDown, difficulty, setDifficulty, setScreen])

  const items = [
    'Chọn chương (bản đồ)',
    `Độ khó: ${DIFF_LABEL[difficulty]}`,
    'Cài đặt',
    'Xem lại hướng dẫn',
  ]

  const hp = PRESET_HP[difficulty].hp

  return (
    <div className="min-h-full flex flex-col game-bg">
      <AppChrome config={{ settings: true }} />
      <div className="flex flex-col items-center justify-center p-8 flex-1">
        <h1 className="text-3xl text-[var(--pixel-gold)] mb-2 drop-shadow-[4px_4px_0_#000]">汉语 QUEST</h1>
        <p className="text-[var(--pixel-muted)] mb-2 text-center max-w-lg text-sm">
          Pixel puzzle · bàn phím + chuột
          {practiceMode ? ' · CHẾ ĐỘ LUYỆN' : ''}
        </p>
        <p className="text-xs text-[var(--pixel-accent)] mb-8">
          HP {hp} · Boss {PRESET_HP[difficulty].bossHp}
        </p>
        <ul className="w-full max-w-md space-y-2">
          {items.map((label, i) => (
            <li key={label}>
              <PixelButton
                className="w-full flex justify-between"
                active={i === menuIndex}
                onClick={() => {
                  setMenuIndex(i)
                  actions[i]?.()
                }}
              >
                <span>{label}</span>
                <span>{i === menuIndex ? '▶' : ''}</span>
              </PixelButton>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-xs text-[var(--pixel-muted)]">[J/K] · [Enter] · bấm chuột</p>
      </div>
    </div>
  )
}