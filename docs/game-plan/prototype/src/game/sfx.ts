// Copy of repo src/lib/sfx.ts minus zustand settings (volume injected).
let ctx: AudioContext | null = null
let volume = 1
export function setSfxVolume(v: number) {
  volume = v
}
function beep(freq: number, duration: number, type: OscillatorType, gain = 0.08, delay = 0) {
  if (volume <= 0) return
  ctx ??= new AudioContext()
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.type = type
  osc.frequency.value = freq
  osc.connect(g)
  g.connect(ctx.destination)
  const t = ctx.currentTime + delay
  g.gain.setValueAtTime(gain * volume, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + duration)
  osc.start(t)
  osc.stop(t + duration)
}
export const sfx = {
  key: () => beep(1046, 0.04, 'square', 0.03),
  hit: (combo: number) => {
    beep(523 + combo * 20, 0.06, 'square', 0.07)
    beep(784 + combo * 20, 0.09, 'square', 0.06, 0.05)
  },
  wrong: () => {
    beep(110, 0.2, 'square', 0.12)
    beep(82, 0.3, 'square', 0.09, 0.08)
  },
  escape: () => beep(70, 0.45, 'sawtooth', 0.12),
  wave: () => [392, 523, 659].forEach((f, i) => beep(f, 0.1, 'square', 0.06, i * 0.08)),
  win: () => [392, 523, 659, 784, 1046].forEach((f, i) => beep(f, 0.14, 'square', 0.06, i * 0.1)),
}
