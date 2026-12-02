let speechVoices: SpeechSynthesisVoice[] = []

function refreshVoices(): void {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    speechVoices = window.speechSynthesis.getVoices()
  }
}

if (typeof window !== 'undefined') {
  refreshVoices()
  window.speechSynthesis?.addEventListener('voiceschanged', refreshVoices)
}

function pickZhVoice(): SpeechSynthesisVoice | undefined {
  return (
    speechVoices.find((v) => v.lang === 'zh-CN') ??
    speechVoices.find((v) => v.lang.startsWith('zh'))
  )
}

export async function playNodeAudio(opts: {
  audioUrl?: string
  hanzi?: string
  pinyin?: string
}): Promise<void> {
  if (opts.audioUrl) {
    try {
      const audio = new Audio(opts.audioUrl)
      await audio.play()
      return
    } catch {
      /* fall through */
    }
  }

  const text = opts.hanzi ?? opts.pinyin ?? ''
  if (!text || typeof window === 'undefined' || !window.speechSynthesis) return

  return new Promise((resolve) => {
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = 'zh-CN'
    const voice = pickZhVoice()
    if (voice) utter.voice = voice
    utter.rate = 0.92
    utter.onend = () => resolve()
    utter.onerror = () => resolve()
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utter)
  })
}

export async function playOptionAudio(audioUrl: string | undefined, label: string): Promise<void> {
  if (audioUrl) {
    try {
      const audio = new Audio(audioUrl)
      await audio.play()
      return
    } catch {
      /* fall through */
    }
  }
  return playNodeAudio({ pinyin: label })
}