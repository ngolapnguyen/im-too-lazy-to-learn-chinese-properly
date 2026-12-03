import data from './hsk1-numbers.json'
import type { ContentItem, GameLaunchConfig } from '../game/contract'

export const NUMBER_ITEMS: ContentItem[] = data.words.map((w) => ({
  ...w,
  theoryRef: 'hsk1-u01-numbers/slide-numbers',
}))

const ids = (hz: string) => [...hz].map((h) => `hsk1:${h}`)

export function numbersLevel(seed = 20261203): GameLaunchConfig {
  return {
    nodeId: 'proto-hsk1-numbers-battle',
    mode: 'pinyin-battle',
    titleVi: 'Mộc nhân thung · Số đếm',
    content: NUMBER_ITEMS,
    seed,
    difficulty: { hp: 5, speedMul: 1, showMeaning: true, hintAfterMisses: 1 },
    waves: [
      { itemIds: ids('一二三四五'), count: 6, spawnEveryMs: 2600, fallSpeed: 0.055, maxAlive: 3 },
      { itemIds: ids('六七八九十'), count: 7, spawnEveryMs: 2300, fallSpeed: 0.065, maxAlive: 3 },
      { itemIds: ids('一二三四五六七八九十零两百'), count: 10, spawnEveryMs: 1900, fallSpeed: 0.075, maxAlive: 4 },
    ],
  }
}
