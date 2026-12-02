import type { HanziGraphicsRecord } from './hanziGraphics'

type StrokeBundle = { strokes: Record<string, HanziGraphicsRecord> }

let strokes: Record<string, HanziGraphicsRecord> | null = null
let loading: Promise<Record<string, HanziGraphicsRecord>> | null = null

export async function preloadStrokesBundle(): Promise<Record<string, HanziGraphicsRecord>> {
  if (strokes) return strokes
  if (!loading) {
    loading = import('../data/hanzi/strokes-bundle.json').then((m) => {
      strokes = (m.default as StrokeBundle).strokes
      return strokes
    })
  }
  return loading
}

export function getHanziStrokes(hanzi: string): HanziGraphicsRecord | undefined {
  if ([...hanzi].length !== 1) return undefined
  return strokes?.[hanzi]
}

export function hasHanziStrokes(hanzi: string): boolean {
  return Boolean(getHanziStrokes(hanzi))
}