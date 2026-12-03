// Copy of repo src/lib/keymap/router.ts (trimmed): ONE window keydown listener, priority layers.
export type KeyLayerHandler = (e: KeyboardEvent) => boolean
const layers = new Map<string, { priority: number; handler: KeyLayerHandler }>()
let installed = false
function dispatch(e: KeyboardEvent) {
  const sorted = [...layers.values()].sort((a, b) => b.priority - a.priority)
  for (const l of sorted) if (l.handler(e)) return
}
export function registerKeyLayer(id: string, priority: number, handler: KeyLayerHandler) {
  if (!installed) {
    window.addEventListener('keydown', dispatch, true)
    installed = true
  }
  layers.set(id, { priority, handler })
  return () => void layers.delete(id)
}
export const PRIORITY = { screen: 30, game: 100, gamePaused: 150 } as const
