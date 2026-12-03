// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import path from 'node:path'
import catalog from '../../scripts/.audio-catalog.json'
import manifest from './audioManifest.json'
import { resolveAudioUrl, audioUrlIsPlayable } from '../lib/resolveAudioUrl'
import wordsDoc from '../../data/curriculum/hsk30-l1-words.json'

const root = path.resolve(process.cwd())
const entries = (catalog as { entries: { id: string; speakText: string; hanzi?: string; rawPinyin?: string }[] })
  .entries

type ManifestV2 = {
  files: Record<string, string>
  sources?: Record<string, string>
  stats?: Record<string, number>
}

function diskPath(url: string): string {
  const rel = url.replace(/^\//, '')
  return path.join(root, 'public', rel)
}

describe('audio manifest quality', () => {
  const m = manifest as ManifestV2

  it('every catalog id resolves to a manifest file on disk', () => {
    const missing: string[] = []
    for (const e of entries) {
      if (e.id.endsWith('__male')) continue
      const url = m.files[e.id]
      if (!url || !audioUrlIsPlayable(url)) {
        missing.push(e.id)
        continue
      }
      const disk = diskPath(url)
      if (!existsSync(disk) || disk.endsWith('.mp3') === false) {
        missing.push(`${e.id} (${url})`)
      }
    }
    expect(missing, missing.slice(0, 12).join('\n')).toEqual([])
  })

  it('resolveAudioUrl matches manifest for HSK L1 words', () => {
    const words = (wordsDoc as { words: { hanzi: string; rawPinyin: string }[] }).words
    for (const w of words.slice(0, 20)) {
      const url = resolveAudioUrl({ hanzi: w.hanzi, rawPinyin: w.rawPinyin })
      expect(audioUrlIsPlayable(url), w.hanzi).toBe(true)
      expect(existsSync(diskPath(url!)), w.hanzi).toBe(true)
    }
  })

  it('reports source stats when present', () => {
    if (!m.stats) return
    const total = Object.values(m.stats).reduce((a, b) => a + b, 0)
    expect(total).toBeGreaterThanOrEqual(entries.filter((e) => !e.id.endsWith('__male')).length - 5)
    expect(m.stats['human-syllab'] ?? 0).toBeGreaterThan(50)
    /** Regression guard: db38b18 misclassified HSK clips as syllab (~561). */
    expect(m.stats['human-hsk'] ?? 0).toBeGreaterThanOrEqual(580)
  })

  it('minimal-pair catalog opts prefer human-syllab when rawPinyin set', () => {
    const sources = (manifest as ManifestV2).sources ?? {}
    const optEntries = entries.filter((e) => e.source.includes(':opt:') && e.rawPinyin)
    expect(optEntries.length).toBeGreaterThan(100)
    let syllab = 0
    for (const e of optEntries) {
      const src = sources[e.id]
      if (src === 'human-syllab') syllab++
    }
    expect(syllab / optEntries.length).toBeGreaterThan(0.85)
  })
})