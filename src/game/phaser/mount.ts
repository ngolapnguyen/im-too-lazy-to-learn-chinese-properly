/**
 * The only module that imports Phaser. Loaded via dynamic import() so Phaser is a lazy chunk.
 */
import Phaser from 'phaser'
import type { GameBridge } from '../bus'
import type { GameLaunchConfig } from '../contract'
import type { InputAction } from '../sim/battle'
import type { DuelInput } from '../sim/duel'
import { FightScene, type FightInit } from './scenes/FightScene'
import { BootScene } from './scenes/BootScene'
import { BattleScene, type BattleInit } from './scenes/BattleScene'
import { TextLabScene } from './scenes/TextLabScene'

export interface MountedGame {
  input(a: InputAction | DuelInput): void
  destroy(): void
  debug(): DebugSnapshot
  layoutProbe(): import('./layoutProbe').LayoutBox[] | null
}

export interface DebugSnapshot {
  scene: string
  fps: number
  frameTimes: number[]
  stepCostMs: number[]
  rafIntervalsMs: number[]
  stepsTotal: number
  state: unknown
  renderer: string
}

export function mountGame(
  parent: HTMLElement,
  opts:
    | { kind: 'battle' | 'duel'; cfg: GameLaunchConfig; bridge: GameBridge; voice: (itemId: string) => void }
    | { kind: 'textlab' },
): MountedGame {
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const cssW = Math.max(1, parent.clientWidth)
  const cssH = Math.max(1, parent.clientHeight)

  const stepCost: number[] = []
  const rafIntervals: number[] = []
  const wrapLoop = (g: Phaser.Game) => {
    const loop = g.loop as unknown as { callback: (t: number, d: number) => void }
    const orig = loop.callback
    let lastT = 0
    loop.callback = (t: number, d: number) => {
      const s0 = performance.now()
      orig(t, d)
      stepCost.push(performance.now() - s0)
      if (lastT) rafIntervals.push(s0 - lastT)
      lastT = s0
      if (stepCost.length > 600) stepCost.shift()
      if (rafIntervals.length > 600) rafIntervals.shift()
    }
  }
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent,
    width: Math.round(cssW * dpr),
    height: Math.round(cssH * dpr),
    backgroundColor: '#0f0c1d',
    pixelArt: true, // NEAREST sampling for sprites; text stays crisp because it is 1:1 (resolution = dpr)
    banner: false,
    // Keyboard owned by the React shell's single key router — Phaser never listens to window keys.
    input: { keyboard: false, mouse: false, touch: false, gamepad: false },
    audio: { noAudio: true }, // voice + sfx go through shell services (one cache, one volume)
    scale: { mode: Phaser.Scale.NONE, zoom: 1 / dpr },
    fps: { target: 60, smoothStep: false },
    scene: [BootScene, BattleScene, FightScene, TextLabScene],
    callbacks: {
      postBoot: (g) => {
        // Debug: measure CPU cost of each Phaser step (update + render submit) and real rAF intervals.
        // postBoot runs just BEFORE loop.start(), so wrap on the next microtask.
        queueMicrotask(() => wrapLoop(g))

        if (opts.kind === 'battle' || opts.kind === 'duel') {
          const payload: BattleInit & FightInit = { cfg: opts.cfg, bridge: opts.bridge, voice: opts.voice, dpr }
          g.scene.start('boot', { next: opts.kind === 'duel' ? 'fight' : 'battle', payload })
        } else {
          g.scene.start('boot', { next: 'textlab', payload: { dpr } })
        }
      },
    },
  })

  const ro = new ResizeObserver(() => {
    const w = Math.max(1, parent.clientWidth)
    const h = Math.max(1, parent.clientHeight)
    game.scale.resize(Math.round(w * dpr), Math.round(h * dpr))
    game.scale.setZoom(1 / dpr)
  })
  ro.observe(parent)

  const battle = () => (game.scene.isActive('battle') ? (game.scene.getScene('battle') as BattleScene) : null)
  const fight = () => (game.scene.isActive('fight') ? (game.scene.getScene('fight') as FightScene) : null)

  return {
    input: (a) => {
      if (a.type === 'pick') fight()?.enqueue(a)
      else if (a.type === 'replay-audio') (fight() ?? battle())?.enqueue(a as never)
      else battle()?.enqueue(a)
    },
    destroy: () => {
      ro.disconnect()
      game.destroy(true)
    },
    debug: () => {
      const b = battle()
      const f = fight()
      const sc = b ?? f
      const active = game.scene.getScenes(true)[0]?.scene.key ?? 'none'
      return {
        scene: active,
        fps: game.loop.actualFps,
        frameTimes: sc ? [...sc.frameTimes] : [],
        stepCostMs: [...stepCost],
        rafIntervalsMs: [...rafIntervals],
        stepsTotal: sc?.stepsTotal ?? 0,
        state: b?.battle ? structuredClone(b.battle.state) : f?.duel ? structuredClone(f.duel.state) : null,
        renderer: game.renderer?.type === Phaser.WEBGL ? 'webgl' : 'canvas',
      }
    },
    layoutProbe: () => {
      const b = battle()
      const f = fight()
      if (f) return f.layoutProbe()
      if (b) return b.layoutProbe()
      return null
    },
  }
}
