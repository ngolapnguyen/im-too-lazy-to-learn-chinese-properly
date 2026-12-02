import type { Chapter } from '../../types/game'

function placeholder(level: number): Chapter {
  return {
    id: `hsk${level}-coming-soon`,
    phase: 1,
    track: 'hsk',
    hskLevel: level,
    comingSoon: true,
    title: `HSK ${level} · Sắp có`,
    mapLabel: `HSK ${level}`,
    theme: 'mountain',
    description: 'Chạy npm run generate-chapter -- ' + level + ' khi sẵn sàng nội dung.',
    warmupNodeIds: [],
    bossNodeIds: [],
    nodes: [],
  }
}

/** Levels 2–9 (HSK 3.0 nine-band map; vocabulary import uses MIT levels 2–7). */
export const hskPlaceholderChapters: Chapter[] = [2, 3, 4, 5, 6, 7, 8, 9].map(placeholder)