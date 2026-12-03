import Phaser from 'phaser'
import type { GameBridge } from '../../bus'
import type { GameLaunchConfig } from '../../contract'
import {
  advance,
  bufferPreview,
  createBattle,
  LANES,
  pushInput,
  toResult,
  type Battle,
  type Enemy,
  type InputAction,
  type SimEvent,
} from '../../sim/battle'
import { FONT } from '../fonts'
import { sfx } from '../../sfx'
import type { LayoutBox } from '../layoutProbe'

export interface BattleInit {
  cfg: GameLaunchConfig
  bridge: GameBridge
  voice: (itemId: string) => void
  dpr: number
}

type EnemyView = {
  root: Phaser.GameObjects.Container
  sprite: Phaser.GameObjects.Rectangle
  ring: Phaser.GameObjects.Graphics
  hanzi: Phaser.GameObjects.Text
  meaning: Phaser.GameObjects.Text
  pinyin: Phaser.GameObjects.Text
}

const C = {
  paper: '#f3ead7',
  dim: '#a79fb8',
  gold: '#e0b44a',
  red: '#ff6b5e',
  jade: '#5fd3b0',
}

export class BattleScene extends Phaser.Scene {
  battle!: Battle
  private init_!: BattleInit
  private acc = { ms: 0 }
  private paused = false
  private ended = false
  private views = new Map<number, EnemyView>()
  private ui!: {
    hearts: Phaser.GameObjects.Image[]
    wave: Phaser.GameObjects.Text
    score: Phaser.GameObjects.Text
    combo: Phaser.GameObjects.Text
    inputBox: Phaser.GameObjects.Rectangle
    typed: Phaser.GameObjects.Text
    preview: Phaser.GameObjects.Text
    feedback: Phaser.GameObjects.Text
    help: Phaser.GameObjects.Text
    targetHanzi: Phaser.GameObjects.Text
    targetMeaning: Phaser.GameObjects.Text
    promptBg: Phaser.GameObjects.Rectangle
    post: Phaser.GameObjects.Container
    postG: Phaser.GameObjects.Graphics
    player: Phaser.GameObjects.Image
    bg: Phaser.GameObjects.Graphics
  }
  private layoutBoxes: LayoutBox[] = []
  private sparks!: Phaser.GameObjects.Particles.ParticleEmitter
  private chips!: Phaser.GameObjects.Particles.ParticleEmitter
  /** last N frame deltas for perf sampling (debug hook) */
  frameTimes: number[] = []
  stepsTotal = 0
  private lastBuffer = ''
  private lastFeedbackAt = -1

  constructor() {
    super('battle')
  }

  init(data: BattleInit) {
    this.init_ = data
    this.battle = createBattle(data.cfg)
    this.acc = { ms: 0 }
    this.paused = false
    this.ended = false
    this.views.clear()
  }

  // ---------- layout (all in CSS px; camera zoom = dpr keeps text crisp) ----------
  private get W() {
    return this.scale.width / this.init_.dpr
  }
  private get H() {
    return this.scale.height / this.init_.dpr
  }
  private layout() {
    const W = this.W
    const H = this.H
    const hudH = 52
    const stageBottom = Math.round(H * 0.58)
    const promptH = Math.max(68, Math.min(92, H * 0.13))
    const promptTop = stageBottom
    const inputTop = promptTop + promptH
    const helpH = 26
    const inputH = Math.max(72, H - inputTop - helpH - 4)
    const floorY = stageBottom - 10
    const postX = W / 2 + Math.min(56, W * 0.04)
    const postTop = hudH + 12
    const stageInner = Math.max(100, floorY - postTop - 12)
    const fighterTarget = Math.min(160, Math.max(124, stageInner * 0.88))
    const postH = Math.round(fighterTarget * 1.05)
    const discipleRows = 15
    const spriteUnit = 4
    const playerScale = Math.min(3.05, Math.max(2.45, fighterTarget / (discipleRows * spriteUnit)))
    const armIn = Math.min(120, W * 0.09)
    const armOut = Math.min(210, W * 0.16)
    const playerX = Math.max(72, postX - armOut - Math.min(140, W * 0.12))
    return {
      W,
      H,
      hudH,
      stageBottom,
      promptTop,
      promptH,
      inputTop,
      inputH,
      helpH,
      floorY,
      postX,
      postTop,
      postH,
      playerScale,
      armIn,
      armOut,
      playerX,
    }
  }

  layoutProbe(): LayoutBox[] {
    return [...this.layoutBoxes]
  }
  /** 5 fixed strike points on the mộc nhân: 2 upper arms, 2 middle arms, 1 leg. */
  private point(lane: number) {
    const L = this.layout()
    const pts = [
      { x: L.postX - L.armIn, y: L.postTop + L.postH * 0.2 },
      { x: L.postX + L.armIn, y: L.postTop + L.postH * 0.2 },
      { x: L.postX - L.armOut, y: L.postTop + L.postH * 0.52 },
      { x: L.postX + L.armOut, y: L.postTop + L.postH * 0.52 },
      { x: L.postX, y: L.postTop + L.postH * 0.82 },
    ]
    return pts[lane] ?? pts[0]!
  }

  create() {
    const dpr = this.init_.dpr
    const cam = this.cameras.main
    cam.setOrigin(0, 0).setZoom(dpr)
    const res = dpr
    const txt = (x: number, y: number, s: string, style: Phaser.Types.GameObjects.Text.TextStyle) =>
      this.add.text(x, y, s, { resolution: res, ...style })

    const bg = this.add.graphics()
    const hearts = Array.from({ length: this.battle.state.maxHp }, (_, i) =>
      this.add.image(14 + i * 30, 26, 'heart').setScale(1.15).setOrigin(0, 0.5),
    )
    this.ui = {
      bg,
      hearts,
      wave: txt(0, 26, '', { fontFamily: FONT.VI_PIXEL, fontSize: '26px', color: C.gold }).setOrigin(0.5, 0.5),
      score: txt(0, 26, '0', { fontFamily: FONT.VI_PIXEL, fontSize: '26px', color: C.paper }).setOrigin(1, 0.5),
      combo: txt(0, 42, '', { fontFamily: FONT.VI_PIXEL, fontSize: '22px', color: C.jade }).setOrigin(1, 0.5),
      postG: this.add.graphics(),
      post: this.add.container(0, 0),
      player: this.add.image(0, 0, 'disciple').setOrigin(0.5, 1),
      inputBox: this.add.rectangle(0, 0, 10, 10, 0x141022, 0.92).setStrokeStyle(2, 0xe0b44a, 0.9).setOrigin(0.5, 0),
      typed: txt(0, 0, '', { fontFamily: FONT.PINYIN, fontSize: '22px', color: C.dim }).setOrigin(0, 0.5),
      preview: txt(0, 0, '', { fontFamily: FONT.PINYIN, fontSize: '40px', color: C.paper, fontStyle: '500' }).setOrigin(0.5, 0.5),
      // Plex Mono: the only font with BOTH Vietnamese and pinyin caron vowels (ǎ ǐ ǒ ǔ) — feedback mixes both.
      feedback: txt(0, 0, '', { fontFamily: FONT.PINYIN, fontSize: '17px', color: C.paper, fontStyle: '500' }).setOrigin(0.5, 0.5),
      promptBg: this.add.rectangle(0, 0, 10, 10, 0x110e1c, 0.94).setStrokeStyle(1, 0x3a3166, 0.8).setOrigin(0.5, 0),
      targetHanzi: txt(0, 0, '', {
        fontFamily: FONT.HANZI,
        fontSize: '52px',
        color: C.paper,
        fontStyle: '700',
      }).setOrigin(0, 0.5),
      targetMeaning: txt(0, 0, '', { fontFamily: FONT.VI_BODY, fontSize: '18px', color: C.dim, fontStyle: '600' }).setOrigin(0, 0.5),
      help: txt(0, 0, 'Gõ pinyin + số thanh (san1)  ·  Enter: ra đòn  ·  Backspace: xoá  ·  Space: nghe lại  ·  Esc: tạm dừng', {
        fontFamily: FONT.VI_BODY,
        fontSize: '14px',
        color: C.dim,
      }).setOrigin(0.5, 0.5),
    }
    this.ui.promptBg.setDepth(18)
    this.ui.targetHanzi.setDepth(19)
    this.ui.targetMeaning.setDepth(19)

    this.ui.post.add(this.ui.postG)
    this.chips = this.add.particles(0, 0, 'chip', {
      speed: { min: 140, max: 380 },
      angle: { min: 200, max: 340 },
      lifespan: { min: 350, max: 700 },
      scale: { start: 2, end: 0.6 },
      rotate: { min: 0, max: 360 },
      gravityY: 900,
      emitting: false,
    })
    this.chips.setDepth(21)
    this.sparks = this.add.particles(0, 0, 'spark', {
      speed: { min: 120, max: 360 },
      angle: { min: 0, max: 360 },
      lifespan: { min: 300, max: 650 },
      scale: { start: 1.6, end: 0 },
      gravityY: 500,
      emitting: false,
    })
    this.sparks.setDepth(20)

    this.relayout()
    this.scale.on('resize', () => this.relayout())
    this.init_.bridge.toGame.on((cmd) => {
      if (cmd.type === 'pause') this.setPaused(true)
      if (cmd.type === 'resume') this.setPaused(false)
      if (cmd.type === 'quit') this.finish('quit')
    })
    this.init_.bridge.toShell.emit({ type: 'ready' })
  }

  private setPaused(v: boolean) {
    this.paused = v
    if (v) {
      this.tweens.pauseAll()
      this.time.paused = true
    } else {
      this.tweens.resumeAll()
      this.time.paused = false
    }
  }

  private relayout() {
    const L = this.layout()
    const g = this.ui.bg
    g.clear()
    // stage only (upper ~58%)
    g.fillStyle(0x15101f, 1).fillRect(0, 0, L.W, L.stageBottom)
    g.fillStyle(0x1c1527, 1)
    for (let x = 0; x < L.W; x += 96) g.fillRect(x, 56, 6, L.floorY - 56)
    g.fillStyle(0x241a2c, 1).fillRect(0, L.floorY - 30, L.W, 30) // skirting board
    // shoji windows with moonlight (far left & right so they never sit behind a talisman)
    for (const wx of [24, L.W - 24 - 120]) {
      g.fillStyle(0x2c2848, 1).fillRect(wx, 92, 120, 150)
      g.lineStyle(2, 0x0f0b16, 1)
      for (let i = 1; i < 3; i++) g.lineBetween(wx + i * 40, 92, wx + i * 40, 242)
      for (let i = 1; i < 4; i++) g.lineBetween(wx, 92 + i * 37.5, wx + 120, 92 + i * 37.5)
      g.strokeRect(wx, 92, 120, 150)
    }
    g.fillStyle(0xf3ead7, 0.22).fillCircle(L.W - 24 - 60, Math.min(150, L.floorY * 0.45), 22)
  // HUD band
    g.fillStyle(0x0b0916, 0.92).fillRect(0, 0, L.W, L.hudH)
    g.fillStyle(0x2e2650, 1).fillRect(0, L.hudH, L.W, 1)
    // floor plank (stage floor)
    g.fillStyle(0x3a2718, 1).fillRect(0, L.floorY, L.W, L.stageBottom - L.floorY)
    g.lineStyle(1, 0x2a1b10, 1)
    for (let y = L.floorY + 10; y < L.stageBottom; y += 12) g.lineBetween(0, y, L.W, y)
    // prompt + input bands (below stage — never overlap stage)
    g.fillStyle(0x0d0a14, 1).fillRect(0, L.promptTop, L.W, L.promptH)
    g.fillStyle(0x242038, 1).fillRect(0, L.promptTop, L.W, 1)
    g.fillStyle(0x0a0814, 1).fillRect(0, L.inputTop, L.W, L.H - L.inputTop)

    // the wooden post (mộc nhân thung), drawn in a container anchored at its base so it can wobble
    const pg = this.ui.postG
    pg.clear()
    const base = { x: L.postX, y: L.floorY }
    this.ui.post.setPosition(base.x, base.y)
    const rel = (p: { x: number; y: number }) => ({ x: p.x - base.x, y: p.y - base.y })
    const trunkW = 56
    pg.fillStyle(0x7a4f27, 1).fillRect(-trunkW / 2, L.postTop - base.y, trunkW, L.postH)
    pg.fillStyle(0xb07a43, 1).fillRect(-trunkW / 2 + 6, L.postTop - base.y, trunkW - 18, L.postH)
    pg.lineStyle(2, 0x5a3818, 1)
    for (let y = L.postTop - base.y + 20; y < 0; y += 26) pg.lineBetween(-trunkW / 2 + 10, y, -trunkW / 2 + 22, y + 8)
    pg.lineStyle(3, 0x0d0b14, 1).strokeRect(-trunkW / 2, L.postTop - base.y, trunkW, L.postH)
    pg.fillStyle(0x0d0b14, 1).fillRect(-trunkW / 2 - 10, -10, trunkW + 20, 10)
    for (let lane = 0; lane < LANES; lane++) {
      const p = rel(this.point(lane))
      const sx = p.x < 0 ? -trunkW / 2 : p.x > 0 ? trunkW / 2 : 0
      pg.lineStyle(14, 0x0d0b14, 1).lineBetween(sx, p.y, p.x, p.y)
      pg.lineStyle(10, 0x9a6a38, 1).lineBetween(sx, p.y, p.x, p.y)
    }

    this.ui.player.setPosition(L.playerX, L.floorY + 2).setScale(L.playerScale)
    this.ui.wave.setPosition(L.W / 2, L.hudH / 2)
    this.ui.score.setPosition(L.W - 16, L.hudH / 2)
    this.ui.combo.setPosition(L.W - 16, L.hudH + 2)
    const promptPad = 20
    const promptW = L.W - promptPad * 2
    this.ui.promptBg.setPosition(L.W / 2, L.promptTop + 4).setSize(promptW, L.promptH - 8)
    this.ui.targetHanzi.setPosition(promptPad + 12, L.promptTop + L.promptH / 2)
    this.ui.targetMeaning.setPosition(promptPad + 84, L.promptTop + L.promptH / 2 + 2)
    const boxW = Math.min(520, L.W - 48)
    const boxH = Math.min(58, L.inputH - 28)
    const boxY = L.inputTop + 10
    this.ui.inputBox.setPosition(L.W / 2, boxY).setSize(boxW, boxH).setDepth(22)
    this.ui.typed.setPosition(L.W / 2 - boxW / 2 + 16, boxY + boxH / 2)
    this.ui.preview.setPosition(L.W / 2, boxY + boxH / 2)
    this.ui.feedback.setPosition(L.W / 2, boxY + boxH + 18)
    this.ui.help.setPosition(L.W / 2, L.H - L.helpH / 2)
    this.ui.typed.setDepth(23)
    this.ui.preview.setDepth(23)
    this.ui.feedback.setDepth(23)

    this.layoutBoxes = [
      { id: 'stage', x: 0, y: L.hudH, w: L.W, h: L.stageBottom - L.hudH },
      { id: 'post', x: L.postX - trunkW / 2, y: L.postTop, w: trunkW, h: L.postH },
      {
        id: 'player',
        x: L.playerX - 40 * L.playerScale,
        y: L.floorY - 60 * L.playerScale,
        w: 80 * L.playerScale,
        h: 60 * L.playerScale,
      },
      { id: 'promptBand', x: 0, y: L.promptTop, w: L.W, h: L.promptH },
      { id: 'inputBox', x: L.W / 2 - boxW / 2, y: boxY, w: boxW, h: boxH },
      { id: 'hud', x: 0, y: 0, w: L.W, h: L.hudH },
    ]
    for (const [uid, v] of this.views) {
      const e = this.battle.state.enemies.find((x) => x.uid === uid)
      if (e) {
        const p = this.point(e.lane)
        v.root.setPosition(p.x, p.y)
      }
    }
  }

  /** Called by the shell's key layer (single window listener lives in React land). */
  enqueue(a: InputAction) {
    if (this.paused || this.ended) return
    if (a.type === 'char') sfx.key()
    pushInput(this.battle, a)
  }

  update(_time: number, delta: number) {
    if (this.frameTimes.length >= 600) this.frameTimes.shift()
    this.frameTimes.push(delta)
    if (this.paused || this.ended) return
    this.stepsTotal += advance(this.battle, this.acc, delta)
    for (const ev of this.battle.events.splice(0)) this.onEvent(ev)
    this.syncViews()
    this.syncHud()
  }

  private makeEnemyView(e: Enemy): EnemyView {
    const it = this.battle.items.get(e.itemId)!
    const res = this.init_.dpr
    const p = this.point(e.lane)
    // paper talisman pinned to the strike point
    const plate = this.add.rectangle(0, 0, 64, 64, 0xf3ead7, 1).setStrokeStyle(3, 0x0d0b14)
    const ring = this.add.graphics()
    const hanzi = this.add
      .text(0, 0, it.hanzi, { fontFamily: FONT.HANZI, fontSize: '40px', color: '#1a1220', fontStyle: '700', resolution: res })
      .setOrigin(0.5)
    const meaning = this.add
      .text(0, 44, this.battle.cfg.difficulty.showMeaning ? it.meaningVi : '', { fontFamily: FONT.VI_BODY, fontSize: '13px', color: C.paper, resolution: res, stroke: '#0d0b14', strokeThickness: 4 })
      .setOrigin(0.5, 0)
    const pinyin = this.add
      .text(0, -50, it.pinyin, { fontFamily: FONT.PINYIN, fontSize: '22px', color: C.gold, fontStyle: '500', resolution: res, stroke: '#0d0b14', strokeThickness: 5 })
      .setOrigin(0.5)
      .setVisible(e.revealed)
    const root = this.add.container(p.x, p.y, [ring, plate, hanzi, meaning, pinyin]).setDepth(10)
    root.setScale(0.2).setAngle(-8)
    this.tweens.add({ targets: root, scale: 1, angle: 0, duration: 200, ease: 'Back.Out' })
    return { root, sprite: plate, hanzi, meaning, pinyin, ring }
  }

  /** Fuse ring around each talisman: the remaining arc = time before the post strikes back. */
  private syncViews() {
    for (const e of this.battle.state.enemies) {
      const v = this.views.get(e.uid)
      if (!v) continue
      const left = Math.max(0, 1 - e.y)
      const color = e.y > 0.75 ? 0xff6b5e : e.y > 0.5 ? 0xe0b44a : 0x5fd3b0
      v.ring.clear()
      v.ring.lineStyle(6, 0x0d0b14, 0.9).strokeCircle(0, 0, 44)
      v.ring.lineStyle(4, color, 1)
      v.ring.beginPath()
      v.ring.arc(0, 0, 44, Phaser.Math.DegToRad(-90), Phaser.Math.DegToRad(-90 + 360 * left), false)
      v.ring.strokePath()
      if (e.y > 0.75) v.root.x = this.point(e.lane).x + Math.sin(this.battle.state.t / 30) * 1.5 // jitter = danger
    }
  }

  private syncHud() {
    const s = this.battle.state
    this.ui.hearts.forEach((h, i) => h.setTexture(i < s.hp ? 'heart' : 'heartEmpty'))
    this.ui.score.setText(String(s.score))
    this.ui.combo.setText(s.combo >= 2 ? `Liên hoàn x${s.combo}` : '')
    const waveTxt = s.wave < 0 ? 'Chuẩn bị' : `Hiệp ${s.wave + 1}/${this.battle.cfg.waves!.length}`
    if (this.ui.wave.text !== waveTxt) this.ui.wave.setText(waveTxt)
    const urgent = [...s.enemies].sort((a, b) => b.y - a.y)[0]
    if (urgent) {
      const it = this.battle.items.get(urgent.itemId)!
      this.ui.targetHanzi.setText(it.hanzi)
      this.ui.targetMeaning.setText(it.meaningVi)
    } else if (s.wave < 0) {
      this.ui.targetHanzi.setText('…')
      this.ui.targetMeaning.setText('Sẵn sàng — chờ mục tiêu treo lên cột gỗ')
    } else {
      this.ui.targetHanzi.setText('—')
      this.ui.targetMeaning.setText('Gõ pinyin theo thẻ trên cột')
    }
    if (s.buffer !== this.lastBuffer) {
      this.lastBuffer = s.buffer
      this.ui.typed.setText(s.buffer)
      this.ui.preview.setText(bufferPreview(s.buffer) || ' ')
      this.ui.typed.setVisible(s.buffer.length > 0)
    }
    if (!s.buffer) this.ui.preview.setText(' ')
    if (s.lastFeedback && s.lastFeedback.at !== this.lastFeedbackAt) {
      this.lastFeedbackAt = s.lastFeedback.at
      const color = s.lastFeedback.kind === 'ok' ? C.jade : s.lastFeedback.kind === 'tone' ? C.gold : C.red
      this.ui.feedback.setText(s.lastFeedback.textVi).setColor(color).setAlpha(1)
      this.tweens.add({ targets: this.ui.feedback, alpha: 0.55, delay: 1800, duration: 600 })
    }
  }

  private floatText(x: number, y: number, s: string, color: string, size = 26) {
    const t = this.add
      .text(x, y, s, { fontFamily: FONT.VI_PIXEL, fontSize: `${size}px`, color, resolution: this.init_.dpr, stroke: '#0d0b14', strokeThickness: 4 })
      .setOrigin(0.5)
      .setDepth(30)
    this.tweens.add({ targets: t, y: y - 50, alpha: 0, duration: 900, ease: 'Cubic.Out', onComplete: () => t.destroy() })
  }

  private onEvent(ev: SimEvent) {
    const reduce = false
    switch (ev.type) {
      case 'spawn':
        this.views.set(ev.enemy.uid, this.makeEnemyView(ev.enemy))
        break
      case 'play-audio':
        this.init_.voice(ev.itemId)
        break
      case 'wave-start': {
        sfx.wave()
        const L = this.layout()
        this.floatText(L.W / 2, L.hudH + 18, `Hiệp ${ev.wave + 1}`, C.gold, 30)
        break
      }
      case 'kill': {
        const v = this.views.get(ev.uid)
        this.views.delete(ev.uid)
        if (!v) break
        sfx.hit(ev.combo)
        const { x, y } = v.root
        const L = this.layout()
        // disciple steps in and strikes, then returns to stance
        const pl = this.ui.player
        pl.setTexture('disciplePunch')
        this.tweens.killTweensOf(pl)
        this.tweens.add({
          targets: pl,
          x: { from: L.playerX, to: L.playerX + 34 },
          duration: 70,
          yoyo: true,
          onComplete: () => pl.setTexture('disciple').setPosition(L.playerX, L.floorY + 2),
        })
        // impact streak from the fist to the strike point
        const fist = { x: L.playerX + 60, y: L.floorY - 45 }
        const streak = this.add.line(0, 0, fist.x, fist.y, x, y, 0xf3ead7).setOrigin(0, 0).setLineWidth(2).setDepth(25).setAlpha(0.8)
        this.tweens.add({ targets: streak, alpha: 0, duration: 140, onComplete: () => streak.destroy() })
        this.chips.explode(10 + Math.min(ev.combo, 10), x, y)
        this.sparks.explode(8 + Math.min(ev.combo, 10) * 2, x, y)
        // the post rocks a little (more with combo)
        const amp = Math.min(1.5 + ev.combo * 0.25, 5) * (v.root.x < L.postX ? 1 : -1)
        this.tweens.add({ targets: this.ui.post, angle: { from: amp, to: 0 }, duration: 380, ease: 'Elastic.Out' })
        if (!reduce) this.cameras.main.shake(70, 0.002 + Math.min(ev.combo, 10) * 0.0004)
        this.floatText(x, y - 64, `+${ev.gained}`, C.gold)
        if (ev.combo > 0 && ev.combo % 5 === 0) {
          this.floatText(L.postX, L.postTop + 10, `Liên hoàn ${ev.combo}!`, C.jade, 40)
          this.cameras.main.flash(120, 95, 211, 176)
        }
        // talisman tears off and flutters down
        this.tweens.add({ targets: v.root, y: y + 60, angle: 25, alpha: 0, scale: 0.8, duration: 320, ease: 'Quad.In', onComplete: () => v.root.destroy() })
        break
      }
      case 'tone-miss':
      case 'wrong': {
        sfx.wrong()
        this.cameras.main.shake(220, 0.01)
        this.cameras.main.flash(160, 200, 40, 40)
        const L = this.layout()
        this.floatText(L.playerX, L.floorY - 110, ev.type === 'tone-miss' ? 'Sai thanh!' : 'Trượt!', C.red, 30)
        this.ui.player.setTint(0xff5555)
        this.time.delayedCall(200, () => this.ui.player.clearTint())
        if (ev.uid !== null) {
          const v = this.views.get(ev.uid)
          v?.sprite && this.tweens.add({ targets: v.sprite, x: { from: -6, to: 6 }, duration: 50, yoyo: true, repeat: 3 })
        }
        break
      }
      case 'reveal': {
        const v = this.views.get(ev.uid)
        if (v) {
          v.pinyin.setVisible(true).setScale(1.6)
          this.tweens.add({ targets: v.pinyin, scale: 1, duration: 250, ease: 'Back.Out' })
        }
        break
      }
      case 'escape': {
        const v = this.views.get(ev.uid)
        this.views.delete(ev.uid)
        sfx.escape()
        const L = this.layout()
        // the post's arm "swings back": big wobble + you get knocked back
        this.tweens.add({ targets: this.ui.post, angle: { from: -7, to: 0 }, duration: 600, ease: 'Elastic.Out' })
        this.cameras.main.shake(280, 0.014)
        this.cameras.main.flash(220, 160, 0, 0)
        const pl = this.ui.player
        pl.setTint(0xff5555)
        this.tweens.add({ targets: pl, x: { from: L.playerX - 30, to: L.playerX }, duration: 300, ease: 'Quad.Out', onComplete: () => pl.clearTint() })
        if (v) {
          v.pinyin.setVisible(true)
          this.floatText(v.root.x, v.root.y - 80, ev.expectedMarked, C.red, 34)
          this.tweens.add({ targets: v.root, alpha: 0, duration: 500, delay: 250, onComplete: () => v.root.destroy() })
        }
        break
      }
      case 'hp':
        break
      case 'end': {
        const L = this.layout()
        if (ev.outcome === 'win') sfx.win()
        const t = this.add
          .text(L.W / 2, L.H * 0.4, ev.outcome === 'win' ? 'Phá ải!' : 'Thất thủ…', {
            fontFamily: FONT.VI_PIXEL,
            fontSize: '72px',
            color: ev.outcome === 'win' ? C.gold : C.red,
            resolution: this.init_.dpr,
            stroke: '#0d0b14',
            strokeThickness: 8,
          })
          .setOrigin(0.5)
          .setDepth(50)
        this.tweens.add({ targets: t, scale: { from: 2, to: 1 }, duration: 400, ease: 'Back.Out' })
        if (ev.outcome === 'win') this.sparks.explode(80, L.W / 2, L.H * 0.4)
        this.time.delayedCall(1300, () => this.finish())
        break
      }
    }
  }

  private finish(override?: 'quit') {
    if (this.ended) return
    this.ended = true
    this.init_.bridge.toShell.emit({ type: 'finished', result: toResult(this.battle, override) })
  }
}
