import { useSettingsStore } from '../store/settingsStore'

let ctx: AudioContext | null = null
let intervalId: number | undefined
let playing = false

function getCtx(): AudioContext {
  if (!ctx) ctx = new AudioContext()
  return ctx
}

function masterMuted(): boolean {
  const { soundMuted, bgmEnabled } = useSettingsStore.getState()
  return soundMuted || !bgmEnabled
}

/** Simple 4-bar chiptune loop (Web Audio, no assets). */
export function startBgm(): void {
  if (playing || masterMuted()) return
  const ac = getCtx()
  playing = true
  const notes = [262, 294, 330, 262, 392, 330, 294, 262]
  let step = 0
  intervalId = window.setInterval(() => {
    if (masterMuted()) return
    const osc = ac.createOscillator()
    const g = ac.createGain()
    osc.type = 'square'
    osc.frequency.value = notes[step % notes.length]!
    const vol = useSettingsStore.getState().soundVolume * 0.04
    g.gain.value = vol
    osc.connect(g)
    g.connect(ac.destination)
    const t = ac.currentTime
    osc.start(t)
    osc.stop(t + 0.12)
    step += 1
  }, 280)
}

export function stopBgm(): void {
  playing = false
  if (intervalId !== undefined) window.clearInterval(intervalId)
}