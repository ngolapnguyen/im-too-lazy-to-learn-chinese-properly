import { useGameStore } from '../../store/gameStore'
import { PixelButton } from '../ui/PixelButton'

export type ChromeConfig = {
  back?: { label: string; onClick: () => void }
  menu?: boolean
  settings?: boolean
  pause?: boolean
}

export function AppChrome({ config }: { config: ChromeConfig }) {
  const setScreen = useGameStore((s) => s.setScreen)
  const openPause = useGameStore((s) => s.openPause)

  return (
    <header
      data-ui-chrome=""
      className="flex flex-wrap gap-2 items-center justify-between px-4 py-3 border-b-4 border-[var(--pixel-border)] bg-[#1a1228]"
    >
      <div className="flex flex-wrap gap-2">
        {config.back ? (
          <PixelButton onClick={config.back.onClick} aria-label={config.back.label}>
            ← {config.back.label}
          </PixelButton>
        ) : null}
        {config.menu ? (
          <PixelButton onClick={() => setScreen('menu')}>Menu chính</PixelButton>
        ) : null}
      </div>
      <div className="flex flex-wrap gap-2">
        {config.pause ? (
          <PixelButton variant="accent" onClick={() => openPause()}>
            Tạm dừng [P]
          </PixelButton>
        ) : null}
        {config.settings ? (
          <PixelButton onClick={() => setScreen('settings')}>Cài đặt</PixelButton>
        ) : null}
      </div>
    </header>
  )
}