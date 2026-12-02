import type { Chapter, PuzzleNode } from '../types/game'
import { audioUrlIsPlayable, labelToSpeakText, resolveAudioUrl } from './resolveAudioUrl'
import { enrichMinimalPairNode } from './enrichMinimalPairOptions'

function patchNode(node: PuzzleNode): PuzzleNode {
  node = enrichMinimalPairNode(node)
  const p = { ...node.prompt }
  if (!audioUrlIsPlayable(p.audioUrl)) {
    p.audioUrl = resolveAudioUrl({
      hanzi: p.hanzi,
      pinyin: p.pinyin,
      rawPinyin: p.rawPinyin,
    })
  }

  const options = node.options?.map((opt) => {
    const audioUrl =
      opt.audioUrl && audioUrlIsPlayable(opt.audioUrl)
        ? opt.audioUrl
        : resolveAudioUrl({
            hanzi: opt.hanzi,
            rawPinyin: opt.rawPinyin,
            label: opt.label,
            pinyin: opt.label,
            speakText: opt.hanzi ?? labelToSpeakText(opt.label),
          })
    return { ...opt, audioUrl }
  })

  let cloze = node.cloze
  if (cloze && p.hanzi && !cloze.contextAudio) {
    const url = resolveAudioUrl({ hanzi: p.hanzi, rawPinyin: p.rawPinyin, pinyin: p.pinyin })
    if (url) cloze = { ...cloze, contextAudio: url }
  }

  return { ...node, prompt: p, options, cloze }
}

export function applyAudioUrls(chapterList: Chapter[]): Chapter[] {
  return chapterList.map((ch) => ({
    ...ch,
    nodes: ch.nodes.map(patchNode),
  }))
}