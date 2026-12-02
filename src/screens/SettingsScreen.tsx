import { useEffect } from 'react'
import { useGameStore } from '../store/gameStore'
import { useSettingsStore } from '../store/settingsStore'
import { sfxMenuMove } from '../lib/sfx'
import type { DifficultyPreset } from '../types/settings'
import { AppChrome } from '../components/layout/AppChrome'
import { AcademyShell } from '../components/layout/AcademyShell'
import { PixelButton } from '../components/ui/PixelButton'

const ROWS = [
  'difficulty',
  'practiceMode',
  'timerEnabled',
  'timeMultiplier',
  'autoReplayAudio',
  'showPinyinAfterMistake',
  'soundVolume',
  'soundMuted',
  'bgmEnabled',
  'crtScanlines',
  'reduceMotion',
  'fontScale',
  'back',
] as const

const DIFF_LABEL: Record<DifficultyPreset, string> = {
  easy: 'Dễ',
  medium: 'Vừa',
  hard: 'Khó',
}

const FONT_LABEL = { sm: 'S', md: 'M', lg: 'L' } as const

export function SettingsScreen() {
  const menuIndex = useGameStore((s) => s.menuIndex)
  const menuDown = useGameStore((s) => s.menuDown)
  const setMenuIndex = (i: number) => useGameStore.setState({ menuIndex: i })
  const setScreen = useGameStore((s) => s.setScreen)
  const settings = useSettingsStore()
  const patch = useSettingsStore((s) => s.patch)
  const setDifficulty = useSettingsStore((s) => s.setDifficulty)

  const activate = (row: (typeof ROWS)[number]) => {
    if (row === 'back') setScreen('menu')
    else if (row === 'practiceMode') patch({ practiceMode: !settings.practiceMode })
    else if (row === 'timerEnabled') patch({ timerEnabled: !settings.timerEnabled })
    else if (row === 'autoReplayAudio') patch({ autoReplayAudio: !settings.autoReplayAudio })
    else if (row === 'showPinyinAfterMistake')
      patch({ showPinyinAfterMistake: !settings.showPinyinAfterMistake })
    else if (row === 'soundMuted') patch({ soundMuted: !settings.soundMuted })
    else if (row === 'bgmEnabled') patch({ bgmEnabled: !settings.bgmEnabled })
    else if (row === 'crtScanlines') patch({ crtScanlines: !settings.crtScanlines })
    else if (row === 'reduceMotion') patch({ reduceMotion: !settings.reduceMotion })
    else if (row === 'fontScale') {
      const order = ['sm', 'md', 'lg'] as const
      const i = order.indexOf(settings.fontScale)
      patch({ fontScale: order[(i + 1) % order.length]! })
    } else if (row === 'soundVolume') {
      const order = [0.25, 0.5, 0.75, 0.85, 1]
      const i = order.indexOf(settings.soundVolume)
      patch({ soundVolume: order[(i + 1) % order.length]! })
    } else if (row === 'difficulty') {
      const order: DifficultyPreset[] = ['easy', 'medium', 'hard']
      const i = order.indexOf(settings.difficulty)
      setDifficulty(order[(i + 1) % order.length]!)
    } else if (row === 'timeMultiplier') {
      const order = [3.5, 2, 1]
      const i = order.indexOf(settings.timeMultiplier)
      patch({ timeMultiplier: order[(i + 1) % order.length]! })
    }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'j' || e.key === 'J' || e.key === 'ArrowDown') {
        e.preventDefault()
        sfxMenuMove()
        menuDown(1)
      }
      if (e.key === 'k' || e.key === 'K' || e.key === 'ArrowUp') {
        e.preventDefault()
        sfxMenuMove()
        menuDown(-1)
      }
      if (e.key === 'Escape') setScreen('menu')
      if (e.key === 'Enter') {
        e.preventDefault()
        activate(ROWS[menuIndex]!)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuIndex, menuDown, setScreen, settings, patch, setDifficulty])

  const labels: { label: string; value: string; row: (typeof ROWS)[number] }[] = [
    { row: 'difficulty', label: 'Độ khó', value: DIFF_LABEL[settings.difficulty] },
    { row: 'practiceMode', label: 'Chế độ luyện', value: onOff(settings.practiceMode) },
    { row: 'timerEnabled', label: 'Bật đồng hồ', value: onOff(settings.timerEnabled) },
    { row: 'timeMultiplier', label: 'Hệ số thời gian', value: `×${settings.timeMultiplier}` },
    { row: 'autoReplayAudio', label: 'Tự phát lại audio', value: onOff(settings.autoReplayAudio) },
    {
      row: 'showPinyinAfterMistake',
      label: 'Hiện đáp án sau sai',
      value: onOff(settings.showPinyinAfterMistake),
    },
    { row: 'soundVolume', label: 'Âm lượng', value: `${Math.round(settings.soundVolume * 100)}%` },
    { row: 'soundMuted', label: 'Tắt tiếng', value: onOff(settings.soundMuted) },
    { row: 'bgmEnabled', label: 'Nhạc 8-bit', value: onOff(settings.bgmEnabled) },
    { row: 'crtScanlines', label: 'CRT scanlines', value: onOff(settings.crtScanlines) },
    { row: 'reduceMotion', label: 'Giảm hiệu ứng', value: onOff(settings.reduceMotion) },
    { row: 'fontScale', label: 'Cỡ chữ', value: FONT_LABEL[settings.fontScale] },
    { row: 'back', label: 'Quay lại menu', value: '' },
  ]

  return (
    <AcademyShell theme="menu">
      <div className="min-h-full flex flex-col">
        <AppChrome config={{ back: { label: 'Menu', onClick: () => setScreen('menu') } }} />
        <div className="p-8 max-w-lg mx-auto w-full flex-1">
          <h2 className="text-xl text-[var(--gold)] mb-6 font-ui">Cài đặt</h2>
          <ul className="space-y-2" role="listbox" aria-label="Tùy chọn cài đặt">
            {labels.map((item, i) => (
              <li key={item.row}>
                <PixelButton
                  className="w-full flex justify-between font-ui"
                  active={menuIndex === i}
                  aria-selected={menuIndex === i}
                  onClick={() => {
                    setMenuIndex(i)
                    activate(item.row)
                  }}
                >
                  <span>{item.label}</span>
                  <span className="text-[var(--jade)] font-pinyin">{item.value}</span>
                </PixelButton>
              </li>
            ))}
          </ul>
          <p className="font-body text-xs text-[var(--mist)] mt-6">[J/K] · [Enter] · click</p>
        </div>
      </div>
    </AcademyShell>
  )
}

function onOff(v: boolean) {
  return v ? 'BẬT' : 'TẮT'
}