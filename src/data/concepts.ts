/** Curriculum concept ids — lesson must teach before any node that requires them. HSK units add dynamic `hsk1-uNN-*` ids. */
export type ConceptId =
  | 'pinyin-basics'
  | 'tones-chart'
  | 'tone-audio'
  | 'pinyin-typing'
  | 'tone-2-3'
  | 'tone-speaking'
  | 'zh-z'
  | 'ch-c'
  | 'sh-s'
  | 'b-p'
  | 'stroke-basics'
  | 'char-structure'
  | 'visual-glyphs'
  | 'radicals-intro'
  | 'radical-craft'
  | 'cloze-typing'
  | 'u-umlaut'
  | 'token-reorder'
  | 'syntax-hunt'
  | 'grammar-svo'
  | 'j-q-x'
  | 'd-t'
  | 'radicals-20'
  | 'hsk-pinyin-ready'

export const NODE_TYPE_BASE: Partial<Record<string, ConceptId[]>> = {
  STRICT_PINYIN_TYPING: ['pinyin-basics', 'pinyin-typing', 'tones-chart'],
  TONE_SPEAKING_CHECK: ['tone-speaking', 'tones-chart'],
  RADICAL_CRAFTING: ['stroke-basics', 'char-structure', 'radicals-intro', 'radical-craft'],
  VISUAL_DISCRIMINATION: ['stroke-basics', 'char-structure', 'visual-glyphs'],
  CLOZE_CONTEXT_TYPING: ['cloze-typing', 'pinyin-typing'],
  TOKEN_REORDER: ['token-reorder', 'grammar-svo'],
  SYNTAX_BUG_HUNT: ['syntax-hunt', 'grammar-svo'],
}