import { useEffect, useRef, useState } from 'react'
import type { GameLaunchConfig, GameResult } from '../game/contract'
import { createBridge, type GameBridge } from '../game/bus'
import type { MountedGame } from '../game/phaser/mount'
import type { InputAction } from '../game/sim/battle'
import type { DuelInput } from '../game/sim/duel'
import { useKeyLayer } from './useKeyLayer'
import { PRIORITY } from './keyRouter'
import { createVoice } from './voice'

declare global {
  interface Window {
    __game?: {
      snapshot: () => ReturnType<MountedGame['debug']> | null
      lastResult: GameResult | null
      loadMs: number
    }
  }
}

const PICK: Record<string, number> = { '1': 0, '2': 1, '3': 2, '4': 3, h: 0, j: 1, k: 2, l: 3 }
/** Tỉ võ: 1–4 or hjkl pick, Space replays. Nothing else (one key = one verb). */
function keyToDuelAction(e: KeyboardEvent): DuelInput | null {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return null
  if (e.key === ' ') return { type: 'replay-audio' }
  const i = PICK[e.key.toLowerCase()]
  return i === undefined ? null : { type: 'pick', index: i }
}

function keyToAction(e: KeyboardEvent): InputAction | null {
  if (e.ctrlKey || e.metaKey || e.altKey) return null
  if (e.key === 'Enter') return { type: 'submit' }
  if (e.key === 'Backspace') return { type: 'backspace' }
  if (e.key === ' ') return { type: 'replay-audio' }
  if (e.key === 'Delete') return { type: 'clear' }
  const k = e.key.toLowerCase()
  if (/^[a-z1-5]$/.test(k)) return { type: 'char', ch: k }
  return null
}

export function PlayScreen({ kind, cfg, onFinished }: { kind: 'battle' | 'duel'; cfg: GameLaunchConfig; onFinished: (r: GameResult) => void }) {
  const stageRef = useRef<HTMLDivElement>(null)
  const gameRef = useRef<MountedGame | null>(null)
  const bridgeRef = useRef<GameBridge>(createBridge())
  const [loading, setLoading] = useState(true)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    let cancelled = false
    const t0 = performance.now()
    const bridge = bridgeRef.current
    const off = bridge.toShell.on((ev) => {
      if (ev.type === 'ready') setLoading(false)
      if (ev.type === 'finished') {
        if (window.__game) window.__game.lastResult = ev.result
        onFinished(ev.result)
      }
    })
    window.__game = { snapshot: () => gameRef.current?.debug() ?? null, lastResult: null, loadMs: 0 }
    ;(async () => {
      // Phaser + fonts are fetched only when a play scene is entered (lazy chunk).
      const [{ mountGame }, { loadGameFonts }] = await Promise.all([
        import('../game/phaser/mount'),
        import('../game/phaser/fonts'),
      ])
      await loadGameFonts(cfg.content.map((c) => c.hanzi).join(''))
      if (cancelled || !stageRef.current) return
      gameRef.current = mountGame(stageRef.current, {
        kind,
        cfg,
        bridge,
        voice: createVoice(cfg.content, () => 0.9),
      })
      window.__game!.loadMs = Math.round(performance.now() - t0)
    })()
    return () => {
      cancelled = true
      off()
      gameRef.current?.destroy()
      gameRef.current = null
      bridge.toShell.clear()
      bridge.toGame.clear()
    }
  }, [cfg, onFinished, kind])

  useKeyLayer(
    'game',
    PRIORITY.game,
    (e) => {
      if (e.key === 'Escape') {
        setPaused(true)
        bridgeRef.current.toGame.emit({ type: 'pause' })
        return true
      }
      const a = kind === 'duel' ? keyToDuelAction(e) : keyToAction(e)
      if (!a) return false
      e.preventDefault()
      gameRef.current?.input(a)
      return true
    },
    !loading && !paused,
  )

  useKeyLayer(
    'game-paused',
    PRIORITY.gamePaused,
    (e) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        e.preventDefault()
        setPaused(false)
        bridgeRef.current.toGame.emit({ type: 'resume' })
        return true
      }
      if (e.key.toLowerCase() === 'q') {
        setPaused(false)
        bridgeRef.current.toGame.emit({ type: 'quit' })
        return true
      }
      return true // swallow everything else while paused
    },
    paused,
  )

  return (
    <div className="play" data-testid="play">
      <div className="stage canvas-host" ref={stageRef} data-testid="stage" />
      {loading && (
        <div className="overlay">
          <div className="px" style={{ fontSize: 32 }}>
            Đang mở ải…
          </div>
        </div>
      )}
      {paused && (
        <div className="overlay" data-testid="pause">
          <div className="card" style={{ width: 420, alignItems: 'center' }}>
            <h2 className="px">Tạm dừng</h2>
            <div className="keys">
              <span>
                <kbd>Esc</kbd>/<kbd>Enter</kbd> chơi tiếp
              </span>
              <span>
                <kbd>Q</kbd> bỏ trận
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
