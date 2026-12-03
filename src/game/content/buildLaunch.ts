import type { Chapter } from '../../types/game'
import type { DifficultyPreset } from '../../types/settings'
import type { WordReviewCard } from '../../db/reviewDb'
import type { ContentItem, GameLaunchConfig, GameModeId } from '../contract'
import { NUMBER_ITEMS } from './levelNumbers'
import { chapterLessons } from '../../data/lessons'

export const GAME_SLICE_CHAPTER_ID = 'hsk1-u11-numbers'

const DUEL_AI: Record<DifficultyPreset, { attackIntervalMs: number; hp: number; wrongScale: number }> = {
  easy: { attackIntervalMs: 8000, hp: 1100, wrongScale: 0.45 },
  medium: { attackIntervalMs: 5200, hp: 1400, wrongScale: 1 },
  hard: { attackIntervalMs: 3600, hp: 1600, wrongScale: 1 },
}

function itemId(chapterId: string, hanzi: string) {
  return `${chapterId}:${hanzi}`
}

export function vocabToContent(chapterId: string, rows: { hanzi: string; pinyin: string; rawPinyin: string; meaningVi: string; hanViet?: string }[]): ContentItem[] {
  return rows.map((w) => ({
    id: itemId(chapterId, w.hanzi),
    hanzi: w.hanzi,
    pinyin: w.pinyin,
    rawPinyin: w.rawPinyin.replace(/\s+/g, ''),
    meaningVi: w.meaningVi,
    hanViet: w.hanViet ?? null,
    theoryRef: `${chapterId}-w-${w.hanzi}`,
  }))
}

export function chapterVocab(chapter: Chapter): ContentItem[] {
  const lesson = chapterLessons().find((l) => l.chapterId === chapter.id)
  const words: { hanzi: string; pinyin: string; rawPinyin: string; meaningVi: string; hanViet?: string }[] = []
  for (const slide of lesson?.slides ?? []) {
    const deck = slide.vocabDeck?.words ?? []
    for (const w of deck) words.push(w)
  }
  if (!words.length) {
    for (const n of chapter.nodes) {
      if (n.prompt.hanzi) {
        words.push({
          hanzi: n.prompt.hanzi,
          pinyin: n.prompt.pinyin ?? '',
          rawPinyin: n.prompt.rawPinyin ?? '',
          meaningVi: n.prompt.meaningVi ?? '',
          hanViet: n.prompt.hanViet,
        })
      }
    }
  }
  const seen = new Set<string>()
  return vocabToContent(
    chapter.id,
    words.filter((w) => {
      if (seen.has(w.hanzi)) return false
      seen.add(w.hanzi)
      return true
    }),
  )
}

export function pickWeakItemIds(content: ContentItem[], due: WordReviewCard[], limit = 5): string[] {
  const allowed = new Set(content.map((c) => c.id))
  const ranked = [...due]
    .filter((c) => allowed.has(itemId(c.chapterId, c.hanzi)) || allowed.has(`${GAME_SLICE_CHAPTER_ID}:${c.hanzi}`))
    .sort((a, b) => (b.card.lapses ?? 0) - (a.card.lapses ?? 0) || (b.card.difficulty ?? 0) - (a.card.difficulty ?? 0))
  const ids = ranked
    .map((c) => {
      const direct = itemId(c.chapterId, c.hanzi)
      if (allowed.has(direct)) return direct
      return [...allowed].find((id) => id.endsWith(`:${c.hanzi}`))
    })
    .filter((x): x is string => Boolean(x))
  const fill = content.slice(0, limit).map((c) => c.id)
  return [...new Set([...ids, ...fill])].slice(0, limit)
}

export function mergeDueContent(chapter: Chapter, _due: WordReviewCard[]): ContentItem[] {
  return chapterVocab(chapter)
}

const battleWaves = (ids: string[]) => {
  const chunk = (hz: string) => hz.split('').map((h) => ids.find((id) => id.endsWith(`:${h}`))!).filter(Boolean)
  const a = chunk('一二三四五')
  const b = chunk('六七八九十')
  const c = chunk('一二三四五六七八九十零两百').length ? chunk('一二三四五六七八九十零两百') : ids.slice(0, 10)
  return [
    { itemIds: a.length >= 3 ? a : ids.slice(0, 5), count: 6, spawnEveryMs: 2800, fallSpeed: 0.048, maxAlive: 3 },
    { itemIds: b.length >= 3 ? b : ids.slice(0, 8), count: 7, spawnEveryMs: 2400, fallSpeed: 0.058, maxAlive: 3 },
    { itemIds: c, count: 10, spawnEveryMs: 2100, fallSpeed: 0.065, maxAlive: 4 },
  ]
}

export function buildPinyinBattleLaunch(
  chapter: Chapter,
  seed: number,
  difficulty: DifficultyPreset,
): GameLaunchConfig {
  const numberContent = NUMBER_ITEMS.map((w) => ({
    ...w,
    id: itemId(chapter.id, w.hanzi),
    theoryRef: `${chapter.id}-s-vocab`,
  }))
  const ids = numberContent.map((c) => c.id)
  const speedMul = difficulty === 'easy' ? 0.88 : difficulty === 'hard' ? 1.12 : 1
  return {
    nodeId: `${chapter.id}-game-pinyin`,
    mode: 'pinyin-battle',
    titleVi: 'Đánh cột gỗ · Số đếm',
    content: numberContent,
    seed,
    difficulty: { hp: 5, speedMul, showMeaning: true, hintAfterMisses: 1 },
    waves: battleWaves(ids),
  }
}

export function buildDuelLaunch(
  chapter: Chapter,
  due: WordReviewCard[],
  seed: number,
  difficulty: DifficultyPreset,
): GameLaunchConfig {
  const content = mergeDueContent(chapter, due)
  const ai = DUEL_AI[difficulty]
  return {
    nodeId: `${chapter.id}-game-duel`,
    mode: 'duel',
    titleVi: 'Tỉ võ · Đơn 11',
    content,
    seed,
    difficulty: {
      hp: 1000,
      speedMul: difficulty === 'easy' ? 0.85 : 1,
      showMeaning: true,
      hintAfterMisses: 1,
    },
    duel: {
      opponent: { nameVi: 'SƯ HUYNH TRƯƠNG', heavyEvery: 4, attackIntervalMs: ai.attackIntervalMs, hp: ai.hp },
      playerHp: 1000,
      weakItemIds: pickWeakItemIds(content, due),
      promptMix: { read: 4, meaning: 3, listen: 2 },
      wrongDamageScale: ai.wrongScale,
    },
  }
}

export function buildGameLaunchQueue(
  chapter: Chapter,
  due: WordReviewCard[],
  seed: number,
  difficulty: DifficultyPreset,
  modes: GameModeId[] = ['pinyin-battle', 'duel'],
): GameLaunchConfig[] {
  const out: GameLaunchConfig[] = []
  if (modes.includes('pinyin-battle')) out.push(buildPinyinBattleLaunch(chapter, seed + 1, difficulty))
  if (modes.includes('duel')) out.push(buildDuelLaunch(chapter, due, seed + 2, difficulty))
  return out
}

export function isGameSliceChapter(chapterId: string) {
  return chapterId === GAME_SLICE_CHAPTER_ID
}