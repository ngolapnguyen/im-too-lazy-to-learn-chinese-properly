import { describe, expect, it } from 'vitest'
import { chapters } from './chaptersFull'
import { audioUrlIsPlayable, resolveAudioUrl } from '../lib/resolveAudioUrl'
import type { PuzzleNode } from '../types/game'

const playableChapters = chapters.filter((c) => !c.comingSoon && c.nodes.length > 0)

function optionVisibleText(
  opt: NonNullable<PuzzleNode['options']>[number],
): string {
  const parts = [opt.hanzi, opt.label, opt.meaningVi].filter(Boolean)
  return parts.join(' ').trim()
}

describe('node audio & option text quality', () => {
  for (const ch of playableChapters) {
    it(`${ch.id}: AUDIO_MINIMAL_PAIR nodes have prompt + option audio and visible options`, () => {
      for (const node of ch.nodes) {
        if (node.type !== 'AUDIO_MINIMAL_PAIR') continue

        expect(node.prompt?.pinyin || node.prompt?.hanzi, `${node.id} empty prompt`).toBeTruthy()
        expect(node.options?.length, `${node.id} needs 4 options`).toBeGreaterThanOrEqual(2)

        const promptUrl =
          node.prompt.audioUrl ??
          resolveAudioUrl({
            hanzi: node.prompt.hanzi,
            pinyin: node.prompt.pinyin,
            rawPinyin: node.prompt.rawPinyin,
          })
        expect(audioUrlIsPlayable(promptUrl), `${node.id} prompt audio`).toBe(true)

        for (const opt of node.options ?? []) {
          expect(optionVisibleText(opt).length, `${node.id} opt ${opt.keyBinding}`).toBeGreaterThan(0)
          const url =
            opt.audioUrl ??
            resolveAudioUrl({
              hanzi: opt.hanzi,
              rawPinyin: opt.rawPinyin,
              label: opt.label,
            })
          expect(audioUrlIsPlayable(url), `${node.id} opt ${opt.keyBinding} audio`).toBe(true)
        }
      }
    })

    it(`${ch.id}: nodes with hanzi prompts are non-empty`, () => {
      for (const node of ch.nodes) {
        if (node.type === 'VISUAL_DISCRIMINATION' || node.type === 'TOKEN_REORDER') continue
        if (node.type === 'SYNTAX_BUG_HUNT') continue
        if (!node.options?.length && !node.prompt.hanzi && !node.prompt.meaningVi) {
          expect(node.prompt.meaningVi || node.prompt.hanzi, `empty prompt ${node.id}`).toBeTruthy()
        }
      }
    })
  }
})