import bundledManifest from '../data/audioManifest.json'

export type AudioManifest = {
  files: Record<string, string>
  bySpeakText: Record<string, string> | { female: Record<string, string>; male: Record<string, string> }
  byHanziRaw: Record<string, string> | { female: Record<string, string>; male: Record<string, string> }
  sources?: Record<string, string>
  stats?: Record<string, number>
  version?: number
}

let manifest: AudioManifest | null = null
let loading: Promise<AudioManifest> | null = null

export async function preloadAudioManifest(): Promise<AudioManifest> {
  if (manifest) return manifest
  if (!loading) {
    loading = import('../data/audioManifest.json').then((m) => {
      manifest = m.default as AudioManifest
      return manifest
    })
  }
  return loading
}

export function getAudioManifest(): AudioManifest {
  if (manifest) return manifest
  if (typeof window === 'undefined') {
    manifest = bundledManifest as AudioManifest
    return manifest
  }
  throw new Error('audio manifest not preloaded — call preloadAudioManifest() first')
}

export function audioManifestReady(): boolean {
  return manifest !== null
}