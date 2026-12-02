import type { LessonMinimalPairDrill } from '../data/lessons'
import { resolveAudioUrl } from './resolveAudioUrl'

export function hydrateLessonDrill(drill: LessonMinimalPairDrill): LessonMinimalPairDrill {
  const prompt = {
    ...drill.prompt,
    audioUrl:
      drill.prompt.audioUrl ??
      resolveAudioUrl({
        hanzi: drill.prompt.hanzi,
        pinyin: drill.prompt.pinyin,
        rawPinyin: drill.prompt.rawPinyin,
      }),
  }
  const options = drill.options.map((o) => ({
    ...o,
    audioUrl:
      o.audioUrl ??
      resolveAudioUrl({
        hanzi: o.hanzi,
        rawPinyin: o.rawPinyin,
        label: o.label,
        pinyin: o.label,
      }),
  }))
  return { ...drill, prompt, options }
}

export function hydrateLessonDrills(drills: LessonMinimalPairDrill[]): LessonMinimalPairDrill[] {
  return drills.map(hydrateLessonDrill)
}