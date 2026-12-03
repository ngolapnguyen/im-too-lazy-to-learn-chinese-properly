import { useCallback, useEffect, useRef } from 'react'
import { KEY_LAYER_PRIORITY } from '../lib/keymap/router'
import { useKeyLayer } from '../lib/keymap/useKeyLayer'
import type { ShortcutMode } from '../types/game'
import { useGameStore } from '../store/gameStore'
import { sfxKeyClick } from '../lib/sfx'
import { isKeyAllowedWhenAnswerLocked } from '../lib/gameLogic'

export interface KeyboardControllerHandlers {
  onConfirm?: () => void
  onReplay?: (slow?: boolean) => void
  onQuickPick?: (key: string) => void
  onReset?: () => void
  onBackspace?: () => void
  onSpaceDown?: () => void
  onSpaceUp?: () => void
}

const QUICK_KEYS = new Set(['1', '2', '3', '4', 'h', 'j', 'k', 'l'])
const GRID_KEYS = new Set(['q', 'w', 'e', 'a', 's', 'd', 'z', 'x', 'c'])
const RADICAL_KEYS = new Set(['a', 's', 'd', 'f', 'j', 'k', 'g', 'h', 'l'])

function shouldIgnoreGlobal(mode: ShortcutMode, key: string, typingActive: boolean): boolean {
  if (mode === 'typing' && typingActive) {
    if (key === 'Enter' || key === 'Escape') return false
    if (QUICK_KEYS.has(key) || key === ' ') return true
    if (key === 'Tab') return true
  }
  return false
}

export function useKeyboardController(
  mode: ShortcutMode,
  handlers: KeyboardControllerHandlers,
  options?: { typingActive?: boolean; answerLocked?: boolean; layerId?: string },
): void {
  const answerLocked = options?.answerLocked ?? false
  const typingActive = options?.typingActive ?? false
  const layerId = options?.layerId ?? `playing.quiz.${mode}`
  const shortcutLock = useGameStore((s) => s.shortcutLock)
  const toggleExplanation = useGameStore((s) => s.toggleExplanation)
  const explanationUnlocked = useGameStore((s) => s.explanationUnlocked)
  const spaceHeld = useRef(false)

  const handleKeyDown = useCallback(
    (e: KeyboardEvent): boolean => {
      if (shortcutLock) return false
      const st = useGameStore.getState()
      if (st.paused || st.reviewing) return false
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      const rawKey = e.key

      if (!answerLocked && (rawKey === 'p' || rawKey === 'P' || rawKey === 'Escape')) {
        e.preventDefault()
        st.openPause()
        return true
      }

      if (answerLocked) {
        if (rawKey === 'Tab' && isKeyAllowedWhenAnswerLocked(rawKey, mode) && explanationUnlocked) {
          e.preventDefault()
          toggleExplanation()
          return true
        }
        if (rawKey === 'Enter') {
          e.preventDefault()
          sfxKeyClick()
          handlers.onConfirm?.()
          return true
        }
        if (key === ' ' && isKeyAllowedWhenAnswerLocked(' ', mode)) {
          e.preventDefault()
          handlers.onReplay?.(false)
          return true
        }
        return false
      }

      if (shouldIgnoreGlobal(mode, key, typingActive)) return false

      if (key === 'Enter') {
        e.preventDefault()
        sfxKeyClick()
        handlers.onConfirm?.()
        return true
      }

      if (key === 'Tab') {
        e.preventDefault()
        if (explanationUnlocked) toggleExplanation()
        return true
      }

      if (key === ' ' && !spaceHeld.current) {
        if (mode === 'typing' && typingActive) return false
        e.preventDefault()
        spaceHeld.current = true
        if (handlers.onSpaceDown) handlers.onSpaceDown()
        else handlers.onReplay?.(false)
        return true
      }

      if (mode === 'quick_pick' && QUICK_KEYS.has(key)) {
        e.preventDefault()
        sfxKeyClick()
        const mapped =
          key === 'h' ? '1' : key === 'j' ? '2' : key === 'k' ? '3' : key === 'l' ? '4' : key
        handlers.onQuickPick?.(mapped)
        return true
      }

      if (mode === 'grid' && GRID_KEYS.has(key)) {
        e.preventDefault()
        sfxKeyClick()
        handlers.onQuickPick?.(key)
        return true
      }

      if (mode === 'radical' && RADICAL_KEYS.has(key)) {
        e.preventDefault()
        sfxKeyClick()
        handlers.onQuickPick?.(key)
        return true
      }

      if (rawKey === 'Backspace' && handlers.onBackspace) {
        e.preventDefault()
        handlers.onBackspace()
        return true
      }
      return false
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

  const handleKeyUp = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === ' ' && spaceHeld.current) {
        spaceHeld.current = false
        handlers.onSpaceUp?.()
      }
    },
    [handlers],
  )

  useKeyLayer(layerId, KEY_LAYER_PRIORITY.playingQuiz, (e) => handleKeyDown(e))

  useEffect(() => {
    const onKeyUp = (e: KeyboardEvent) => handleKeyUp(e)
    window.addEventListener('keyup', onKeyUp, true)
    return () => window.removeEventListener('keyup', onKeyUp, true)
  }, [handleKeyUp])
}