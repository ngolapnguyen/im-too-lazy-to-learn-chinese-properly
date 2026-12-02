import type { PuzzleNode } from '../types/game'
import { playNodeAudio, playOptionAudio } from './audio'

export async function playCorrectAnswerForNode(node: PuzzleNode): Promise<void> {
  if (node.type === 'AUDIO_MINIMAL_PAIR') {
    const correct = node.options?.find((o) => o.isCorrect)
    if (correct) {
      await playNodeAudio({
        audioUrl: node.prompt.audioUrl,
        hanzi: node.prompt.hanzi,
        pinyin: correct.label,
      })
      await playOptionAudio(correct.audioUrl, correct.label)
      return
    }
  }
  await playNodeAudio({
    audioUrl: node.prompt.audioUrl,
    hanzi: node.prompt.hanzi,
    pinyin: node.prompt.pinyin,
  })
}

export function correctAnswerLabel(node: PuzzleNode): string {
  if (node.type === 'AUDIO_MINIMAL_PAIR') {
    return node.options?.find((o) => o.isCorrect)?.label ?? node.prompt.pinyin ?? '—'
  }
  if (node.prompt.hanzi && node.prompt.pinyin) {
    return `${node.prompt.hanzi} · ${node.prompt.pinyin}`
  }
  return node.prompt.pinyin ?? node.prompt.rawPinyin ?? '—'
}