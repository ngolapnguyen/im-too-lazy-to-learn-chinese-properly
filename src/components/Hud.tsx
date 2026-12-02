import { motion } from 'framer-motion'
import { useGameStore } from '../store/gameStore'

export function Hud({ timePct }: { timePct: number }) {
  const hp = useGameStore((s) => s.hp)
  const bossHp = useGameStore((s) => s.bossHp)
  const combo = useGameStore((s) => s.combo)
  const isBoss = useGameStore((s) => s.isBossPhase())
  const screenShake = useGameStore((s) => s.screenShake)

  return (
    <motion.div
      key={screenShake}
      initial={false}
      animate={screenShake ? { x: [0, -8, 8, -6, 6, 0] } : { x: 0 }}
      transition={{ duration: 0.35 }}
      className="border-b border-[var(--border)] bg-[var(--panel)] px-4 py-3 grid grid-cols-3 gap-4 text-sm"
    >
      <div>
        <div className="text-[var(--muted)] mb-1">{isBoss ? 'BOSS HP' : 'HP'}</div>
        <div className="flex gap-1">
          {Array.from({ length: isBoss ? 3 : 5 }).map((_, i) => (
            <div
              key={i}
              className={`h-3 flex-1 ${i < (isBoss ? bossHp : hp) ? 'bg-[var(--success)]' : 'bg-[#3d2a2a]'}`}
            />
          ))}
        </div>
      </div>
      <div>
        <div className="text-[var(--muted)] mb-1">COMBO</div>
        <motion.div
          key={combo}
          initial={{ scale: 1.4, color: '#39bae6' }}
          animate={{ scale: 1, color: '#e6e1cf' }}
          className="text-2xl font-bold tabular-nums"
        >
          {combo}
        </motion.div>
      </div>
      <div>
        <div className="text-[var(--muted)] mb-1">THỜI GIAN</div>
        <div className="h-3 bg-[#1a2030] relative overflow-hidden">
          <motion.div
            className="h-full bg-[var(--accent)]"
            style={{ width: `${Math.max(0, Math.min(100, timePct))}%` }}
          />
        </div>
      </div>
    </motion.div>
  )
}