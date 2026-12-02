import type { NodeAttemptRecord, ProgressSnapshot } from '../types/game'
import type { WordReviewCard } from '../db/reviewDb'
import { clearReviewCards, dumpReviewCards, importReviewCards } from '../db/reviewDb'
import type { GameSettings } from '../types/settings'
import { DEFAULT_SETTINGS } from '../types/settings'
import { migrateSettingsRaw, SETTINGS_STORAGE_KEY } from './settingsStorage'
import { PROGRESS_STORAGE_KEY, migrateProgressRaw } from './storage'

export const PLAYER_SAVE_KEY = 'hvn-player-save-v3'
export const PLAYER_SAVE_SCHEMA = 3 as const

export type PlayerSaveV3 = {
  schemaVersion: typeof PLAYER_SAVE_SCHEMA
  savedAt: number
  settings: GameSettings
  progress: ProgressSnapshot
  nodeAttempts: Record<string, NodeAttemptRecord>
}

function emptyBundle(): PlayerSaveV3 {
  return {
    schemaVersion: PLAYER_SAVE_SCHEMA,
    savedAt: Date.now(),
    settings: { ...DEFAULT_SETTINGS },
    progress: {
      chapterId: '',
      nodeIndex: 0,
      hp: DEFAULT_SETTINGS.hp,
      combo: 0,
      bossHp: DEFAULT_SETTINGS.bossHp,
      bossRetries: 0,
      reviewQueue: [],
      completedChapters: [],
      chapterStars: {},
      lastPlayedAt: Date.now(),
    },
    nodeAttempts: {},
  }
}

function mergeBundles(base: PlayerSaveV3, patch: Partial<PlayerSaveV3>): PlayerSaveV3 {
  return {
    schemaVersion: PLAYER_SAVE_SCHEMA,
    savedAt: patch.savedAt ?? Date.now(),
    settings: { ...base.settings, ...patch.settings },
    progress: {
      ...base.progress,
      ...patch.progress,
      chapterStars: { ...base.progress.chapterStars, ...patch.progress?.chapterStars },
      reviewQueue: patch.progress?.reviewQueue ?? base.progress.reviewQueue,
      completedChapters: patch.progress?.completedChapters ?? base.progress.completedChapters,
    },
    nodeAttempts: { ...base.nodeAttempts, ...patch.nodeAttempts },
  }
}

/** Merge legacy v1 progress + v2 settings into v3 without dropping fields. */
export function loadPlayerSaveRaw(): PlayerSaveV3 {
  try {
    const rawV3 = localStorage.getItem(PLAYER_SAVE_KEY)
    if (rawV3) {
      const parsed = JSON.parse(rawV3) as Partial<PlayerSaveV3>
      if (parsed.schemaVersion === PLAYER_SAVE_SCHEMA) {
        const base = emptyBundle()
        const merged = mergeBundles(base, {
          savedAt: parsed.savedAt ?? Date.now(),
          settings: migrateSettingsRaw((parsed.settings ?? {}) as GameSettings),
          progress: migrateProgressRaw((parsed.progress ?? {}) as ProgressSnapshot),
          nodeAttempts: parsed.nodeAttempts ?? {},
        })
        return merged
      }
    }
  } catch {
    /* fall through */
  }

  const settingsRaw = localStorage.getItem(SETTINGS_STORAGE_KEY)
  const progressRaw = localStorage.getItem(PROGRESS_STORAGE_KEY)
  const base = emptyBundle()
  let bundle = base

  if (settingsRaw) {
    try {
      bundle = mergeBundles(bundle, {
        settings: migrateSettingsRaw(JSON.parse(settingsRaw) as GameSettings),
      })
    } catch {
      /* keep defaults */
    }
  }

  if (progressRaw) {
    try {
      const progress = migrateProgressRaw(JSON.parse(progressRaw) as ProgressSnapshot)
      bundle = mergeBundles(bundle, { progress })
    } catch {
      /* keep */
    }
  }

  const v1 = localStorage.getItem('chinese-puzzle-settings-v1')
  if (v1 && !settingsRaw) {
    try {
      bundle = mergeBundles(bundle, {
        settings: migrateSettingsRaw(JSON.parse(v1) as GameSettings),
      })
    } catch {
      /* keep */
    }
  }

  if (settingsRaw || progressRaw || v1) {
    savePlayerSave(bundle)
  }
  return bundle
}

export function commitPlayerSave(
  patch: Partial<Pick<PlayerSaveV3, 'settings' | 'progress' | 'nodeAttempts'>>,
): PlayerSaveV3 {
  const current = loadPlayerSaveRaw()
  const next = mergeBundles(current, {
    ...patch,
    savedAt: Date.now(),
  })
  savePlayerSave(next)
  return next
}

export function lastSavedAt(): number {
  // savedAt reads legacy mirror without full repair pass
  return loadPlayerSaveRaw().savedAt
}

export function savePlayerSave(bundle: PlayerSaveV3): void {
  const next: PlayerSaveV3 = {
    ...bundle,
    schemaVersion: PLAYER_SAVE_SCHEMA,
    savedAt: Date.now(),
    settings: migrateSettingsRaw(bundle.settings),
    progress: migrateProgressRaw(bundle.progress),
    nodeAttempts: bundle.nodeAttempts ?? {},
  }
  localStorage.setItem(PLAYER_SAVE_KEY, JSON.stringify(next))
  localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(next.settings))
  localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next.progress))
}

export function exportPlayerSaveJson(): string {
  return JSON.stringify(loadPlayerSaveRaw(), null, 2)
}

export function importPlayerSaveJson(raw: string, mode: 'merge' | 'replace' = 'merge'): PlayerSaveV3 {
  const parsed = JSON.parse(raw) as Partial<PlayerSaveV3>
  if (!parsed || typeof parsed !== 'object') throw new Error('invalid-save')

  const incoming: PlayerSaveV3 = {
    schemaVersion: PLAYER_SAVE_SCHEMA,
    savedAt: parsed.savedAt ?? Date.now(),
    settings: migrateSettingsRaw((parsed.settings ?? parsed) as GameSettings),
    progress: migrateProgressRaw((parsed.progress ?? {}) as ProgressSnapshot),
    nodeAttempts: parsed.nodeAttempts ?? {},
  }

  if (mode === 'replace') {
    savePlayerSave(incoming)
    return incoming
  }

  const current = loadPlayerSaveRaw()
  const mergedLessonSlides = {
    ...current.settings.lessonSlideProgress,
    ...incoming.settings.lessonSlideProgress,
  }
  for (const k of Object.keys(mergedLessonSlides)) {
    mergedLessonSlides[k] = Math.max(
      current.settings.lessonSlideProgress[k] ?? -1,
      incoming.settings.lessonSlideProgress[k] ?? -1,
    )
  }

  const merged: PlayerSaveV3 = mergeBundles(current, {
    settings: {
      ...incoming.settings,
      lessonsSeen: { ...current.settings.lessonsSeen, ...incoming.settings.lessonsSeen },
      lessonSlideProgress: mergedLessonSlides,
      nodeTypesPracticed: {
        ...current.settings.nodeTypesPracticed,
        ...incoming.settings.nodeTypesPracticed,
      },
    },
    progress: {
      ...incoming.progress,
      completedChapters: [
        ...new Set([
          ...current.progress.completedChapters,
          ...incoming.progress.completedChapters,
        ]),
      ],
      chapterStars: { ...current.progress.chapterStars, ...incoming.progress.chapterStars },
      reviewQueue: [...current.progress.reviewQueue, ...incoming.progress.reviewQueue],
      nodeIndex: Math.max(current.progress.nodeIndex, incoming.progress.nodeIndex),
    },
    nodeAttempts: { ...current.nodeAttempts, ...incoming.nodeAttempts },
  })

  savePlayerSave(merged)
  return merged
}

export function clearAllPlayerSave(): void {
  localStorage.removeItem(PLAYER_SAVE_KEY)
  localStorage.removeItem(SETTINGS_STORAGE_KEY)
  localStorage.removeItem(PROGRESS_STORAGE_KEY)
  localStorage.removeItem('chinese-puzzle-settings-v1')
  localStorage.removeItem('chinese-puzzle-progress-v1')
  void clearReviewCards()
}

export async function exportFullPlayerSaveJson(): Promise<string> {
  const reviewWords = await dumpReviewCards()
  const { loadPlayerSave } = await import('./saveRepair')
  return JSON.stringify({ ...loadPlayerSave(), reviewWords }, null, 2)
}

export async function importFullPlayerSaveJson(raw: string, mode: 'merge' | 'replace' = 'merge'): Promise<PlayerSaveV3> {
  const parsed = JSON.parse(raw) as Partial<PlayerSaveV3> & { reviewWords?: WordReviewCard[] }
  const { reviewWords, ...rest } = parsed
  const bundle = importPlayerSaveJson(JSON.stringify(rest), mode)
  if (reviewWords?.length) {
    if (mode === 'replace') await clearReviewCards()
    await importReviewCards(reviewWords)
  }
  return bundle
}

if (typeof import.meta !== 'undefined' && import.meta.env?.VITE_E2E === '1' && typeof window !== 'undefined') {
  ;(
    window as unknown as {
      __playerSave?: {
        exportFullPlayerSaveJson: typeof exportFullPlayerSaveJson
        importFullPlayerSaveJson: typeof importFullPlayerSaveJson
      }
    }
  ).__playerSave = {
    exportFullPlayerSaveJson,
    importFullPlayerSaveJson,
  }
}

export async function requestDurableStorage(): Promise<boolean> {
  if (typeof navigator === 'undefined' || !navigator.storage?.persist) return false
  try {
    return await navigator.storage.persist()
  } catch {
    return false
  }
}