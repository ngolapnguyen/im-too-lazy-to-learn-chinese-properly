import { useCallback, useEffect, useRef, useState } from 'react'
import type { GameLaunchConfig, GameResult } from '../../game/contract'
import type { InputAction } from '../../game/sim/battle'
import { createBridge, type GameBridge } from '../../game/bus'
import { loadGameFonts } from '../../game/phaser/fonts'
import { setSfxVolume, sfx as gameSfx } from '../../game/sfx'
import { resolveAudioUrl } from '../../lib/resolveAudioUrl'
import { useGameSessionStore } from '../../store/gameSessionStore'
import { useSettingsStore } from '../../store/settingsStore'
import { useGamePlayKeyboard } from '../../hooks/useGamePlayKeyboard'
import type { MountedGame } from '../../game/phaser/mount'

type MountApi = typeof import('../../game/phaser/mount')

export function PlayScreen({ cfg }: { cfg: GameLaunchConfig }) {
  const mountRef = useRef<HTMLDivElement>(null)
  const gameRef = useRef<MountedGame | null>(null)
  const bridgeRef = useRef<GameBridge | null>(null)
  const [ready, setReady] = useState(false)
  const [paused, setPaused] = useState(false)
  const [imeBanner, setImeBanner] = useState(false)
  const briefing = useGameSessionStore((s) => s.briefing)
  const startCurrentMode = useGameSessionStore((s) => s.startCurrentMode)
  const onModeFinished = useGameSessionStore((s) => s.onModeFinished)
  const quit = useGameSessionStore((s) => s.quit)
  const voiceVolume = useSettingsStore((s) => s.voiceVolume)

  const voice = useCallback(
    (itemId: string) => {
      const item = cfg.content.find((c) => c.id === itemId)
      if (!item) return
      const url = resolveAudioUrl({ hanzi: item.hanzi, rawPinyin: item.rawPinyin, speakText: item.hanzi })
      if (!url) return
      const a = new Audio(url)
      a.volume = voiceVolume
      void a.play().catch(() => {})
    },
    [cfg.content, voiceVolume],
  )

  const finish = useCallback(
    (result: GameResult) => {
      void onModeFinished(result)
    },
    [onModeFinished],
  )

  useEffect(() => {
    setSfxVolume(voiceVolume)
  }, [voiceVolume])

  useEffect(() => {
    let dead = false
    const parent = mountRef.current
    if (!parent || briefing) return

    const exposePlayDebug =
      import.meta.env.DEV || import.meta.env.MODE === 'test' || import.meta.env.VITE_E2E === '1'
    void (async () => {
      await loadGameFonts(cfg.content[0]?.hanzi ?? '你好')
      const mount: MountApi = await import('../../game/phaser/mount')
      if (dead) return
      const bridge = createBridge()
      bridgeRef.current = bridge
      bridge.toShell.on((ev) => {
        if (ev.type === 'ready') setReady(true)
        if (ev.type === 'paused') setPaused(true)
        if (ev.type === 'resumed') setPaused(false)
        if (ev.type === 'finished') finish(ev.result)
      })
      const kind = cfg.mode === 'duel' ? 'duel' : 'battle'
      gameRef.current = mount.mountGame(parent, { kind, cfg, bridge, voice })
      if (exposePlayDebug) {
        ;(window as unknown as {
          __gamePlay?: {
            snapshot: () => unknown
            input: (a: InputAction | import('../../game/sim/duel').DuelInput) => void
            layoutProbe: () => import('../../game/phaser/layoutProbe').LayoutBox[] | null
          }
        }).__gamePlay = {
          snapshot: () => gameRef.current?.debug() ?? null,
          input: (a) => gameRef.current?.input(a),
          layoutProbe: () => gameRef.current?.layoutProbe() ?? null,
        }
      }
    })()

    return () => {
      dead = true
      gameRef.current?.destroy()
      gameRef.current = null
      bridgeRef.current?.toShell.clear()
      bridgeRef.current = null
      if (exposePlayDebug) {
        delete (window as unknown as { __gamePlay?: unknown }).__gamePlay
      }
    }
  }, [briefing, cfg, finish, voice])

  const onInput = useCallback(
    (a: InputAction | import('../../game/sim/duel').DuelInput) => {
      if (!ready || paused || briefing) return
      if ('ch' in a && a.type === 'char') gameSfx.key()
      gameRef.current?.input(a)
    },
    [briefing, paused, ready],
  )

  const togglePause = useCallback(() => {
    const b = bridgeRef.current
    if (!b) return
    if (paused) {
      b.toGame.emit({ type: 'resume' })
      setPaused(false)
    } else {
      b.toGame.emit({ type: 'pause' })
      setPaused(true)
    }
  }, [paused])

  useGamePlayKeyboard({
    mode: cfg.mode,
    paused,
    briefing,
    onInput,
    onPauseToggle: togglePause,
    onQuit: () => {
      bridgeRef.current?.toGame.emit({ type: 'quit' })
      quit()
    },
    onStartBriefing: startCurrentMode,
    onImeComposition: () => setImeBanner(true),
  })

  useEffect(() => {
    if (!imeBanner) return
    const t = window.setTimeout(() => setImeBanner(false), 4000)
    return () => window.clearTimeout(t)
  }, [imeBanner])

  const showFps = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('fps') === '1'
  const [fpsHud, setFpsHud] = useState('')
  useEffect(() => {
    if (!showFps) return
    const id = window.setInterval(() => {
      const snap = gameRef.current?.debug()
      if (!snap) return
      const ft = snap.frameTimes
      const p95 = ft.length ? [...ft].sort((a, b) => a - b)[Math.floor(ft.length * 0.95)]! : 0
      setFpsHud(`FPS ${snap.fps.toFixed(0)} · p95 ${p95.toFixed(1)}ms`)
    }, 500)
    return () => window.clearInterval(id)
  }, [showFps, ready])

  return (
    <div className="game-play-shell" data-testid="game-play-shell">
      {imeBanner ? (
        <div className="game-ime-banner" role="status">
          Tắt bộ gõ tiếng Việt (Unikey/EVKey) để gõ pinyin
        </div>
      ) : null}
      {briefing ? (
        <div className="game-brief panel stack" data-testid="game-brief">
          <h1 className="t-h2">{cfg.titleVi}</h1>
          <p className="t-body">
            {cfg.mode === 'pinyin-battle'
              ? 'Gõ pinyin + số thanh (vd: ma3). Enter để đánh. Sai thanh mất 1 HP. Space nghe lại. Esc tạm dừng.'
              : '1–4 hoặc H J K L chọn đáp án. Đánh nhanh để không bị sư huynh đánh trước. Esc tạm dừng.'}
          </p>
          <p className="t-small faint">Enter — bắt đầu</p>
        </div>
      ) : null}
      <div ref={mountRef} className="game-phaser-host" tabIndex={-1} />
      {paused ? (
        <div className="game-pause-chip panel" role="status">
          Tạm dừng · Enter tiếp · Q thoát
        </div>
      ) : null}
      {showFps && fpsHud ? <div className="game-fps-overlay">{fpsHud}</div> : null}
    </div>
  )
}