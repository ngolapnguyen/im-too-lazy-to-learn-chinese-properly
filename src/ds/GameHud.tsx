import { useGameStore } from '../store/gameStore'
import { useSettingsStore } from '../store/settingsStore'
import { Hearts } from './Hearts'
import { TimerBar } from './TimerBar'

export function GameHud({
  timePct,
  timeLimitMs,
  paused,
  title,
  subtitle,
}: {
  timePct: number
  timeLimitMs?: number
  paused?: boolean
  title?: string
  subtitle?: string
}) {
  const hp = useGameStore((s) => s.hp)
  const bossHp = useGameStore((s) => s.bossHp)
  const isBoss = useGameStore((s) => s.isBossPhase())
  const maxHp = useSettingsStore((s) => s.hp)
  const maxBoss = useSettingsStore((s) => s.bossHp)
  const practice = useSettingsStore((s) => s.practiceMode)
  const timerOn = useSettingsStore((s) => s.timerOn)
  const current = isBoss ? bossHp : hp
  const max = isBoss ? maxBoss : maxHp

  return (
    <header className="hud" data-ui-chrome>
      <div className="wrap hud-in">
        <BrandMark />
        <div className="grow hud-meta">
          <b>{title ?? (isBoss ? 'Ải cuối' : 'Ải luyện')}</b>
          <span>
            {subtitle ?? 'Hán Võ Quán'}
            {practice ? ' · Luyện tập' : ''}
          </span>
        </div>
        <Hearts current={current} max={max} />
        {timerOn && !practice ? (
          <TimerBar timePct={timePct} timeLimitMs={timeLimitMs} paused={paused} />
        ) : null}
      </div>
    </header>
  )
}

function BrandMark() {
  return (
    <div className="brand" aria-label="Hán Võ Quán">
      <span className="px">Hán Võ Quán</span>
      <span className="faint" style={{ color: 'var(--red)', fontFamily: 'var(--font-hanzi)' }}>
        汉
      </span>
    </div>
  )
}