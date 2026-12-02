import { useSettingsStore } from '../store/settingsStore'

let ctx: AudioContext | null = null

function getCtx(): AudioContext {
  if (!ctx) ctx = new AudioContext()
  return ctx
}

function masterGain(base: number): number {
  const { soundMuted, soundVolume } = useSettingsStore.getState()
  if (soundMuted) return 0
  return base * soundVolume
}

function beep(freq: number, duration: number, type: OscillatorType, gain = 0.08, squareDuty = 0.5): void {
  const ac = getCtx()
  const osc = ac.createOscillator()
  const g = ac.createGain()
  osc.type = type
  osc.frequency.value = freq
  const amp = masterGain(gain)
  if (amp <= 0) return
  g.gain.value = amp
  osc.connect(g)
  g.connect(ac.destination)
  const t = ac.currentTime
  g.gain.setValueAtTime(amp, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + duration)
  osc.start(t)
  osc.stop(t + duration)
  void squareDuty
}

export function sfxKeyClick(): void {
  beep(1046, 0.05, 'square', 0.05)
}

export function sfxError(): void {
  beep(110, 0.2, 'square', 0.14)
  beep(82, 0.35, 'square', 0.1)
}

export function sfxCombo(): void {
  beep(523, 0.06, 'square', 0.08)
  beep(784, 0.08, 'square', 0.07)
  beep(1046, 0.1, 'square', 0.06)
}

export function sfxSuccess(): void {
  beep(392, 0.08, 'square', 0.09)
  beep(523, 0.08, 'square', 0.08)
  beep(659, 0.12, 'square', 0.07)
  beep(784, 0.16, 'square', 0.06)
}

export function sfxMenuMove(): void {
  beep(440, 0.04, 'square', 0.04)
}