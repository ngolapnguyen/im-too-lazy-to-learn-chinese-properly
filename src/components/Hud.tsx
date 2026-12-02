import { motion } from 'framer-motion'
import { useGameStore } from '../store/gameStore'
import { useSettingsStore } from '../store/settingsStore'

export function Hud({ timePct, timeLimitMs }: { timePct: number; timeLimitMs?: number }) {
  const hp = useGameStore((s) => s.hp)
  const bossHp = useGameStore((s) => s.bossHp)
  const combo = useGameStore((s) => s.combo)
  const isBoss = useGameStore((s) => s.isBossPhase())
  const screenShake = useGameStore((s) => s.screenShake)
  const maxHp = useSettingsStore((s) => s.hp)
  const maxBoss = useSettingsStore((s) => s.bossHp)
  const practice = useSettingsStore((s) => s.practiceMode)
  const current = isBoss ? bossHp : hp
  const max = isBoss ? maxBoss : maxHp

  return (
    <motion.div
      key={screenShake}
      initial={false}
      animate={screenShake ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
      transition={{ duration: 0.35 }}
      className="pixel-hud grid grid-cols-3 gap-3 px-4 py-3"
    >
      <div>
        <div className="hud-label">{isBoss ? 'BOSS' : 'HP'}{practice ? ' · LUYỆN' : ''}</div>
        <div className="flex gap-1 flex-wrap">
          {Array.from({ length: max }).map((_, i) => (
            <PixelHeart key={i} filled={i < current} boss={isBoss} />
          ))}
        </div>
      </div>
      <div>
        <div className="hud-label">COMBO</div>
        <motion.div
          key={combo}
          initial={{ scale: 1.5, color: 'var(--pixel-gold)' }}
          animate={{ scale: 1, color: 'var(--pixel-fg)' }}
          className="combo-meter"
        >
          {combo}
        </motion.div>
      </div>
      <div>
        <div className="hud-label">
          {timeLimitMs ? `⏱ ${Math.ceil((timePct / 100) * timeLimitMs / 1000)}s` : 'KHÔNG HẸN'}
        </div>
        <div className="timer-track">
          <motion.div className="timer-fill" style={{ width: `${Math.max(0, Math.min(100, timePct))}%` }} />
        </div>
      </div>
    </motion.div>
  )
}

function PixelHeart({ filled, boss }: { filled: boolean; boss: boolean }) {
  return (
    <span
      className={`pixel-heart ${filled ? (boss ? 'pixel-heart-boss' : 'pixel-heart-on') : 'pixel-heart-off'}`}
      aria-hidden
    >
      ♥
    </span>
  )
}