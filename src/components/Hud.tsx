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
  const qiPct = Math.min(100, combo * 12)

  return (
    <motion.div
      key={screenShake}
      initial={false}
      animate={screenShake ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
      transition={{ duration: 0.35 }}
      className="pixel-hud grid grid-cols-3 gap-3 px-4 py-3 border-b-4 border-[var(--indigo-light)] bg-[var(--indigo)]"
    >
      <div>
        <div className="hud-label text-[10px] uppercase tracking-wider text-[var(--mist)]">
          {isBoss ? 'Ải cuối' : 'Sinh mệnh'}
          {practice ? ' · luyện' : ''}
        </div>
        <div className="flex gap-1 flex-wrap">
          {Array.from({ length: max }).map((_, i) => (
            <PixelHeart key={i} filled={i < current} boss={isBoss} />
          ))}
        </div>
      </div>
      <div>
        <div className="hud-label text-[10px] uppercase tracking-wider text-[var(--mist)]">Khí · combo</div>
        <div className="qi-bar-track mt-1">
          <motion.div
            key={combo}
            className="qi-bar-fill"
            style={{ width: `${qiPct}%` }}
          />
        </div>
        <motion.div
          key={combo}
          initial={{ scale: 1.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`text-lg font-ui mt-1 ${combo > 0 ? 'combo-pop' : ''}`}
        >
          {combo}
        </motion.div>
      </div>
      <div>
        <div className="hud-label text-[10px] uppercase tracking-wider text-[var(--mist)]">
          {timeLimitMs ? `còn ${Math.ceil((timePct / 100) * timeLimitMs / 1000)}s` : 'Vô hạn'}
        </div>
        <div className="timer-track mt-1 bg-[var(--indigo-mid)] border-2 border-[var(--indigo-light)]">
          <motion.div
            className="h-full bg-gradient-to-r from-[var(--jade)] to-[var(--gold)]"
            style={{ width: `${Math.max(0, Math.min(100, timePct))}%` }}
          />
        </div>
      </div>
    </motion.div>
  )
}

function PixelHeart({ filled, boss }: { filled: boolean; boss: boolean }) {
  return (
    <span
      className={`text-xl ${filled ? (boss ? 'text-[#e879f9]' : 'text-[var(--vermilion)]') : 'text-[var(--indigo-light)]'}`}
      aria-hidden
    >
      ♥
    </span>
  )
}