/**
 * Pure simulation of "Tỉ võ" (duel). Phaser-free, fixed-step, seeded.
 * Race the AI: every correct answer is YOUR strike; hesitate and the AI's charge bar fills and it strikes YOU.
 */
import type { ContentItem, DuelSpec, GameLaunchConfig, GameResult, ItemOutcome, MistakeRecord } from '../contract'
import { renderMarkedPinyin } from '../../lib/pinyinParser'
import { createRng, type Rng } from './rng'
import { FIXED_DT_MS } from './battle'

export type PromptKind = 'read' | 'meaning' | 'listen' | 'block'

export interface DuelOption {
  itemId: string
  /** main line shown on the button */
  main: string
  mainIsHanzi: boolean
  /** second line (pinyin and/or Vietnamese gloss) */
  sub: string
}

export interface DuelQuestion {
  qid: number
  kind: PromptKind
  itemId: string
  /** what the prompt panel shows (hanzi / Vietnamese / '' for listen) */
  promptMain: string
  promptSub: string
  options: DuelOption[]
  correctIndex: number
  shownAt: number
  /** opponent's telegraphed chiêu tủ: wrong/late = heavy damage, right = BLOCK */
  heavy: boolean
}

export type DuelInput = { type: 'pick'; index: number } | { type: 'replay-audio' }

export type DuelEvent =
  | { type: 'question'; q: DuelQuestion }
  | { type: 'player-hit'; damage: number; combo: number; firstStrike: boolean; super: boolean; itemId: string }
  | { type: 'wrong'; pickedIndex: number; correctIndex: number; damage: number; itemId: string }
  | { type: 'ai-hit'; damage: number; heavy: boolean; blockedHalf: boolean; itemId: string; correctIndex: number }
  | { type: 'ai-windup'; itemId: string; moveVi: string }
  | { type: 'block'; itemId: string }
  | { type: 'super-ready' }
  | { type: 'play-audio'; itemId: string }
  | { type: 'ko'; winner: 'player' | 'ai' }

export interface DuelState {
  t: number
  phase: 'intro' | 'fight' | 'ko'
  hp: number
  maxHp: number
  aiHp: number
  aiMaxHp: number
  combo: number
  maxCombo: number
  superMeter: number // 0..100
  firstStrikeDone: boolean
  defenseUpUntil: number
  aiCharge: number // 0..1
  aiStunnedUntil: number
  aiAttacks: number
  question: DuelQuestion | null
  lockedUntil: number
  nextQuestionAt: number
  recent: string[]
  qid: number
  score: number
  mistakes: MistakeRecord[]
  outcomes: Record<string, ItemOutcome>
}

export interface Duel {
  cfg: GameLaunchConfig
  spec: DuelSpec
  items: Map<string, ContentItem>
  rng: Rng
  state: DuelState
  queue: DuelInput[]
  events: DuelEvent[]
}

const INTRO_MS = 1300
const AFTER_HIT_MS = 420
const AFTER_WRONG_MS = 1200 // correct answer stays visible: the lesson
const DAMAGE = { base: 80, speedMax: 90, firstStrike: 60, wrong: 140, ai: 110, heavy: 230 }

export function createDuel(cfg: GameLaunchConfig): Duel {
  const spec = cfg.duel!
  return {
    cfg,
    spec,
    items: new Map(cfg.content.map((c) => [c.id, c])),
    rng: createRng(cfg.seed),
    queue: [],
    events: [],
    state: {
      t: 0,
      phase: 'intro',
      hp: spec.playerHp,
      maxHp: spec.playerHp,
      aiHp: spec.opponent.hp,
      aiMaxHp: spec.opponent.hp,
      combo: 0,
      maxCombo: 0,
      superMeter: 0,
      firstStrikeDone: false,
      defenseUpUntil: 0,
      aiCharge: 0,
      aiStunnedUntil: 0,
      aiAttacks: 0,
      question: null,
      lockedUntil: 0,
      nextQuestionAt: INTRO_MS,
      recent: [],
      qid: 0,
      score: 0,
      mistakes: [],
      outcomes: {},
    },
  }
}

export const pushDuelInput = (d: Duel, a: DuelInput) => void d.queue.push(a)

const outcome = (s: DuelState, id: string): ItemOutcome => (s.outcomes[id] ??= { itemId: id, seen: 0, correct: 0, wrong: 0 })

/** Meaning tokens used to forbid ambiguous distractors (二 "hai" vs 两 "hai"). */
const meaningTokens = (m: string) =>
  new Set(m.toLowerCase().split(/[,;()]/).map((x) => x.replace(/số \d+|số một/g, '').trim()).filter(Boolean))
function conflicts(a: ContentItem, b: ContentItem, kind: PromptKind): boolean {
  if (a.id === b.id) return true
  if (kind === 'read' && a.pinyin.replace(/\s/g, '') === b.pinyin.replace(/\s/g, '')) return true
  const ta = meaningTokens(a.meaningVi)
  for (const t of meaningTokens(b.meaningVi)) if (ta.has(t)) return true
  if (a.hanzi === b.hanzi) return true
  return false
}

function shuffle<T>(rng: Rng, arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = rng.int(i + 1)
    ;[a[i], a[j]] = [a[j]!, a[i]!]
  }
  return a
}

function pickItem(d: Duel, preferWeak: boolean): ContentItem {
  const s = d.state
  const all = [...d.items.values()].filter((i) => !s.recent.includes(i.id))
  const weak = new Set(d.spec.weakItemIds)
  if (preferWeak) {
    const w = all.filter((i) => weak.has(i.id))
    if (w.length) return d.rng.pick(w)
  }
  const bag: ContentItem[] = []
  for (const i of all) for (let k = 0; k < (weak.has(i.id) ? 3 : 1); k++) bag.push(i)
  return d.rng.pick(bag)
}

function optionFor(it: ContentItem, kind: PromptKind): DuelOption {
  if (kind === 'read') return { itemId: it.id, main: it.pinyin, mainIsHanzi: false, sub: `${it.meaningVi}${it.posVi ? ` · ${it.posVi}` : ''}` }
  return { itemId: it.id, main: it.hanzi, mainIsHanzi: true, sub: kind === 'meaning' ? it.pinyin : '' }
}

function makeQuestion(d: Duel): DuelQuestion {
  const s = d.state
  const spec = d.spec
  // Telegraphed heavy move: opponent's "chiêu tủ" is built from a weak word; you block by picking the right TONE.
  const heavy = (s.qid + 1) % spec.opponent.heavyEvery === 0 && spec.weakItemIds.length > 0
  let kind: PromptKind
  let it: ContentItem
  if (heavy) {
    it = pickItem(d, true)
    kind = it.rawPinyin.trim().split(/\s+/).length === 1 && /[1-4]$/.test(it.rawPinyin) ? 'block' : 'listen'
  } else {
    const m = spec.promptMix
    const r = d.rng.next() * (m.read + m.meaning + m.listen)
    kind = r < m.read ? 'read' : r < m.read + m.meaning ? 'meaning' : 'listen'
    it = pickItem(d, false)
    if (kind === 'listen' && !it.audio) kind = 'read'
  }
  s.recent = [it.id, ...s.recent].slice(0, 3)

  let options: DuelOption[]
  if (kind === 'block') {
    const base = it.rawPinyin.replace(/[1-5]$/, '')
    const correctTone = Number(it.rawPinyin.slice(-1))
    options = [1, 2, 3, 4].map((t) => ({
      itemId: t === correctTone ? it.id : `${it.id}#t${t}`,
      main: renderMarkedPinyin(`${base}${t}`),
      mainIsHanzi: false,
      sub: `thanh ${t}`,
    }))
  } else {
    const distract = shuffle(d.rng, [...d.items.values()].filter((o) => !conflicts(it, o, kind))).slice(0, 3)
    options = [it, ...distract].map((o) => optionFor(o, kind))
  }
  options = shuffle(d.rng, options)
  const correctIndex = options.findIndex((o) => o.itemId === it.id)

  const q: DuelQuestion = {
    qid: ++s.qid,
    kind,
    itemId: it.id,
    promptMain: kind === 'meaning' ? it.meaningVi : kind === 'listen' ? '' : it.hanzi,
    promptSub: kind === 'block' ? 'Đỡ chiêu! Chọn đúng thanh' : kind === 'listen' ? 'Nghe rồi chọn chữ' : kind === 'meaning' ? 'Chữ nào?' : 'Đọc là gì?',
    options,
    correctIndex,
    shownAt: s.t,
    heavy,
  }
  outcome(s, it.id).seen++
  d.events.push({ type: 'question', q })
  if (kind === 'listen' || kind === 'block' || kind === 'read') d.events.push({ type: 'play-audio', itemId: it.id })
  if (heavy) d.events.push({ type: 'ai-windup', itemId: it.id, moveVi: `Chiêu tủ «${it.hanzi}»` })
  return q
}

function damageAi(d: Duel, dmg: number) {
  d.state.aiHp = Math.max(0, d.state.aiHp - dmg)
}
function damagePlayer(d: Duel, dmg: number): { dealt: number; half: boolean } {
  const half = d.state.t < d.state.defenseUpUntil
  const dealt = half ? Math.round(dmg / 2) : dmg
  d.state.hp = Math.max(0, d.state.hp - dealt)
  return { dealt, half }
}
function mistake(d: Duel, itemId: string, rec: Omit<MistakeRecord, 'itemId' | 'atMs'>) {
  d.state.mistakes.push({ ...rec, itemId, atMs: Math.round(d.state.t) })
  outcome(d.state, itemId).wrong++
}

function answer(d: Duel, index: number) {
  const s = d.state
  const q = s.question
  if (!q || s.t < s.lockedUntil || index < 0 || index >= q.options.length) return
  const it = d.items.get(q.itemId)!
  if (index === q.correctIndex) {
    const o = outcome(s, q.itemId)
    o.correct++
    o.firstCorrectLatencyMs ??= Math.round(s.t - q.shownAt)
    let extraLock = 0
    if (q.heavy) {
      s.defenseUpUntil = s.t + 5000
      s.aiCharge = 0
      s.aiStunnedUntil = s.t + 1200
      s.combo++
      s.maxCombo = Math.max(s.maxCombo, s.combo)
      d.events.push({ type: 'block', itemId: q.itemId })
    } else {
      const latency = s.t - q.shownAt
      const speed = Math.max(0, 1 - Math.max(0, latency - 1200) / 4800) // full bonus < 1.2 s, none > 6 s
      let dmg = DAMAGE.base + Math.round(DAMAGE.speedMax * speed)
      dmg = Math.round(dmg * (1 + 0.1 * Math.min(s.combo, 10)))
      const firstStrike = !s.firstStrikeDone
      if (firstStrike) {
        dmg += DAMAGE.firstStrike
        s.firstStrikeDone = true
      }
      const isSuper = s.superMeter >= 100
      if (isSuper) {
        dmg *= 3
        s.superMeter = 0
        extraLock = 900 // cinematic
      } else {
        s.superMeter = Math.min(100, s.superMeter + 25)
        if (s.superMeter >= 100) d.events.push({ type: 'super-ready' })
      }
      s.combo++
      s.maxCombo = Math.max(s.maxCombo, s.combo)
      s.score += dmg
      damageAi(d, dmg)
      s.aiCharge = Math.max(0, s.aiCharge - 0.3) // hit-stun pushes the opponent's attack back
      s.aiStunnedUntil = s.t + (isSuper ? 1400 : 350)
      d.events.push({ type: 'player-hit', damage: dmg, combo: s.combo, firstStrike, super: isSuper, itemId: q.itemId })
      d.events.push({ type: 'play-audio', itemId: q.itemId })
    }
    s.lockedUntil = s.t + AFTER_HIT_MS + extraLock
  } else {
    const heavy = q.heavy
    const wrongScale = d.spec.wrongDamageScale ?? 1
    const raw = heavy ? DAMAGE.heavy : Math.round(DAMAGE.wrong * wrongScale)
    const { dealt } = damagePlayer(d, raw)
    s.combo = 0
    s.superMeter = Math.max(0, s.superMeter - 25)
    if (heavy) s.aiCharge = 0
    mistake(d, q.itemId, { kind: heavy ? 'block_fail' : 'wrong_pick', typed: q.options[index]!.main, expected: `${it.hanzi} ${it.pinyin}` })
    d.events.push({ type: 'wrong', pickedIndex: index, correctIndex: q.correctIndex, damage: dealt, itemId: q.itemId })
    s.lockedUntil = s.t + AFTER_WRONG_MS
  }
  s.nextQuestionAt = s.lockedUntil
  s.question = null
}

function aiStrike(d: Duel) {
  const s = d.state
  const q = s.question
  const heavy = q?.heavy ?? false
  const { dealt, half } = damagePlayer(d, heavy ? DAMAGE.heavy : DAMAGE.ai)
  s.aiAttacks++
  s.aiCharge = 0
  s.combo = 0
  if (q) {
    const it = d.items.get(q.itemId)!
    mistake(d, q.itemId, { kind: 'timeout', expected: `${it.hanzi} ${it.pinyin}` })
    d.events.push({ type: 'ai-hit', damage: dealt, heavy, blockedHalf: half, itemId: q.itemId, correctIndex: q.correctIndex })
    s.question = null
    s.lockedUntil = s.t + AFTER_WRONG_MS
    s.nextQuestionAt = s.lockedUntil
  }
}

export function stepDuel(d: Duel): void {
  const s = d.state
  if (s.phase === 'ko') return
  for (const a of d.queue.splice(0)) {
    if (a.type === 'pick' && s.phase === 'fight') answer(d, a.index)
    if (a.type === 'replay-audio' && s.question) d.events.push({ type: 'play-audio', itemId: s.question.itemId })
  }
  s.t += FIXED_DT_MS
  if (s.phase === 'intro') {
    if (s.t >= INTRO_MS) s.phase = 'fight'
    else return
  }
  if (s.aiHp <= 0 || s.hp <= 0) {
    s.phase = 'ko'
    d.events.push({ type: 'ko', winner: s.aiHp <= 0 ? 'player' : 'ai' })
    return
  }
  if (!s.question && s.t >= s.nextQuestionAt) s.question = makeQuestion(d)

  // AI charges only while a question is live and it is not stunned. Heavy moves wind up 40% faster.
  if (s.question && s.t >= s.aiStunnedUntil) {
    const rate = FIXED_DT_MS / d.spec.opponent.attackIntervalMs
    s.aiCharge += s.question.heavy ? rate * 1.4 : rate
    if (s.aiCharge >= 1) aiStrike(d)
  }
  if (s.aiHp <= 0 || s.hp <= 0) {
    s.phase = 'ko'
    d.events.push({ type: 'ko', winner: s.aiHp <= 0 ? 'player' : 'ai' })
  }
}

export function advanceDuel(d: Duel, acc: { ms: number }, frameDeltaMs: number, maxSteps = 5): number {
  acc.ms += Math.min(frameDeltaMs, 250)
  let n = 0
  while (acc.ms >= FIXED_DT_MS && n < maxSteps) {
    stepDuel(d)
    acc.ms -= FIXED_DT_MS
    n++
  }
  if (n === maxSteps) acc.ms = 0
  return n
}

export function duelResult(d: Duel, quit = false): GameResult {
  const s = d.state
  return {
    nodeId: d.cfg.nodeId,
    outcome: quit ? 'quit' : s.aiHp <= 0 ? 'win' : 'lose',
    score: s.score,
    maxCombo: s.maxCombo,
    hpLeft: s.hp,
    mistakes: s.mistakes,
    itemsSeen: Object.values(s.outcomes),
    durationMs: Math.round(s.t),
    seed: d.cfg.seed,
  }
}
