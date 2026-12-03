import Phaser from 'phaser'
import type { GameBridge } from '../../bus'
import type { GameLaunchConfig } from '../../contract'
import { advanceDuel, createDuel, duelResult, pushDuelInput, type Duel, type DuelEvent, type DuelInput, type DuelQuestion } from '../../sim/duel'
import { FONT } from '../fonts'
import { sfx } from '../../sfx'
import type { LayoutBox } from '../layoutProbe'

export interface FightInit {
  cfg: GameLaunchConfig
  bridge: GameBridge
  voice: (itemId: string) => void
  dpr: number
}

const C = { paper: '#f3ead7', dim: '#a79fb8', gold: '#e0b44a', red: '#ff6b5e', jade: '#5fd3b0', blue: '#8ea6ff' }
const KEY_LABEL = ['1 · H', '2 · J', '3 · K', '4 · L']

type Cell = {
  box: Phaser.GameObjects.Rectangle
  key: Phaser.GameObjects.Text
  main: Phaser.GameObjects.Text
  sub: Phaser.GameObjects.Text
}

export class FightScene extends Phaser.Scene {
  duel!: Duel
  private init_!: FightInit
  private acc = { ms: 0 }
  private paused = false
  private ended = false
  frameTimes: number[] = []
  stepsTotal = 0

  private g!: { bg: Phaser.GameObjects.Graphics; bars: Phaser.GameObjects.Graphics; dash: Phaser.GameObjects.Graphics; charge: Phaser.GameObjects.Graphics }
  private player!: Phaser.GameObjects.Image
  private ai!: Phaser.GameObjects.Image
  private t!: Record<
    'pName' | 'aName' | 'khi' | 'combo' | 'promptMain' | 'promptSub' | 'feedback' | 'aiTitle' | 'aiState' | 'aiMove' | 'defense' | 'help',
    Phaser.GameObjects.Text
  >
  private cells: Cell[] = []
  private sparks!: Phaser.GameObjects.Particles.ParticleEmitter
  private ghostHp = { p: 1, a: 1 }
  private q: DuelQuestion | null = null
  private aura?: Phaser.Tweens.Tween
  private windupTween?: Phaser.Tweens.Tween
  /** scene time until which a super cinematic is playing (K.O. waits for it) */
  private cinematicUntil = 0
  private layoutBoxes: LayoutBox[] = []
  private fighterScale = 2.35

  constructor() {
    super('fight')
  }

  init(data: FightInit) {
    this.init_ = data
    this.duel = createDuel(data.cfg)
    this.acc = { ms: 0 }
    this.paused = false
    this.ended = false
    this.cells = []
    this.q = null
    this.ghostHp = { p: 1, a: 1 }
    this.finished = false
  }

  private get W() {
    return this.scale.width / this.init_.dpr
  }
  private get H() {
    return this.scale.height / this.init_.dpr
  }
  private L() {
    const W = this.W
    const H = this.H
    const hudH = 50
    const stageBottom = Math.round(H * 0.56)
    const dashH = H - stageBottom
    const floorY = stageBottom - 8
    const split = Math.round(W * 0.62)
    const fighterScale = Math.min(2.9, Math.max(2.45, (floorY - hudH - 20) / 64))
    return { W, H, hudH, dashH, stageBottom, floorY, split, fighterScale, pX: W * 0.34, aX: W * 0.66 }
  }

  layoutProbe(): LayoutBox[] {
    return [...this.layoutBoxes]
  }

  create() {
    const dpr = this.init_.dpr
    this.cameras.main.setOrigin(0, 0).setZoom(dpr)
    const txt = (s: string, style: Phaser.Types.GameObjects.Text.TextStyle) => this.add.text(0, 0, s, { resolution: dpr, ...style })
    this.g = { bg: this.add.graphics(), bars: this.add.graphics().setDepth(30), dash: this.add.graphics().setDepth(40), charge: this.add.graphics().setDepth(41) }
    this.player = this.add.image(0, 0, 'f_idle').setOrigin(0.5, 1).setScale(2.35).setDepth(12)
    this.ai = this.add.image(0, 0, 'f_idle_ai').setOrigin(0.5, 1).setScale(2.35).setFlipX(true).setDepth(12)
    const spec = this.duel.spec
    const oppShort = spec.opponent.nameVi.length > 14 ? 'SƯ HUYNH' : spec.opponent.nameVi
    this.t = {
      pName: txt('ĐỆ TỬ', { fontFamily: FONT.VI_PIXEL, fontSize: '20px', color: C.paper }),
      aName: txt(oppShort, { fontFamily: FONT.VI_PIXEL, fontSize: '20px', color: C.paper }).setOrigin(1, 0),
      khi: txt('', { fontFamily: FONT.VI_PIXEL, fontSize: '1px', color: C.gold }),
      combo: txt('', { fontFamily: FONT.VI_PIXEL, fontSize: '28px', color: C.gold, stroke: '#0d0b14', strokeThickness: 5 }).setDepth(35),
      promptMain: txt('', { fontFamily: FONT.HANZI, fontSize: '44px', color: C.paper, fontStyle: '700' }).setOrigin(0, 0.5).setDepth(42),
      promptSub: txt('', { fontFamily: FONT.VI_BODY, fontSize: '15px', color: C.dim, fontStyle: '600' }).setOrigin(0, 0.5).setDepth(42),
      feedback: txt('', { fontFamily: FONT.PINYIN, fontSize: '16px', color: C.paper, fontStyle: '500' }).setOrigin(1, 0.5).setDepth(42),
      aiTitle: txt('ĐỐI THỦ', { fontFamily: FONT.VI_PIXEL, fontSize: '22px', color: C.dim }).setDepth(42),
      aiState: txt('', { fontFamily: FONT.VI_BODY, fontSize: '14px', color: C.paper, fontStyle: '600' }).setDepth(42),
      aiMove: txt('', { fontFamily: FONT.VI_PIXEL, fontSize: '26px', color: C.red }).setDepth(42),
      defense: txt('', { fontFamily: FONT.VI_PIXEL, fontSize: '22px', color: C.blue }).setDepth(42),
      help: txt('1–4 hoặc H J K L: ra đòn  ·  Space: nghe lại  ·  Esc: tạm dừng', { fontFamily: FONT.VI_BODY, fontSize: '13px', color: C.dim }).setOrigin(0.5, 1).setDepth(42),
    }
    for (let i = 0; i < 4; i++) {
      this.cells.push({
        box: this.add.rectangle(0, 0, 10, 10, 0x1b1530, 1).setStrokeStyle(2, 0x3a3166).setOrigin(0, 0).setDepth(41),
        key: txt(KEY_LABEL[i]!, { fontFamily: FONT.PINYIN, fontSize: '12px', color: C.gold }).setDepth(42),
        main: txt('', { fontFamily: FONT.HANZI, fontSize: '28px', color: C.paper }).setOrigin(0, 0.5).setDepth(42),
        sub: txt('', { fontFamily: FONT.PINYIN, fontSize: '13px', color: C.dim }).setOrigin(0, 0.5).setDepth(42),
      })
    }
    this.sparks = this.add.particles(0, 0, 'spark', {
      speed: { min: 160, max: 420 },
      angle: { min: 0, max: 360 },
      lifespan: { min: 250, max: 600 },
      scale: { start: 1.8, end: 0 },
      gravityY: 400,
      emitting: false,
    })
    this.sparks.setDepth(25)
    this.relayout()
    this.scale.on('resize', () => this.relayout())
    this.init_.bridge.toGame.on((cmd) => {
      if (cmd.type === 'pause') this.setPaused(true)
      if (cmd.type === 'resume') this.setPaused(false)
      if (cmd.type === 'quit') this.finish(true)
    })
    const introHold = import.meta.env?.VITE_E2E === '1' ? 320 : 700
    this.banner('TỈ VÕ!', C.gold, 52, introHold)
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
    const L = this.L()
    const g = this.g.bg
    g.clear()
    this.fighterScale = L.fighterScale
    this.player.setScale(L.fighterScale)
    this.ai.setScale(L.fighterScale).setFlipX(true)
    // dojo hall: back wall, pillars, banner, floor (stage only)
    g.fillStyle(0x15101f, 1).fillRect(0, 0, L.W, L.stageBottom)
    g.fillStyle(0x1c1527, 1)
    for (let x = 40; x < L.W; x += 120) g.fillRect(x, 70, 10, L.floorY - 70)
    g.fillStyle(0x3a1d24, 1).fillRect(L.W / 2 - 50, 84, 100, Math.max(60, L.floorY - 200))
    g.fillStyle(0x0d0b14, 1).fillRect(L.W / 2 - 50, 84, 100, 6)
    g.fillStyle(0x241a2c, 1).fillRect(0, L.floorY - 24, L.W, 24)
    g.fillStyle(0x3a2718, 1).fillRect(0, L.floorY, L.W, L.stageBottom - L.floorY)
    g.fillStyle(0x0b0916, 0.95).fillRect(0, 0, L.W, L.hudH)
    g.fillStyle(0x2e2650, 1).fillRect(0, L.hudH, L.W, 1)
    // dashboard background (below stage)
    g.fillStyle(0x0d0a18, 1).fillRect(0, L.stageBottom, L.W, L.dashH)
    g.fillStyle(0x2e2650, 1).fillRect(0, L.stageBottom, L.W, 2)

    this.player.setPosition(L.pX, L.floorY + 4)
    this.ai.setPosition(L.aX, L.floorY + 4)
    this.t.pName.setPosition(14, L.hudH + 2)
    this.t.aName.setPosition(L.W - 14, L.hudH + 2)
    this.t.combo.setPosition(14, L.hudH + 26)

    const top = L.stageBottom + 14
    const leftW = L.split - 24
    this.t.promptMain.setPosition(22, top + 6)
    this.t.promptSub.setPosition(22, top + 52)
    this.t.feedback.setPosition(L.split - 18, top + 12)
    const gridTop = top + 78
    const help = 24
    const cellH = Math.floor((L.H - gridTop - help - 6) / 2)
    const cellW = Math.floor((leftW - 10) / 2)
    this.cells.forEach((c, i) => {
      const x = 18 + (i % 2) * (cellW + 10)
      const y = gridTop + Math.floor(i / 2) * (cellH + 8)
      c.box.setPosition(x, y).setSize(cellW, cellH)
      c.key.setPosition(x + 10, y + 8)
      c.main.setPosition(x + 12, y + cellH * 0.4)
      c.sub.setPosition(x + 12, y + cellH * 0.68)
    })
    this.layoutCellTexts()
    const rx = L.split + 14
    const panelW = L.W - rx - 16
    this.t.aiTitle.setPosition(rx, top + 4).setText('ĐỐI THỦ')
    this.t.aiState.setPosition(rx, top + 30).setWordWrapWidth(panelW)
    this.t.aiMove.setPosition(rx, top + 64).setWordWrapWidth(panelW)
    this.t.defense.setPosition(rx, top + 100)
    this.t.help.setPosition(L.W / 2, L.H - 8)
    const fH = 72 * L.fighterScale
    const fW = 40 * L.fighterScale
    this.layoutBoxes = [
      { id: 'stage', x: 0, y: L.hudH, w: L.W, h: L.stageBottom - L.hudH },
      { id: 'player', x: L.pX - fW / 2, y: L.floorY - fH, w: fW, h: fH },
      { id: 'ai', x: L.aX - fW / 2, y: L.floorY - fH, w: fW, h: fH },
      { id: 'hpBarL', x: 16, y: 8, w: L.W / 2 - 70, h: 22 },
      { id: 'hpBarR', x: L.W / 2 + 30, y: 8, w: L.W / 2 - 70, h: 22 },
      { id: 'pName', x: 14, y: L.hudH + 2, w: 120, h: 22 },
      { id: 'aName', x: L.W - 154, y: L.hudH + 2, w: 140, h: 22 },
      { id: 'prompt', x: 18, y: top, w: L.split - 28, h: 70 },
      { id: 'answerGrid', x: 18, y: gridTop, w: leftW, h: cellH * 2 + 8 },
    ]
  }

  private layoutCellTexts() {
    for (const c of this.cells) {
      c.sub.x = c.main.x
      c.sub.y = c.main.y + Math.max(22, c.main.height + 2)
    }
  }

  enqueue(a: DuelInput) {
    if (this.paused || this.ended) return
    pushDuelInput(this.duel, a)
  }

  update(_t: number, delta: number) {
    if (this.frameTimes.length >= 600) this.frameTimes.shift()
    this.frameTimes.push(delta)
    if (this.paused || this.ended) return
    this.stepsTotal += advanceDuel(this.duel, this.acc, delta)
    for (const ev of this.duel.events.splice(0)) this.onEvent(ev)
    this.drawBars(delta)
  }

  private drawBars(delta: number) {
    const s = this.duel.state
    const L = this.L()
    const g = this.g.bars
    g.clear()
    const barW = L.W / 2 - 78
    const h = 14
    const barY = 10
    const p = s.hp / s.maxHp
    const a = s.aiHp / s.aiMaxHp
    const k = Math.min(1, delta / 400)
    this.ghostHp.p += (p - this.ghostHp.p) * k
    this.ghostHp.a += (a - this.ghostHp.a) * k
    // player bar (left)
    g.fillStyle(0x0d0b14, 1).fillRect(12, barY, barW + 8, h + 8)
    g.fillStyle(0x3a1d24, 1).fillRect(16, barY + 4, barW, h)
    g.fillStyle(0xf3ead7, 1).fillRect(16, barY + 4, barW * this.ghostHp.p, h)
    g.fillStyle(p > 0.3 ? 0x5fd3b0 : 0xff6b5e, 1).fillRect(16, barY + 4, barW * p, h)
    // AI bar (right)
    g.fillStyle(0x0d0b14, 1).fillRect(L.W - 20 - barW, barY, barW + 8, h + 8)
    g.fillStyle(0x3a1d24, 1).fillRect(L.W - 16 - barW, barY + 4, barW, h)
    g.fillStyle(0xf3ead7, 1).fillRect(L.W - 16 - barW * this.ghostHp.a, barY + 4, barW * this.ghostHp.a, h)
    g.fillStyle(0xe0b44a, 1).fillRect(L.W - 16 - barW * a, barY + 4, barW * a, h)
    // KHÍ (super meter) under player bar
    g.fillStyle(0x0d0b14, 1).fillRect(16, barY + h + 10, Math.min(180, barW), 10)
    g.fillStyle(s.superMeter >= 100 ? 0xffd465 : 0x8b6bd6, 1).fillRect(18, barY + h + 11, Math.min(176, barW - 4) * (s.superMeter / 100), 8)
    const c = this.g.charge
    c.clear()
    const rx = L.split + 14
    const cw = L.W - rx - 16
    const heavy = this.q?.heavy ?? false
    const chargeY = L.stageBottom + 108
    c.fillStyle(0x0d0b14, 1).fillRect(rx, chargeY, cw, 10)
    c.fillStyle(heavy ? 0xff6b5e : 0xe0b44a, 1).fillRect(rx + 2, chargeY + 2, (cw - 4) * Math.min(1, s.aiCharge), 6)
    const stunned = s.t < s.aiStunnedUntil
    this.t.aiState.setText(s.phase !== 'fight' ? '' : stunned ? 'Choáng, chưa ra đòn được' : heavy ? 'Đang tụ lực CHIÊU TỦ!' : 'Đang ra đòn… trả lời nhanh!')
    const def = s.defenseUpUntil - s.t
    this.t.defense.setText(def > 0 ? `THỦ + ${(def / 1000).toFixed(1)}s` : '')
    this.t.combo.setText(s.combo >= 2 ? `${s.combo} ĐÒN` : '')
  }

  private showQuestion(q: DuelQuestion) {
    this.q = q
    const it = this.duel.items.get(q.itemId)!
    const pm = this.t.promptMain
    if (q.kind === 'meaning') pm.setFontFamily(FONT.VI_BODY).setFontSize(30).setText(q.promptMain)
    else if (q.kind === 'listen') pm.setFontFamily(FONT.VI_PIXEL).setFontSize(40).setText('♪ Nghe…')
    else pm.setFontFamily(FONT.HANZI).setFontSize(44).setText(q.promptMain)
    this.t.promptSub.setText(q.heavy ? `${q.promptSub}  ·  chiêu tủ của đối thủ` : q.promptSub).setColor(q.heavy ? C.red : C.dim)
    this.t.feedback.setText('')
    void it
    q.options.forEach((o, i) => {
      const c = this.cells[i]!
      c.box.setFillStyle(0x1b1530, 1).setStrokeStyle(2, q.heavy ? 0x8a2a2a : 0x3a3166)
      c.main.setFontFamily(o.mainIsHanzi ? FONT.HANZI : FONT.PINYIN).setFontSize(o.mainIsHanzi ? 28 : 22).setText(o.main).setColor(C.paper)
      c.sub.setText(o.sub).setColor(C.dim)
      c.box.setAlpha(0).setScale(0.96)
      this.tweens.add({ targets: c.box, alpha: 1, scale: 1, duration: 120, delay: i * 25 })
    })
    this.layoutCellTexts()
  }

  private reveal(correct: number, picked: number | null) {
    this.cells.forEach((c, i) => {
      if (i === correct) c.box.setFillStyle(0x16382f, 1).setStrokeStyle(3, 0x5fd3b0)
      else if (i === picked) c.box.setFillStyle(0x3a1620, 1).setStrokeStyle(3, 0xff6b5e)
      else c.box.setAlpha(0.45)
    })
  }

  private floatText(x: number, y: number, s: string, color: string, size = 32) {
    const t = this.add
      .text(x, y, s, { fontFamily: FONT.VI_PIXEL, fontSize: `${size}px`, color, resolution: this.init_.dpr, stroke: '#0d0b14', strokeThickness: 5 })
      .setOrigin(0.5)
      .setDepth(50)
    this.tweens.add({ targets: t, y: y - 60, alpha: 0, duration: 900, ease: 'Cubic.Out', onComplete: () => t.destroy() })
  }

  private bannerKo() {
    const L = this.L()
    const b = this.add
      .text(L.W / 2, Math.max(72, L.floorY * 0.26), 'K.O.', {
        fontFamily: FONT.VI_PIXEL,
        fontSize: '96px',
        color: C.red,
        resolution: this.init_.dpr,
        stroke: '#0d0b14',
        strokeThickness: 8,
      })
      .setOrigin(0.5)
      .setDepth(65)
    this.tweens.chain({
      targets: b,
      tweens: [
        { scale: { from: 1.6, to: 1 }, alpha: { from: 0, to: 1 }, duration: 200, ease: 'Back.Out' },
        { alpha: 0, delay: 1100, duration: 250, onComplete: () => b.destroy() },
      ],
    })
  }

  private banner(s: string, color: string, size = 56, hold = 600) {
    const L = this.L()
    const b = this.add
      .text(L.W / 2, L.floorY * 0.42, s, { fontFamily: FONT.VI_PIXEL, fontSize: `${size}px`, color, resolution: this.init_.dpr, stroke: '#0d0b14', strokeThickness: 8 })
      .setOrigin(0.5)
      .setDepth(60)
    this.tweens.chain({
      targets: b,
      tweens: [
        { scale: { from: 1.8, to: 1 }, alpha: { from: 0, to: 1 }, duration: 200, ease: 'Back.Out' },
        { alpha: 0, delay: hold, duration: 250, onComplete: () => b.destroy() },
      ],
    })
  }

  /** attacker lunges, defender recoils + flashes; returns contact point */
  private strike(attacker: Phaser.GameObjects.Image, defender: Phaser.GameObjects.Image, ai: boolean, power = 1) {
    const dir = ai ? -1 : 1
    const base = attacker.x
    attacker.setTexture(ai ? 'f_punch_ai' : 'f_punch')
    this.tweens.killTweensOf(attacker)
    this.tweens.add({
      targets: attacker,
      x: base + dir * 46 * power,
      duration: 70,
      yoyo: true,
      ease: 'Quad.Out',
      onComplete: () => attacker.setTexture(ai ? 'f_idle_ai' : 'f_idle'),
    })
    const dBase = defender.x
    this.tweens.killTweensOf(defender)
    defender.setTint(0xffffff).setTintMode(Phaser.TintModes.FILL)
    this.time.delayedCall(60, () => defender.clearTint())
    this.tweens.add({ targets: defender, x: dBase + dir * 18 * power, duration: 90, yoyo: true, ease: 'Quad.Out' })
    const contact = { x: (attacker.x + defender.x) / 2 + dir * 20, y: defender.y - 100 }
    this.sparks.explode(Math.round(14 * power), contact.x, contact.y)
    this.cameras.main.shake(90 + 60 * power, 0.004 * power)
    return contact
  }

  private onEvent(ev: DuelEvent) {
    const L = this.L()
    switch (ev.type) {
      case 'question':
        this.showQuestion(ev.q)
        break
      case 'play-audio':
        this.init_.voice(ev.itemId)
        break
      case 'player-hit': {
        const it = this.duel.items.get(ev.itemId)!
        if (this.q) this.reveal(this.q.correctIndex, null)
        sfx.hit(ev.combo)
        if (ev.super) {
          this.superCinematic(ev.damage)
        } else {
          const p = this.strike(this.player, this.ai, false, 1 + Math.min(ev.combo, 8) * 0.08)
          this.floatText(p.x + 30, p.y - 20, `-${ev.damage}`, C.gold, 34)
        }
        if (ev.firstStrike) this.banner('TIÊN THỦ!', C.jade, 48, 500)
        this.t.feedback.setText(`${it.hanzi} ${it.pinyin}`).setColor(C.jade)
        break
      }
      case 'wrong': {
        const it = this.duel.items.get(ev.itemId)!
        this.reveal(ev.correctIndex, ev.pickedIndex)
        sfx.wrong()
        const p = this.strike(this.ai, this.player, true, 1.1)
        this.cameras.main.flash(160, 200, 30, 30)
        this.floatText(p.x - 30, p.y - 20, `-${ev.damage}`, C.red, 34)
        this.t.feedback.setText(`Sai! Đúng: ${it.hanzi} ${it.pinyin}`).setColor(C.red)
        this.endWindup()
        break
      }
      case 'ai-hit': {
        const it = this.duel.items.get(ev.itemId)!
        this.reveal(ev.correctIndex, null)
        sfx.escape()
        const p = this.strike(this.ai, this.player, true, ev.heavy ? 1.8 : 1.1)
        this.cameras.main.flash(ev.heavy ? 260 : 160, 200, 30, 30)
        this.floatText(p.x - 30, p.y - 20, `-${ev.damage}`, C.red, ev.heavy ? 44 : 34)
        if (ev.heavy) this.banner('TRÚNG CHIÊU TỦ!', C.red, 44, 500)
        this.t.feedback.setText(`Chậm! Đúng: ${it.hanzi} ${it.pinyin}`).setColor(C.red)
        this.endWindup()
        break
      }
      case 'ai-windup': {
        this.t.aiMove.setText(ev.moveVi)
        this.windupTween = this.tweens.add({ targets: this.ai, alpha: { from: 1, to: 0.55 }, duration: 160, yoyo: true, repeat: -1 })
        this.ai.setTint(0xff9a9a)
        sfx.wave()
        break
      }
      case 'block': {
        if (this.q) this.reveal(this.q.correctIndex, null)
        this.endWindup()
        this.player.setTexture('f_block')
        this.time.delayedCall(450, () => this.player.setTexture('f_idle'))
        this.hexShield(this.player.x + 54, this.player.y - 76)
        this.banner('ĐỠ! THỦ +', C.blue, 46, 450)
        this.tweens.add({ targets: this.ai, x: L.aX + 26, duration: 120, yoyo: true })
        sfx.hit(3)
        const it = this.duel.items.get(ev.itemId)!
        this.t.feedback.setText(`Đúng thanh: ${it.pinyin}`).setColor(C.blue)
        break
      }
      case 'super-ready': {
        this.floatText(this.player.x, this.player.y - 190, 'KHÍ ĐẦY!', C.gold, 30)
        this.aura?.stop()
        this.player.setTint(0xffe8a0)
        const sc = this.fighterScale
        this.aura = this.tweens.add({ targets: this.player, scale: { from: sc, to: sc * 1.04 }, duration: 260, yoyo: true, repeat: -1 })
        break
      }
      case 'ko': {
        this.ended = true
        const wait = Math.max(0, this.cinematicUntil - this.time.now)
        this.time.delayedCall(wait, () => this.playKo(ev.winner))
        break
      }
    }
  }

  private playKo(winner: 'player' | 'ai') {
    {
      {
        const win = winner === 'player'
        const loser = win ? this.ai : this.player
        this.t.aiTitle.setVisible(false)
        this.t.aiState.setVisible(false)
        this.t.aiMove.setText('')
        this.tweens.killTweensOf(loser)
        loser.clearTint()
        this.tweens.add({ targets: loser, angle: win ? 90 : -90, y: loser.y - 4, alpha: 0.85, duration: 500, ease: 'Bounce.Out' })
        this.cameras.main.shake(400, 0.012)
        this.bannerKo()
        if (win) sfx.win()
        this.time.delayedCall(1700, () => this.finish(false))
      }
    }
  }

  private endWindup() {
    this.windupTween?.stop()
    this.windupTween = undefined
    this.ai.setAlpha(1).clearTint()
    this.t.aiMove.setText('')
  }

  private hexShield(x: number, y: number) {
    const g = this.add.graphics().setDepth(26)
    const r = 70
    const pts = Array.from({ length: 6 }, (_, i) => new Phaser.Math.Vector2(x + r * Math.cos((Math.PI / 3) * i), y + r * Math.sin((Math.PI / 3) * i)))
    g.fillStyle(0x8ea6ff, 0.22).fillPoints(pts, true)
    g.lineStyle(4, 0x8ea6ff, 1).strokePoints(pts, true)
    this.tweens.add({ targets: g, alpha: 0, duration: 650, delay: 250, onComplete: () => g.destroy() })
  }

  private superCinematic(damage: number) {
    const L = this.L()
    this.aura?.stop()
    this.player.clearTint().setScale(this.fighterScale)
    const fast = import.meta.env?.VITE_E2E === '1'
    this.cinematicUntil = this.time.now + (fast ? 320 : 1100)
    if (fast) {
      const p = this.strike(this.player, this.ai, false, 2)
      this.floatText(p.x + 30, p.y - 30, `-${damage}`, C.gold, 52)
      return
    }
    const dim = this.add.rectangle(0, 0, L.W, L.stageBottom, 0x05040a, 0.78).setOrigin(0, 0).setDepth(9)
    const title = this.add
      .text(-20, L.floorY * 0.38, 'PHÁ SƠN QUYỀN', { fontFamily: FONT.VI_PIXEL, fontSize: '64px', color: C.gold, resolution: this.init_.dpr, stroke: '#0d0b14', strokeThickness: 8 })
      .setOrigin(1, 0.5)
      .setDepth(61)
    this.tweens.add({ targets: title, x: L.W / 2 + 230, duration: 260, ease: 'Cubic.Out' })
    // after-images while the disciple dashes in, then 3 hits
    for (let i = 1; i <= 3; i++) {
      const ghost = this.add.image(this.player.x - i * 26, this.player.y, 'f_punch').setOrigin(0.5, 1).setScale(2).setAlpha(0.5 - i * 0.12).setTint(0xe0b44a).setDepth(9)
      this.tweens.add({ targets: ghost, alpha: 0, duration: 500, onComplete: () => ghost.destroy() })
    }
    ;[0, 180, 360].forEach((d, i) =>
      this.time.delayedCall(250 + d, () => {
        const p = this.strike(this.player, this.ai, false, 1.6 + i * 0.3)
        if (i === 2) this.floatText(p.x + 30, p.y - 30, `-${damage}`, C.gold, 52)
      }),
    )
    this.time.delayedCall(1050, () => {
      this.tweens.add({ targets: [dim, title], alpha: 0, duration: 200, onComplete: () => (dim.destroy(), title.destroy()) })
    })
  }

  private finished = false
  private finish(quit: boolean) {
    if (this.finished) return
    this.finished = true
    this.ended = true
    this.init_.bridge.toShell.emit({ type: 'finished', result: duelResult(this.duel, quit) })
  }
}
