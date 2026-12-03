import { describe, expect, it } from 'vitest'
import { GAME_SLICE_CHAPTER_ID, buildGameLaunchQueue, isGameSliceChapter } from './buildLaunch'
import type { Chapter } from '../../types/game'

const stubChapter: Chapter = {
  id: GAME_SLICE_CHAPTER_ID,
  phase: 1,
  title: 'Số',
  description: 'test',
  theme: 'bamboo',
  mapLabel: 'Số',
  warmupNodeIds: [],
  nodes: [
    {
      id: 'n1',
      chapterId: GAME_SLICE_CHAPTER_ID,
      type: 'VISUAL_DISCRIMINATION',
      prompt: { hanzi: '一', pinyin: 'yī', rawPinyin: 'yi1', meaningVi: 'một' },
      options: [],
    },
  ],
  bossNodeIds: [],
  lessonDeckIds: [],
}

describe('buildLaunch', () => {
  it('flags slice chapter', () => {
    expect(isGameSliceChapter(GAME_SLICE_CHAPTER_ID)).toBe(true)
    expect(isGameSliceChapter('ch1-zh-z-tones')).toBe(false)
  })

  it('queues battle then duel', () => {
    const q = buildGameLaunchQueue(stubChapter, [], 42, 'easy')
    expect(q.map((c) => c.mode)).toEqual(['pinyin-battle', 'duel'])
    expect(q[1]!.duel?.wrongDamageScale).toBeLessThan(1)
  })
})