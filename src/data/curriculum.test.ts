import { describe, expect, it } from 'vitest'
import { chapters } from './chaptersFull'
import { getLesson } from './lessons'
import {
  cumulativeLessonConcepts,
  minLessonSlideForNode,
  nodeRequiresConcepts,
} from '../lib/curriculum'
import { CHAPTER_NODE_ORDER } from './nodeConcepts'
import { hsk1Chapters, hsk1Lessons, hsk1NodeOrder, hsk1NodeRequires } from './curriculum/generated/hsk1-bundle'
import { registerHsk1Lessons } from './lessons'
import { registerHsk1NodeRequires } from '../lib/hskNodeRequires'

registerHsk1Lessons(hsk1Lessons)
registerHsk1NodeRequires(hsk1NodeRequires)

const playableChapters = chapters.filter((ch) => !ch.comingSoon && ch.nodes.length > 0)

describe('curriculum concept coverage', () => {
  for (const ch of playableChapters) {
    const lesson = getLesson(ch.id)
    it(`${ch.id}: every node concept is taught in the lesson`, () => {
      expect(lesson, `missing lesson for ${ch.id}`).toBeTruthy()
      if (!lesson) return
      const allTaught = cumulativeLessonConcepts(lesson, lesson.slides.length - 1)
      for (const node of ch.nodes) {
        for (const c of nodeRequiresConcepts(node)) {
          expect(allTaught.has(c), `${node.id} needs ${c} but lesson never teaches it`).toBe(true)
        }
      }
    })

    it(`${ch.id}: node order ramp (first introduction of each concept)`, () => {
      if (!lesson) return
      const firstNodeForConcept = new Map<string, number>()
      ch.nodes.forEach((node, nodeIdx) => {
        for (const c of nodeRequiresConcepts(node)) {
          if (!firstNodeForConcept.has(c)) firstNodeForConcept.set(c, nodeIdx)
        }
      })
      for (const [concept, nodeIdx] of firstNodeForConcept) {
        const slideIdx = lesson.slides.findIndex((s) => (s.teachesConcepts ?? []).includes(concept as never))
        expect(slideIdx, `no lesson slide for ${concept}`).toBeGreaterThanOrEqual(0)
        const node = ch.nodes[nodeIdx]!
        const need = minLessonSlideForNode(lesson, node)
        expect(need, `${node.id} introduces ${concept} before lesson teaches it`).toBeLessThan(Number.POSITIVE_INFINITY)
      }
    })

    it(`${ch.id}: declared play order matches chapter nodes`, () => {
      const order = CHAPTER_NODE_ORDER[ch.id] ?? hsk1NodeOrder[ch.id]
      if (!order) return
      expect(ch.nodes.map((n) => n.id)).toEqual(order)
    })
  }

  it('HSK 1 units follow intro on catalog', () => {
    const ids = chapters.map((c) => c.id)
    const ch2 = ids.indexOf('ch2-jqx-radicals')
    const hsk1 = ids.indexOf(hsk1Chapters[0]!.id)
    expect(ch2).toBeGreaterThanOrEqual(0)
    expect(hsk1).toBeGreaterThan(ch2)
  })

  it('HSK 1 sample unit teaches vocab+grammar before nodes', () => {
    const ch = hsk1Chapters[0]!
    const lesson = getLesson(ch.id)!
    const vocabSlide = lesson.slides.findIndex((s) => s.id.endsWith('-s-vocab'))
    const grammarSlide = lesson.slides.findIndex((s) => s.id.endsWith('-s-grammar'))
    expect(vocabSlide).toBeGreaterThanOrEqual(0)
    expect(grammarSlide).toBeGreaterThan(vocabSlide)
    const boss = ch.nodes.find((n: (typeof ch.nodes)[number]) => ch.bossNodeIds.includes(n.id))!
    expect(minLessonSlideForNode(lesson, boss)).toBeGreaterThanOrEqual(grammarSlide)
  })

  it('ch1 first nodes are tone/pinyin before zh/z', () => {
    const ch = chapters.find((c) => c.id === 'ch1-zh-z-tones')!
    const first = ch.nodes.slice(0, 4).map((n) => n.id)
    expect(first).toEqual(['ch1-n09', 'ch1-n03', 'ch1-n09b', 'ch1-n01'])
  })

  it('ch1 lesson ramp: tones → strokes → structure → radicals', () => {
    const lesson = getLesson('ch1-zh-z-tones')!
    const idx = (id: string) => lesson.slides.findIndex((s) => s.id === id)
    expect(idx('ch1-s2')).toBeLessThan(idx('ch1-s-strokes'))
    expect(idx('ch1-s-strokes')).toBeLessThan(idx('ch1-s-structure'))
    expect(idx('ch1-s-structure')).toBeLessThan(idx('ch1-s-radicals'))
    expect(idx('ch1-s-initial-pairs')).toBeLessThan(idx('ch1-s-radicals'))
    const strokeNode = chapters
      .find((c) => c.id === 'ch1-zh-z-tones')!
      .nodes.find((n) => n.id === 'ch1-n04')!
    expect(minLessonSlideForNode(lesson, strokeNode)).toBeGreaterThanOrEqual(idx('ch1-s-structure'))
  })

  it('ch2 lesson teaches strokes/structure before radical drills', () => {
    const lesson = getLesson('ch2-jqx-radicals')!
    const idx = (id: string) => lesson.slides.findIndex((s) => s.id === id)
    expect(idx('ch2-s-strokes')).toBeLessThan(idx('ch2-s4'))
    expect(idx('ch2-s-structure')).toBeLessThan(idx('ch2-s4'))
  })
})