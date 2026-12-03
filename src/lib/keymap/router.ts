/**
 * Central keyboard router: one window listener; focus layers by priority (highest wins).
 */
export type KeyLayerHandler = (e: KeyboardEvent) => boolean

type Layer = {
  id: string
  priority: number
  handler: KeyLayerHandler
}

const layers = new Map<string, Layer>()

let installed = false

function dispatch(e: KeyboardEvent) {
  const sorted = [...layers.values()].sort((a, b) => b.priority - a.priority)
  for (const layer of sorted) {
    try {
      if (layer.handler(e)) {
        return
      }
    } catch (err) {
      console.error(`keymap layer ${layer.id}`, err)
    }
  }
}

function ensureInstalled() {
  if (installed || typeof window === 'undefined') return
  installed = true
  window.addEventListener('keydown', dispatch, true)
}

export const KEY_LAYER_PRIORITY = {
  conceptDeck: 125,
  stroke: 120,
  radicalDeck: 110,
  vocabDeck: 110,
  toneChart: 105,
  playingGame: 155,
  playingPaused: 150,
  playingQuiz: 100,
  playingReview: 95,
  gameChrome: 90,
  lessonSlide: 20,
  menu: 30,
  chapterSelect: 30,
  settings: 25,
  tutorial: 25,
  chapterResults: 25,
  chapterClear: 25,
} as const

export function registerKeyLayer(id: string, priority: number, handler: KeyLayerHandler) {
  ensureInstalled()
  layers.set(id, { id, priority, handler })
  return () => {
    layers.delete(id)
  }
}

export function clearKeyLayersForTest() {
  layers.clear()
  if (typeof window !== 'undefined' && installed) {
    window.removeEventListener('keydown', dispatch, true)
    installed = false
  }
}