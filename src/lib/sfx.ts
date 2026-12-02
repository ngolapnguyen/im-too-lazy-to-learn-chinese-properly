let ctx: AudioContext | null = null

function getCtx(): AudioContext {
  if (!ctx) ctx = new AudioContext()
  return ctx
}

function beep(freq: number, duration: number, type: OscillatorType, gain = 0.08): void {
  const ac = getCtx()
  const osc = ac.createOscillator()
  const g = ac.createGain()
  osc.type = type
  osc.frequency.value = freq
  g.gain.value = gain
  osc.connect(g)
  g.connect(ac.destination)
  const t = ac.currentTime
  g.gain.setValueAtTime(gain, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + duration)
  osc.start(t)
  osc.stop(t + duration)
}

export function sfxKeyClick(): void {
  beep(880, 0.04, 'square', 0.04)
}

export function sfxError(): void {
  beep(120, 0.25, 'sawtooth', 0.12)
  beep(90, 0.35, 'sawtooth', 0.1)
}

export function sfxCombo(): void {
  beep(660, 0.08, 'sine', 0.1)
  beep(990, 0.12, 'sine', 0.08)
}

export function sfxSuccess(): void {
  beep(523, 0.1, 'sine', 0.09)
  beep(784, 0.15, 'sine', 0.07)
}