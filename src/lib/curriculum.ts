import type { Chapter, PuzzleNode } from '../types/game'
import type { ChapterLesson, LessonSlide } from '../data/lessons'
import type { ConceptId } from '../data/concepts'
import { NODE_TYPE_BASE } from '../data/concepts'
import { NODE_CONCEPT_REQUIRES } from '../data/nodeConcepts'
import { hsk1NodeRequires } from '../data/curriculum/generated/hsk1-bundle'

export function nodeRequiresConcepts(node: PuzzleNode): (ConceptId | string)[] {
  const hsk = hsk1NodeRequires[node.id]
  if (hsk?.length) return [...hsk]
  const explicit = NODE_CONCEPT_REQUIRES[node.id]
  if (explicit) return explicit
  const base = NODE_TYPE_BASE[node.type] ?? []
  return [...base]
}

export function slideTeachesConcepts(slide: LessonSlide): (ConceptId | string)[] {
  return slide.teachesConcepts ?? []
}

export function cumulativeLessonConcepts(lesson: ChapterLesson, throughSlideIndex: number): Set<string> {
  const set = new Set<string>()
  lesson.slides.forEach((s, i) => {
    if (i > throughSlideIndex) return
    for (const c of slideTeachesConcepts(s)) set.add(c)
  })
  return set
}

export function firstSlideTeachingConcept(lesson: ChapterLesson, concept: ConceptId | string): number {
  const idx = lesson.slides.findIndex((s) => slideTeachesConcepts(s).includes(concept))
  return idx === -1 ? Number.POSITIVE_INFINITY : idx
}

export function minLessonSlideForNode(lesson: ChapterLesson, node: PuzzleNode): number {
  const reqs = nodeRequiresConcepts(node)
  if (!reqs.length) return 0
  return Math.max(...reqs.map((c) => firstSlideTeachingConcept(lesson, c)))
}

export function reorderChapterNodes(ch: Chapter, order: string[]): Chapter {
  const byId = new Map(ch.nodes.map((n) => [n.id, n]))
  const nodes: PuzzleNode[] = []
  for (const id of order) {
    const n = byId.get(id)
    if (n) nodes.push(n)
  }
  for (const n of ch.nodes) {
    if (!nodes.includes(n)) nodes.push(n)
  }
  return { ...ch, nodes }
}