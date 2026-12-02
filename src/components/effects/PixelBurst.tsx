import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '../../store/gameStore'
import { shouldReduceMotion } from '../../lib/motion'

export function PixelBurst({ active }: { active: boolean }) {
  const particles = Array.from({ length: 12 }, (_, i) => i)
  return (
    <AnimatePresence>
      {active ? (
        <motion.div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {particles.map((i) => (
            <motion.span
              key={i}
              className="absolute w-2 h-2 bg-[var(--pixel-gold)]"
              initial={{ x: 0, y: 0, opacity: 1 }}
              animate={{
                x: Math.cos((i / 12) * Math.PI * 2) * 80,
                y: Math.sin((i / 12) * Math.PI * 2) * 80,
                opacity: 0,
              }}
              transition={{ duration: 0.45 }}
            />
          ))}
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export function SuccessBurstWatcher() {
  const lastMessage = useGameStore((s) => s.lastMessage)
  const show = (lastMessage?.startsWith('Chính xác') ?? false) && !shouldReduceMotion()
  return <PixelBurst active={show} />
}