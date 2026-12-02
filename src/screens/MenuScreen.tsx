import { useEffect } from 'react'
import { useGameStore } from '../store/gameStore'
import { useSettingsStore } from '../store/settingsStore'
import { sfxMenuMove } from '../lib/sfx'
import { startBgm, stopBgm } from '../lib/bgm'
import { AppChrome } from '../components/layout/AppChrome'
import { PixelButton } from '../components/ui/PixelButton'
import { AcademyShell } from '../components/layout/AcademyShell'

export function MenuScreen() {
  const menuIndex = useGameStore((s) => s.menuIndex)
  const setScreen = useGameStore((s) => s.setScreen)
  const menuDown = useGameStore((s) => s.menuDown)
  const setMenuIndex = (i: number) => useGameStore.setState({ menuIndex: i })
  const setShortcutMode = useGameStore((s) => s.setShortcutMode)
  const patch = useSettingsStore((s) => s.patch)

  const items = [
    { label: 'Chơi', sub: 'Vào ải — có HP & thời gian', action: () => { patch({ practiceMode: false }); setScreen('chapter-select') } },
    { label: 'Luyện tập', sub: 'Không trừ HP — ôn thả', action: () => { patch({ practiceMode: true }); setScreen('chapter-select') } },
    { label: 'Cài đặt', sub: 'Độ khó, âm thanh, CRT', action: () => setScreen('settings') },
  ]

  useEffect(() => {
    setShortcutMode('menu')
    startBgm()
    return () => stopBgm()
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
        items[menuIndex]?.action()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuIndex, menuDown, setScreen, patch])

  return (
    <AcademyShell theme="menu">
      <AppChrome config={{ settings: true }} />
      <div className="flex flex-col items-center justify-center p-8 flex-1">
        <MenuTitle />
        <p className="font-body text-sm text-[var(--mist)] max-w-md text-center mb-8">
          Võ lâm học viện — tân đệ đi ải học Hán ngữ. Phím + chuột đều dùng được.
        </p>
        <ul className="w-full max-w-md space-y-2">
          {items.map((item, i) => (
            <li key={item.label}>
              <PixelButton
                className="w-full flex flex-col items-start gap-1 h-auto py-3"
                active={i === menuIndex}
                onClick={() => {
                  setMenuIndex(i)
                  item.action()
                }}
              >
                <span className="text-lg">{item.label}</span>
                <span className="text-xs text-[var(--mist)] font-body font-normal">{item.sub}</span>
              </PixelButton>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-xs text-[var(--mist)]">[J/K] · [Enter] · click</p>
      </div>
    </AcademyShell>
  )
}

function MenuTitle() {
  return (
    <div className="mb-6 text-center">
      <h1 className="text-4xl text-[var(--gold)] drop-shadow-[4px_4px_0_#000] animate-[boss-idle_3s_steps(2)_infinite] font-ui">
        武 侠 学 院
      </h1>
      <p className="text-[var(--jade)] text-sm mt-2 tracking-[0.3em]">HỌC VIỆN VÕ LÂM</p>
    </div>
  )
}