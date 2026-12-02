import type { HanziGraphicsRecord } from './hanziGraphics'
import bundle from '../data/hanzi/strokes-bundle.json'

const strokes = (bundle as { strokes: Record<string, HanziGraphicsRecord> }).strokes

export function getHanziStrokes(hanzi: string): HanziGraphicsRecord | undefined {
  if ([...hanzi].length !== 1) return undefined
  return strokes[hanzi]
}

export function hasHanziStrokes(hanzi: string): boolean {
  return Boolean(getHanziStrokes(hanzi))
}