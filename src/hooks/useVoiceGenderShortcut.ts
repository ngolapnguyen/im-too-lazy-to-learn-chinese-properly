import { useEffect } from 'react'
import type { VoiceGender } from '../types/settings'
import { useSettingsStore } from '../store/settingsStore'
import { sfxMenuMove } from '../lib/sfx'

/** Quick toggle Nữ/Nam with V (lesson + quiz). */
export function useVoiceGenderShortcut(enabled: boolean): void {
  const patch = useSettingsStore((s) => s.patch)

  useEffect(() => {
    if (!enabled) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'v' && e.key !== 'V') return
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const active = document.activeElement
      if (active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement) return
      e.preventDefault()
      const cur = useSettingsStore.getState().voiceGender
      const next: VoiceGender = cur === 'female' ? 'male' : 'female'
      patch({ voiceGender: next })
      sfxMenuMove()
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [enabled, patch])
}

export function voiceGenderLabel(g: VoiceGender): string {
  return g === 'male' ? 'Nam' : 'Nữ'
}