import { useEffect, useRef } from 'react'
import type { GameModeId } from '../game/contract'
import type { InputAction } from '../game/sim/battle'
import type { DuelInput } from '../game/sim/duel'
import { KEY_LAYER_PRIORITY, registerKeyLayer } from '../lib/keymap/router'
import { useSettingsStore } from '../store/settingsStore'

const HJKL = ['h', 'j', 'k', 'l'] as const

export function useGamePlayKeyboard(opts: {
  mode: GameModeId
  paused: boolean
  briefing: boolean
  onInput: (a: InputAction | DuelInput) => void
  onPauseToggle: () => void
  onQuit: () => void
  onStartBriefing: () => void
  onImeComposition: () => void
}) {
  const keyStyle = useSettingsStore((s) => s.keyStyle)
  const optsRef = useRef(opts)
  optsRef.current = opts

  useEffect(() => {
    const layer = opts.mode === 'duel' ? 'playing.duel' : 'playing.pinyin-battle'
    return registerKeyLayer(layer, KEY_LAYER_PRIORITY.playingGame, (e) => {
      const o = optsRef.current
      if (e.isComposing || e.key === 'Process') {
        o.onImeComposition()
        return true
      }
      if (o.briefing) {
        if (e.key === 'Enter') {
          e.preventDefault()
          o.onStartBriefing()
          return true
        }
        if (e.key === 'Escape') {
          e.preventDefault()
          o.onQuit()
          return true
        }
        return false
      }
      if (e.key === 'Escape') {
        e.preventDefault()
        o.onPauseToggle()
        return true
      }
      if (o.paused) {
        if (e.key === 'Enter') {
          e.preventDefault()
          o.onPauseToggle()
          return true
        }
        if (e.key.toLowerCase() === 'q') {
          e.preventDefault()
          o.onQuit()
          return true
        }
        return true
      }
      if (o.mode === 'pinyin-battle') {
        if (e.code === 'Space') {
          e.preventDefault()
          o.onInput({ type: 'replay-audio' })
          return true
        }
        if (e.key === 'Enter') {
          e.preventDefault()
          o.onInput({ type: 'submit' })
          return true
        }
        if (e.key === 'Backspace') {
          e.preventDefault()
          o.onInput({ type: 'backspace' })
          return true
        }
        const letter = e.key.length === 1 && /[a-zA-Z0-9üÜvV]/.test(e.key) ? e.key.toLowerCase() : null
        if (letter) {
          e.preventDefault()
          o.onInput({ type: 'char', ch: letter })
          return true
        }
        return false
      }
      if (o.mode === 'duel') {
        if (e.code === 'Space') {
          e.preventDefault()
          o.onInput({ type: 'replay-audio' })
          return true
        }
        let index: number | null = null
        if (/^[1-4]$/.test(e.key)) index = Number(e.key) - 1
        else {
          const hi = HJKL.indexOf(e.key.toLowerCase() as (typeof HJKL)[number])
          if (hi >= 0 && (keyStyle === 'hjkl' || keyStyle === 'both')) index = hi
        }
        if (index !== null) {
          e.preventDefault()
          o.onInput({ type: 'pick', index })
          return true
        }
      }
      return false
    })
  }, [keyStyle, opts.mode])
}