import { chaptersBoot } from '../data/chapters'
import { chapterLessons, getLesson, introLessons } from '../data/lessons'
import type { PlayerSaveV3 } from './playerSave'
import { commitPlayerSave, loadPlayerSaveRaw, savePlayerSave } from './playerSave'
import { defaultFirstChapterId } from './freshStart'

const INTRO_CHAPTER_IDS = new Set(introLessons.map((l) => l.chapterId))

const CHAPTER_ALIASES: Record<string, string> = {
  ch1: 'ch1-zh-z-tones',
  'ch1-zh-z': 'ch1-zh-z-tones',
  'ch1-tones': 'ch1-zh-z-tones',
  ch2: 'ch2-jqx-radicals',
}

export function isDeferredHskChapterId(id: string): boolean {
  return /^hsk1-u\d+/i.test(id)
}

export function isKnownChapterId(id: string): boolean {
  if (!id) return false
  if (INTRO_CHAPTER_IDS.has(id) || chaptersBoot.some((c) => c.id === id)) return true
  return isDeferredHskChapterId(id)
}

export function repairChapterId(id: string | null | undefined): string {
  if (!id) return ''
  const trimmed = id.trim()
  if (CHAPTER_ALIASES[trimmed]) return CHAPTER_ALIASES[trimmed]!
  if (isKnownChapterId(trimmed)) return trimmed
  return defaultFirstChapterId()
}

function clampSlideIndex(chapterId: string, slideIndex: number): number {
  const lesson = getLesson(chapterId)
  if (!lesson) {
    if (isDeferredHskChapterId(chapterId)) return Math.max(0, slideIndex)
    return 0
  }
  const max = Math.max(0, lesson.slides.length - 1)
  return Math.max(0, Math.min(slideIndex, max))
}

function clampNodeIndex(chapterId: string, nodeIndex: number): number {
  const ch = chaptersBoot.find((c) => c.id === chapterId)
  if (!ch?.nodes?.length) {
    if (isDeferredHskChapterId(chapterId)) return Math.max(0, nodeIndex)
    return 0
  }
  return Math.max(0, Math.min(nodeIndex, ch.nodes.length - 1))
}

export type SaveRepairResult = {
  bundle: PlayerSaveV3
  dirty: boolean
  notes: string[]
}

export function repairSaveBundle(bundle: PlayerSaveV3): SaveRepairResult {
  const notes: string[] = []
  let dirty = false

  const settings = { ...bundle.settings }
  const progress = { ...bundle.progress }

  const lessonSlideProgress = { ...settings.lessonSlideProgress }
  for (const [chapterId, rawIdx] of Object.entries(lessonSlideProgress)) {
    const fixedChapter = repairChapterId(chapterId)
    const idx = typeof rawIdx === 'number' ? rawIdx : 0
  const clamped = clampSlideIndex(fixedChapter, idx)
    if (fixedChapter !== chapterId || clamped !== idx) {
      notes.push(`lessonSlideProgress ${chapterId}@${idx} → ${fixedChapter}@${clamped}`)
      dirty = true
      delete lessonSlideProgress[chapterId]
      if (isKnownChapterId(fixedChapter)) {
        lessonSlideProgress[fixedChapter] = Math.max(lessonSlideProgress[fixedChapter] ?? -1, clamped)
      }
    } else if (clamped !== idx) {
      notes.push(`lessonSlideProgress ${chapterId}: slide ${idx} → ${clamped}`)
      lessonSlideProgress[chapterId] = clamped
      dirty = true
    }
  }
  settings.lessonSlideProgress = lessonSlideProgress

  const lessonsSeen = { ...settings.lessonsSeen }
  for (const key of Object.keys(lessonsSeen)) {
    const fixed = repairChapterId(key)
    if (fixed !== key) {
      notes.push(`lessonsSeen key ${key} → ${fixed}`)
      lessonsSeen[fixed] = !!(lessonsSeen[fixed] || lessonsSeen[key])
      delete lessonsSeen[key]
      dirty = true
    }
    if (!isKnownChapterId(fixed)) {
      delete lessonsSeen[fixed]
      dirty = true
    }
  }
  settings.lessonsSeen = lessonsSeen

  const fixedChapterId = repairChapterId(progress.chapterId)
  if (fixedChapterId !== progress.chapterId) {
    notes.push(`progress.chapterId ${progress.chapterId || '(empty)'} → ${fixedChapterId}`)
    progress.chapterId = fixedChapterId
    dirty = true
  } else if (progress.chapterId && !isKnownChapterId(progress.chapterId)) {
    notes.push(`progress.chapterId cleared (unknown ${progress.chapterId})`)
    progress.chapterId = ''
    dirty = true
  }

  const clampedNode = progress.chapterId
    ? clampNodeIndex(progress.chapterId, progress.nodeIndex)
    : 0
  if (clampedNode !== progress.nodeIndex) {
    notes.push(`progress.nodeIndex ${progress.nodeIndex} → ${clampedNode}`)
    progress.nodeIndex = clampedNode
    dirty = true
  }

  progress.completedChapters = progress.completedChapters
    .map((id) => repairChapterId(id))
    .filter((id, i, arr) => isKnownChapterId(id) && arr.indexOf(id) === i)

  const chapterStars: Record<string, number> = {}
  for (const [id, stars] of Object.entries(progress.chapterStars ?? {})) {
    const fixed = repairChapterId(id)
    if (!isKnownChapterId(fixed)) continue
    chapterStars[fixed] = Math.max(chapterStars[fixed] ?? 0, stars)
    if (fixed !== id) dirty = true
  }
  progress.chapterStars = chapterStars

  return {
    bundle: { ...bundle, settings, progress },
    dirty,
    notes,
  }
}

/** Re-run slide clamps after lazy HSK lessons register (more getLesson targets). */
export function loadPlayerSave(): PlayerSaveV3 {
  const bundle = loadPlayerSaveRaw()
  const { bundle: repaired, dirty } = repairSaveBundle(bundle)
  if (dirty) savePlayerSave(repaired)
  return repaired
}

export function repairLessonSlidesAfterCurriculumLoad(): boolean {
  const bundle = loadPlayerSaveRaw()
  const { dirty, bundle: repaired } = repairSaveBundle(bundle)
  if (dirty) savePlayerSave(repaired)
  return dirty
}

export function repairAndCommitPlayerSave(): SaveRepairResult {
  const current = loadPlayerSaveRaw()
  const result = repairSaveBundle(current)
  if (result.dirty) savePlayerSave(result.bundle)
  return result
}

/** Settings UI: repair without clearing lesson/map progress. */
export function repairPlayerSavePreserveProgress(): SaveRepairResult {
  const result = repairAndCommitPlayerSave()
  commitPlayerSave({ settings: result.bundle.settings, progress: result.bundle.progress })
  return result
}

export function listLessonCatalogIds(): string[] {
  return chapterLessons().map((l) => l.chapterId)
}