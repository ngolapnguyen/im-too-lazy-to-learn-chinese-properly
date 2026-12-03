import type { Chapter } from '../types/game'
import { getLesson } from '../data/lessons'
import { minLessonSlideForNode } from './curriculum'
import { nodeTypeLabel } from './nodeMeta'
import type { NodeType } from '../types/game'

export type MapNodeState = 'done' | 'cur' | 'lock' | 'boss'

export interface ChapterMapNode {
  key: string
  label: string
  sub?: string
  x: number
  y: number
  state: MapNodeState
  action: 'lesson' | 'play' | 'boss'
  nodeIndex?: number
  unlocked: boolean
}

const POSITIONS: [number, number][] = [
  [12, 74],
  [30, 32],
  [50, 72],
  [70, 32],
  [88, 70],
]

export function chapterMapNodes(
  ch: Chapter,
  opts: {
    lessonDone: boolean
    lessonSlideProgress: number
    progressNodeIndex: number
    focusIndex: number
    chapterCompleted: boolean
  },
): ChapterMapNode[] {
  const bossIdx = ch.nodes.findIndex((n) => ch.bossNodeIds[0] === n.id)
  const playIndices = [
    0,
    Math.max(1, Math.floor(ch.nodes.length * 0.35)),
    Math.max(2, Math.floor(ch.nodes.length * 0.65)),
    bossIdx >= 0 ? bossIdx : ch.nodes.length - 1,
  ]

  const defs = [
    { key: 'lesson', label: 'Bài học', sub: ch.mapLabel, action: 'lesson' as const },
    ...playIndices.slice(0, 3).map((nodeIndex, i) => ({
      key: `node-${nodeIndex}`,
      label: `Ải ${i + 1}`,
      sub: ch.nodes[nodeIndex]?.type
        ? nodeTypeLabel(ch.nodes[nodeIndex]!.type as NodeType)
        : `Ải ${nodeIndex + 1}`,
      action: 'play' as const,
      nodeIndex,
    })),
    {
      key: 'boss',
      label: 'Boss',
      sub: 'Ải cuối',
      action: 'boss' as const,
      nodeIndex: bossIdx >= 0 ? bossIdx : ch.nodes.length - 1,
    },
  ]

  return defs.map((d, i) => {
    const [x, y] = POSITIONS[i]!
    let done = false
  let unlocked = true

    if (d.action === 'lesson') {
      done = opts.lessonDone
      unlocked = true
    } else {
      const idx = d.nodeIndex ?? 0
      const node = ch.nodes[idx]
      const lesson = getLesson(ch.id)
      const minSlide = node && lesson ? minLessonSlideForNode(lesson, node) : 0
      const slideOk = opts.lessonDone || opts.lessonSlideProgress >= minSlide
      done = opts.chapterCompleted || opts.progressNodeIndex > idx
      unlocked =
        slideOk &&
        (i === 1 || opts.progressNodeIndex >= (defs[i - 1] as { nodeIndex?: number }).nodeIndex!)
      if (d.action === 'boss') {
        unlocked =
          (opts.lessonDone || opts.lessonSlideProgress >= minSlide) &&
          (opts.chapterCompleted || opts.progressNodeIndex >= playIndices[2]!)
      }
      if (i === 1) unlocked = slideOk
    }

    let state: MapNodeState = 'lock'
    if (d.action === 'boss' && (opts.focusIndex === i || opts.progressNodeIndex === d.nodeIndex)) {
      state = 'boss'
    } else if (done) {
      state = 'done'
    } else if (opts.focusIndex === i) {
      state = d.action === 'boss' ? 'boss' : 'cur'
    } else if (d.action !== 'lesson' && opts.progressNodeIndex === d.nodeIndex) {
      state = d.action === 'boss' ? 'boss' : 'cur'
    } else if (!unlocked) {
      state = 'lock'
    } else {
      state = 'cur'
    }

    if (opts.focusIndex === i) {
      state = d.action === 'boss' ? 'boss' : done ? 'done' : 'cur'
    }

    return { ...d, x, y, state, unlocked }
  })
}

export function mapPathPoints(nodes: ChapterMapNode[]): string {
  return nodes.map((n) => `${(n.x / 100) * 760},${(n.y / 100) * 520}`).join(' ')
}