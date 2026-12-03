/**
 * Pure, Phaser-free simulation of "Đánh cột gỗ" (wooden-post drill, mode id 'pinyin-battle').
 * Each target = a talisman pinned on one of LANES strike points of the post; `y` = how far its
 * fuse has burned (0 fresh .. 1 → the post's arm swings back and hits you).
 * Advanced ONLY in fixed steps (FIXED_DT_MS). Renderer reads state + drains events.
 */
import type { ContentItem, GameLaunchConfig, GameResult, ItemOutcome, MistakeRecord } from '../contract'
import { comparePinyinInput, renderMarkedPinyin } from '../../lib/pinyinParser'
import { createRng, type Rng } from './rng'

export const FIXED_DT_MS = 1000 / 60
export const LANES = 5
const BETWEEN_WAVES_MS = 1600

export type InputAction =
  | { type: 'char'; ch: string }
  | { type: 'backspace' }
  | { type: 'clear' }
  | { type: 'submit' }
  | { type: 'replay-audio' }

export interface Enemy {
  uid: number
  itemId: string
  lane: number
  y: number // fuse progress 0 .. 1 (1 = post counter-strikes, HP -1)
  speed: number
  spawnedAt: number
  revealed: boolean
}

export type SimEvent =
  | { type: 'wave-start'; wave: number; total: number }
  | { type: 'spawn'; enemy: Enemy }
  | { type: 'kill'; uid: number; itemId: string; combo: number; gained: number }
  | { type: 'tone-miss'; uid: number; itemId: string; typedMarked: string; expectedMarked: string }
  | { type: 'wrong'; uid: number | null; itemId: string | null; typedMarked: string; expectedMarked: string | null }
  | { type: 'escape'; uid: number; itemId: string; expectedMarked: string }
  | { type: 'reveal'; uid: number }
  | { type: 'play-audio'; itemId: string }
  | { type: 'hp'; hp: number }
  | { type: 'end'; outcome: 'win' | 'lose' }

export type Phase = 'wave' | 'between' | 'won' | 'lost'

export interface BattleState {
  t: number
  phase: Phase
  phaseUntil: number
  hp: number
  maxHp: number
  score: number
  combo: number
  maxCombo: number
  wave: number
  spawnedInWave: number
  nextSpawnAt: number
  enemies: Enemy[]
  buffer: string
  nextUid: number
  mistakes: MistakeRecord[]
  outcomes: Record<string, ItemOutcome>
  missesByItem: Record<string, number>
  lastFeedback: { kind: 'ok' | 'tone' | 'wrong' | 'escape'; textVi: string; at: number } | null
}

export interface Battle {
  cfg: GameLaunchConfig
  state: BattleState
  items: Map<string, ContentItem>
  rng: Rng
  queue: InputAction[]
  events: SimEvent[]
}

export function createBattle(cfg: GameLaunchConfig): Battle {
  const items = new Map(cfg.content.map((c) => [c.id, c]))
  const state: BattleState = {
    t: 0,
    phase: 'between',
    phaseUntil: 900,
    hp: cfg.difficulty.hp,
    maxHp: cfg.difficulty.hp,
    score: 0,
    combo: 0,
    maxCombo: 0,
    wave: -1,
    spawnedInWave: 0,
    nextSpawnAt: 0,
    enemies: [],
    buffer: '',
    nextUid: 1,
    mistakes: [],
    outcomes: {},
    missesByItem: {},
    lastFeedback: null,
  }
  return { cfg, state, items, rng: createRng(cfg.seed), queue: [], events: [] }
}

export function pushInput(b: Battle, a: InputAction): void {
  b.queue.push(a)
}

const outcome = (s: BattleState, itemId: string): ItemOutcome =>
  (s.outcomes[itemId] ??= { itemId, seen: 0, correct: 0, wrong: 0 })

const marked = (it: ContentItem | undefined) => (it ? it.pinyin : '')

function damage(b: Battle, itemId: string | null, rec: Omit<MistakeRecord, 'atMs' | 'itemId'>) {
  const s = b.state
  s.hp = Math.max(0, s.hp - 1)
  s.combo = 0
  if (itemId) {
    s.mistakes.push({ ...rec, itemId, atMs: Math.round(s.t) })
    outcome(s, itemId).wrong++
    s.missesByItem[itemId] = (s.missesByItem[itemId] ?? 0) + 1
  }
  b.events.push({ type: 'hp', hp: s.hp })
}

function maybeReveal(b: Battle, e: Enemy) {
  const misses = b.state.missesByItem[e.itemId] ?? 0
  if (!e.revealed && misses >= b.cfg.difficulty.hintAfterMisses) {
    e.revealed = true
    b.events.push({ type: 'reveal', uid: e.uid })
  }
}

function lowest(enemies: Enemy[]): Enemy | undefined {
  return enemies.reduce<Enemy | undefined>((m, e) => (!m || e.y > m.y ? e : m), undefined)
}

function submit(b: Battle) {
  const s = b.state
  const typed = s.buffer.trim()
  s.buffer = ''
  if (!typed) return
  const typedMarked = renderMarkedPinyin(typed)
  const byDepth = [...s.enemies].sort((a, c) => c.y - a.y)

  const hit = byDepth.find((e) => comparePinyinInput(typed, b.items.get(e.itemId)!).ok)
  if (hit) {
    s.enemies = s.enemies.filter((e) => e !== hit)
    s.combo++
    s.maxCombo = Math.max(s.maxCombo, s.combo)
    const gained = 100 + 10 * Math.min(s.combo, 20) + Math.round((1 - hit.y) * 50)
    s.score += gained
    const o = outcome(s, hit.itemId)
    o.correct++
    o.firstCorrectLatencyMs ??= Math.round(s.t - hit.spawnedAt)
    s.lastFeedback = { kind: 'ok', textVi: `Trúng! ${b.items.get(hit.itemId)!.hanzi} = ${typedMarked}`, at: s.t }
    b.events.push({ type: 'kill', uid: hit.uid, itemId: hit.itemId, combo: s.combo, gained })
    b.events.push({ type: 'play-audio', itemId: hit.itemId })
    return
  }

  // Right syllable, wrong tone → the most valuable mistake to surface.
  const toneMiss = byDepth.find((e) => {
    const r = comparePinyinInput(typed, b.items.get(e.itemId)!)
    return !r.ok && r.kind === 'tone_mismatch'
  })
  if (toneMiss) {
    const exp = marked(b.items.get(toneMiss.itemId))
    damage(b, toneMiss.itemId, { kind: 'tone', typed, expected: exp })
    s.lastFeedback = { kind: 'tone', textVi: `Sai thanh: bạn gõ ${typedMarked}, đúng là ${exp}`, at: s.t }
    b.events.push({ type: 'tone-miss', uid: toneMiss.uid, itemId: toneMiss.itemId, typedMarked, expectedMarked: exp })
    maybeReveal(b, toneMiss)
    return
  }

  const target = lowest(s.enemies)
  const exp = target ? marked(b.items.get(target.itemId)) : null
  damage(b, target?.itemId ?? null, { kind: 'syllable', typed, expected: exp ?? '' })
  s.lastFeedback = {
    kind: 'wrong',
    textVi: target ? `Không trúng ai: ${typedMarked}. Con gần nhất là ${b.items.get(target.itemId)!.hanzi}` : `Không có mục tiêu: ${typedMarked}`,
    at: s.t,
  }
  b.events.push({ type: 'wrong', uid: target?.uid ?? null, itemId: target?.itemId ?? null, typedMarked, expectedMarked: exp })
  if (target) maybeReveal(b, target)
}

function applyInput(b: Battle, a: InputAction) {
  const s = b.state
  if (s.phase === 'won' || s.phase === 'lost') return
  switch (a.type) {
    case 'char':
      if (/^[a-z1-5 ]$/.test(a.ch) && s.buffer.length < 24) s.buffer += a.ch
      break
    case 'backspace':
      s.buffer = s.buffer.slice(0, -1)
      break
    case 'clear':
      s.buffer = ''
      break
    case 'submit':
      submit(b)
      break
    case 'replay-audio': {
      const t = lowest(s.enemies)
      if (t) b.events.push({ type: 'play-audio', itemId: t.itemId })
      break
    }
  }
}

function spawn(b: Battle) {
  const s = b.state
  const w = b.cfg.waves![s.wave]!
  const aliveItems = new Set(s.enemies.map((e) => e.itemId))
  const pool = w.itemIds.filter((id) => !aliveItems.has(id))
  const itemId = b.rng.pick(pool.length ? pool : w.itemIds)
  // Strike points on the wooden post are fixed: never put two talismans on the same point.
  const busy = new Set(s.enemies.map((e) => e.lane))
  const freeLanes = [...Array(LANES).keys()].filter((l) => !busy.has(l))
  if (!freeLanes.length) return
  const lane = b.rng.pick(freeLanes)
  const enemy: Enemy = {
    uid: s.nextUid++,
    itemId,
    lane,
    y: 0,
    speed: w.fallSpeed * b.cfg.difficulty.speedMul * (0.9 + b.rng.next() * 0.2),
    spawnedAt: s.t,
    revealed: (s.missesByItem[itemId] ?? 0) >= b.cfg.difficulty.hintAfterMisses,
  }
  s.enemies.push(enemy)
  s.spawnedInWave++
  outcome(s, itemId).seen++
  b.events.push({ type: 'spawn', enemy })
  b.events.push({ type: 'play-audio', itemId })
}

/** Advance exactly one fixed step. */
export function step(b: Battle): void {
  const s = b.state
  if (s.phase === 'won' || s.phase === 'lost') return
  for (const a of b.queue.splice(0)) applyInput(b, a)
  if (s.hp <= 0) return end(b, 'lose')

  s.t += FIXED_DT_MS
  const dt = FIXED_DT_MS / 1000

  if (s.phase === 'between') {
    if (s.t >= s.phaseUntil) {
      if (s.wave + 1 >= b.cfg.waves!.length) return end(b, 'win')
      s.wave++
      s.spawnedInWave = 0
      s.nextSpawnAt = s.t
      s.phase = 'wave'
      b.events.push({ type: 'wave-start', wave: s.wave, total: b.cfg.waves!.length })
    }
    return
  }

  const w = b.cfg.waves![s.wave]!
  if (s.spawnedInWave < w.count && s.t >= s.nextSpawnAt && s.enemies.length < w.maxAlive) {
    spawn(b)
    s.nextSpawnAt = s.t + w.spawnEveryMs / b.cfg.difficulty.speedMul
  }

  for (const e of s.enemies) e.y += e.speed * dt
  const escaped = s.enemies.filter((e) => e.y >= 1)
  if (escaped.length) {
    s.enemies = s.enemies.filter((e) => e.y < 1)
    for (const e of escaped) {
      const exp = marked(b.items.get(e.itemId))
      damage(b, e.itemId, { kind: 'escaped', expected: exp })
      s.lastFeedback = { kind: 'escape', textVi: `${b.items.get(e.itemId)!.hanzi} lọt qua! Đúng là ${exp}`, at: s.t }
      b.events.push({ type: 'escape', uid: e.uid, itemId: e.itemId, expectedMarked: exp })
    }
    if (s.hp <= 0) return end(b, 'lose')
  }

  if (s.spawnedInWave >= w.count && s.enemies.length === 0) {
    s.phase = 'between'
    s.phaseUntil = s.t + BETWEEN_WAVES_MS
  }
}

function end(b: Battle, o: 'win' | 'lose') {
  b.state.phase = o === 'win' ? 'won' : 'lost'
  b.events.push({ type: 'end', outcome: o })
}

/** Fixed-timestep driver: feed real frame delta, get N deterministic steps. */
export function advance(b: Battle, acc: { ms: number }, frameDeltaMs: number, maxSteps = 5): number {
  acc.ms += Math.min(frameDeltaMs, 250)
  let n = 0
  while (acc.ms >= FIXED_DT_MS && n < maxSteps) {
    step(b)
    acc.ms -= FIXED_DT_MS
    n++
  }
  if (n === maxSteps) acc.ms = 0 // spiral-of-death guard
  return n
}

export function toResult(b: Battle, outcomeOverride?: 'quit'): GameResult {
  const s = b.state
  return {
    nodeId: b.cfg.nodeId,
    outcome: outcomeOverride ?? (s.phase === 'won' ? 'win' : 'lose'),
    score: s.score,
    maxCombo: s.maxCombo,
    hpLeft: s.hp,
    mistakes: s.mistakes,
    itemsSeen: Object.values(s.outcomes),
    durationMs: Math.round(s.t),
    seed: b.cfg.seed,
  }
}

/** Marked preview of what the player is typing (san1 → sān). */
export function bufferPreview(buffer: string): string {
  if (!buffer.trim()) return ''
  return renderMarkedPinyin(buffer)
}
