import { useSettingsStore } from '../store/settingsStore'

export function shouldReduceMotion(): boolean {
  if (typeof window === 'undefined') return false
  const setting = useSettingsStore.getState().reducedMotion
  const prm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return setting || prm
}