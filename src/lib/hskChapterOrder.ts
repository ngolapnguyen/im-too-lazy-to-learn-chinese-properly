import { hsk1Chapters } from '../data/curriculum/generated/hsk1-bundle'

export function hskLevel1ChapterIds(): string[] {
  return hsk1Chapters.map((c) => c.id)
}