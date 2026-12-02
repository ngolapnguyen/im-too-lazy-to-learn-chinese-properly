import type { LessonMinimalPairDrill } from './lessons'

/** Inline drills for lesson slide `ch1-s-initial-pairs` (mirrors map nodes, no HP). */
export const ch1InitialPairDrills: LessonMinimalPairDrill[] = [
  {
    id: 'ldr-zh-z',
    title: 'zh / z',
    feedbackVi: 'zhī (知) retroflex — khác zī (资) ở răng.',
    prompt: { hanzi: '知', pinyin: 'zhī', rawPinyin: 'zhi1', meaningVi: 'biết' },
    options: [
      { keyBinding: '1', label: 'zhī', hanzi: '知', rawPinyin: 'zhi1', meaningVi: 'biết', isCorrect: true },
      { keyBinding: '2', label: 'zī', hanzi: '资', rawPinyin: 'zi1', meaningVi: 'tư bản', isCorrect: false },
      { keyBinding: '3', label: 'jī', hanzi: '机', rawPinyin: 'ji1', meaningVi: 'máy', isCorrect: false },
      { keyBinding: '4', label: 'chī', hanzi: '吃', rawPinyin: 'chi1', meaningVi: 'ăn', isCorrect: false },
    ],
  },
  {
    id: 'ldr-ch-c',
    title: 'ch / c',
    feedbackVi: 'chī (吃) lưỡi cong — khác cí (词) nhẹ hơn.',
    prompt: { hanzi: '吃', pinyin: 'chī', rawPinyin: 'chi1', meaningVi: 'ăn' },
    options: [
      { keyBinding: '1', label: 'chī', hanzi: '吃', rawPinyin: 'chi1', meaningVi: 'ăn', isCorrect: true },
      { keyBinding: '2', label: 'cí', hanzi: '词', rawPinyin: 'ci2', meaningVi: 'từ (văn)', isCorrect: false },
      { keyBinding: '3', label: 'qī', hanzi: '七', rawPinyin: 'qi1', meaningVi: 'bảy', isCorrect: false },
      { keyBinding: '4', label: 'shī', hanzi: '师', rawPinyin: 'shi1', meaningVi: 'thầy', isCorrect: false },
    ],
  },
  {
    id: 'ldr-sh-s',
    title: 'sh / s',
    feedbackVi: 'shī (师) retroflex — khác sì (四) ở răng.',
    prompt: { hanzi: '师', pinyin: 'shī', rawPinyin: 'shi1', meaningVi: 'thầy' },
    options: [
      { keyBinding: '1', label: 'shī', hanzi: '师', rawPinyin: 'shi1', meaningVi: 'thầy', isCorrect: true },
      { keyBinding: '2', label: 'sì', hanzi: '四', rawPinyin: 'si4', meaningVi: 'bốn', isCorrect: false },
      { keyBinding: '3', label: 'xì', hanzi: '细', rawPinyin: 'xi4', meaningVi: 'mảnh', isCorrect: false },
      { keyBinding: '4', label: 'zhì', hanzi: '志', rawPinyin: 'zhi4', meaningVi: 'chí', isCorrect: false },
    ],
  },
  {
    id: 'ldr-b-p',
    title: 'b / p',
    feedbackVi: 'bà (爸) không hơi — khác pà (怕) như b/ph tiếng Việt.',
    prompt: { hanzi: '爸', pinyin: 'bà', rawPinyin: 'ba4', meaningVi: 'bố' },
    options: [
      { keyBinding: '1', label: 'bà', hanzi: '爸', rawPinyin: 'ba4', meaningVi: 'bố', isCorrect: true },
      { keyBinding: '2', label: 'pà', hanzi: '怕', rawPinyin: 'pa4', meaningVi: 'sợ', isCorrect: false },
      { keyBinding: '3', label: 'mó', hanzi: '魔', rawPinyin: 'mo2', meaningVi: 'ma', isCorrect: false },
      { keyBinding: '4', label: 'fó', hanzi: '佛', rawPinyin: 'fo2', meaningVi: 'Phật', isCorrect: false },
    ],
  },
]