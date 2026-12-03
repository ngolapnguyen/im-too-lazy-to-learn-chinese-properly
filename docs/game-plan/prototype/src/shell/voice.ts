import type { ContentItem } from '../game/contract'
// Stand-in for repo src/lib/audio.ts (manifest + TTS fallback). One HTMLAudio per clip, cached.
const cache = new Map<string, HTMLAudioElement>()
export function createVoice(items: ContentItem[], getVolume: () => number) {
  const byId = new Map(items.map((i) => [i.id, i]))
  return (itemId: string) => {
    const url = byId.get(itemId)?.audio
    if (!url) return
    let a = cache.get(url)
    if (!a) {
      a = new Audio(url)
      cache.set(url, a)
    }
    a.volume = getVolume()
    a.currentTime = 0
    void a.play().catch(() => {}) // autoplay may be blocked before first gesture; never throw into the loop
  }
}
