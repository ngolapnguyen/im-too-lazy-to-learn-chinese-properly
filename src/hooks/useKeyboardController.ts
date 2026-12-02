import { useCallback, useEffect, useRef } from 'react'
import type { ShortcutMode } from '../types/game'
import { useGameStore } from '../store/gameStore'
import { sfxKeyClick } from '../lib/sfx'
import { isKeyAllowedWhenAnswerLocked } from '../lib/gameLogic'

export interface KeyboardControllerHandlers {
  onConfirm?: () => void
  onReplay?: (slow?: boolean) => void
  onQuickPick?: (key: string) => void
  onReset?: () => void
  onSpaceDown?: () => void
  onSpaceUp?: () => void
}

/** H/J/K/L mirror 1–4 only while shortcutMode === 'quick_pick' (audio / 4-option nodes). */
const QUICK_KEYS = new Set(['1', '2', '3', '4', 'h', 'j', 'k', 'l'])
const GRID_KEYS = new Set(['q', 'w', 'e', 'a', 's', 'd', 'z', 'x', 'c'])
const RADICAL_KEYS = new Set(['a', 's', 'd', 'f', 'j', 'k', 'g', 'h', 'l'])

function shouldIgnoreGlobal(mode: ShortcutMode, key: string, typingActive: boolean): boolean {
  if (mode === 'typing' && typingActive) {
    if (key === 'Enter' || key === 'Escape') return false
    if (QUICK_KEYS.has(key) || key === 'r' || key === ' ') return true
    if (key === 'Tab') return true
  }
  return false
}

export function useKeyboardController(
  mode: ShortcutMode,
  handlers: KeyboardControllerHandlers,
  options?: { typingActive?: boolean; answerLocked?: boolean },
): void {
  const answerLocked = options?.answerLocked ?? false
  const typingActive = options?.typingActive ?? false
  const shortcutLock = useGameStore((s) => s.shortcutLock)
  const toggleExplanation = useGameStore((s) => s.toggleExplanation)
  const explanationUnlocked = useGameStore((s) => s.explanationUnlocked)
  const spaceHeld = useRef(false)

  const onKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (shortcutLock) return
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      const rawKey = e.key

      if (answerLocked) {
        if (isKeyAllowedWhenAnswerLocked(rawKey, mode) || rawKey === 'Enter') {
          if (rawKey === 'Tab') {
            e.preventDefault()
            if (explanationUnlocked) toggleExplanation()
            return
          }
          if (rawKey === 'r' || rawKey === 'R') {
            e.preventDefault()
            handlers.onReplay?.(e.shiftKey)
            return
          }
        }
        return
      }

      if (shouldIgnoreGlobal(mode, key, typingActive)) return

      if (key === 'Enter') {
        e.preventDefault()
        sfxKeyClick()
        handlers.onConfirm?.()
        return
      }

      if (key === 'Tab') {
        e.preventDefault()
        if (explanationUnlocked) toggleExplanation()
        return
      }

      if (key === 'r' || key === 'R') {
        if (mode === 'typing' && typingActive) return
        e.preventDefault()
        handlers.onReplay?.(e.shiftKey)
        return
      }

      if (key === ' ' && !spaceHeld.current) {
        if (mode === 'typing' && typingActive) return
        e.preventDefault()
        spaceHeld.current = true
        handlers.onSpaceDown?.()
        return
      }

      if (mode === 'quick_pick' && QUICK_KEYS.has(key) && !answerLocked) {
        e.preventDefault()
        sfxKeyClick()
        const mapped =
          key === 'h' ? '1' : key === 'j' ? '2' : key === 'k' ? '3' : key === 'l' ? '4' : key
        handlers.onQuickPick?.(mapped)
        return
      }

      if (mode === 'grid' && GRID_KEYS.has(key)) {
        e.preventDefault()
        sfxKeyClick()
        handlers.onQuickPick?.(key)
        return
      }

      if (mode === 'radical' && RADICAL_KEYS.has(key)) {
        e.preventDefault()
        sfxKeyClick()
        handlers.onQuickPick?.(key)
      }
    },
    [
      answerLocked,
      shortcutLock,
      mode,
      typingActive,
      handlers,
      explanationUnlocked,
      toggleExplanation,
    ],
  )

  const onKeyUp = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === ' ' && spaceHeld.current) {
        spaceHeld.current = false
        handlers.onSpaceUp?.()
      }
    },
    [handlers],
  )

  useEffect(() => {
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [onKeyDown, onKeyUp])
}