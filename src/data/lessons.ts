export interface LessonWarmup {
  id: string
  prompt: string
  /** keys user can press */
  acceptKeys: string[]
  success: string
}

import type { ConceptId } from './concepts'
import { ch1InitialPairDrills } from './lessonInitialPairDrills'
import { ch1RadicalDeck20 } from './introRadicalDeck'

export interface LessonRadicalCard {
  hanzi: string
  pinyin: string
  rawPinyin: string
  hanViet?: string
  meaningVi: string
  mnemonic: string
  examples: { hanzi: string; pinyin: string; meaningVi: string; radicalAt: number }[]
}

export interface LessonRadicalQuiz {
  id: string
  promptVi: string
  correctHanzi: string
  choices: { keyBinding: '1' | '2' | '3' | '4'; hanzi: string }[]
}

export interface LessonRadicalDeck {
  id: string
  title: string
  cardsPerQuiz?: number
  cards: LessonRadicalCard[]
}

export interface LessonMinimalPairDrill {
  id: string
  title?: string
  feedbackVi?: string
  prompt: {
    hanzi: string
    pinyin: string
    rawPinyin: string
    meaningVi: string
    audioUrl?: string
  }
  options: {
    keyBinding: string
    label: string
    hanzi?: string
    rawPinyin?: string
    meaningVi?: string
    isCorrect: boolean
    audioUrl?: string
  }[]
}

export interface LessonVocabWord {
  hanzi: string
  pinyin: string
  rawPinyin: string
  meaningVi: string
  hanViet?: string
  mnemonic?: string
}

export interface LessonGrammarReveal {
  summaryVi: string
  exampleHanzi: string
  examplePinyin: string
  exampleVi: string
}

export interface LessonSlide {
  id: string
  title: string
  body: string
  vocabDeck?: { words: LessonVocabWord[] }
  grammarReveal?: LessonGrammarReveal
  teachesConcepts?: (ConceptId | string)[]
  minimalPairDrills?: LessonMinimalPairDrill[]
  radicalDeck?: LessonRadicalDeck
  hanzi?: string
  pinyin?: string
  meaningVi?: string
  hanViet?: string
  mnemonic?: string
  strokeHint?: string
  showToneChart?: boolean
  /** Animated stroke demo for a single character on this slide */
  strokeOrderHanzi?: string
  strokeGallery?: {
    basics: { hanzi: string; labelVi: string }[]
    examples: { hanzi: string; captionVi?: string }[]
  }
  radicalCompose?: {
    left: { hanzi: string; label: string }
    right: { hanzi: string; label: string }
    result: { hanzi: string; pinyin?: string; label: string }
    caption?: string
  }
  warmup?: LessonWarmup
}

export interface ChapterLesson {
  chapterId: string
  title: string
  slides: LessonSlide[]
}

let hsk1LessonsCache: ChapterLesson[] = []

/** Merged catalog after lazy HSK load (intro-only until then). */
export function registerHsk1Lessons(lessons: ChapterLesson[]) {
  hsk1LessonsCache = lessons
}

export const introLessons: ChapterLesson[] = [
  {
    chapterId: 'ch1-zh-z-tones',
    title: 'Phát âm nền tảng · Rừng trúc (không thuộc HSK)',
    slides: [
      {
        id: 'ch1-s1',
        title: 'Pinyin là gì?',
        teachesConcepts: ['pinyin-basics'],
        body:
          'Pinyin = phiên âm Latin cho tiếng Trung. Bạn sẽ GÕ pinyin + số thanh, không chọn đáp án bằng chuột. Tiếng Việt cũng có thanh — nhưng quy tắc đặt dấu trên nguyên âm khác.',
      },
      {
        id: 'ch1-s2',
        title: 'Bốn thanh + thanh nhẹ',
        teachesConcepts: ['tones-chart', 'tone-audio', 'pinyin-typing', 'tone-2-3'],
        body:
          'Tiếng Trung có 4 thanh chính cộng thanh nhẹ (số 5). Nghe từng mẫu bên dưới, quan sát đường cao độ, rồi thử gõ ma1–ma5.',
        showToneChart: true,
        warmup: {
          id: 'w-ma3',
          prompt: 'Thử bấm phím [3] khi được hỏi về thanh 3 — đây là khởi động, không trừ HP.',
          acceptKeys: ['3'],
          success: 'Đúng — thanh 3 là thanh “con vịt” (xuống–lên).',
        },
      },
      {
        id: 'ch1-s5',
        title: 'Thanh 2 vs 3',
        teachesConcepts: ['tone-2-3', 'tone-speaking'],
        body: 'Ví dụ: má (2) vs mǎ (3). Nghe kỹ độ cao — đây là bẫy số một của người Việt.',
        hanzi: '马',
        pinyin: 'mǎ',
      },
      {
        id: 'ch1-s-strokes',
        title: 'Nét cơ bản & thứ tự viết',
        teachesConcepts: ['stroke-basics'],
        body:
          'Chữ Hán viết bằng nét. Bắt đầu từ hướng CHUNG cho hầu hết chữ: trên xuống dưới · trái sang phải · nhập nét trước, nét che sau (ví dụ nét ngang trên phủ chữ 木 sau khi đã vẽ thân cây). Một số nét bạn sẽ gặp: 一 (ngang), 丨 (dọc), 丿 (phẩy), ㇏ (móc), 𠃍 (khuyên vuông). Chưa cần viết tay — chỉ cần BIẾT có thứ tự, để sau này tách bộ dễ hơn.',
        hanzi: '木',
        pinyin: 'mù',
        strokeOrderHanzi: '木',
        strokeGallery: {
          basics: [
            { hanzi: '一', labelVi: 'ngang' },
            { hanzi: '丨', labelVi: 'dọc' },
            { hanzi: '丿', labelVi: 'phẩy' },
            { hanzi: '丶', labelVi: 'móc' },
            { hanzi: '乛', labelVi: 'khuyên vuông' },
          ],
          examples: [
            { hanzi: '木', captionVi: 'trên–dưới, trái–phải' },
            { hanzi: '十', captionVi: 'ngang trước, dọc sau' },
            { hanzi: '人', captionVi: 'phẩy rồi mác' },
            { hanzi: '水', captionVi: 'nét giữa trước, hai bên sau' },
            { hanzi: '永', captionVi: 'tám nét — ôn tổng hợp' },
          ],
        },
      },
      {
        id: 'ch1-s-structure',
        title: 'Cấu trúc chữ & bộ thủ là gì',
        teachesConcepts: ['char-structure', 'radicals-intro'],
        body: 'Ba kiểu ghép thường gặp: trái–phải, trên–dưới, bọc ngoài. Bộ thủ gợi ý nghĩa — xem ví dụ 明 bên dưới.',
        hanzi: '明',
        pinyin: 'míng',
        radicalCompose: {
          left: { hanzi: '日', label: 'nhật' },
          right: { hanzi: '月', label: 'nguyệt' },
          result: { hanzi: '明', pinyin: 'míng', label: 'sáng' },
          caption: '上 日 + 下 月 = 明 (左右/上下 tùy font — luôn đọc trái→phải)',
        },
        strokeOrderHanzi: '明',
      },
      {
        id: 'ch1-s-initial-pairs',
        title: 'Âm đầu hay lẫn (zh/z · ch/c · sh/s · b/p)',
        teachesConcepts: ['zh-z', 'ch-c', 'sh-s', 'b-p'],
        body:
          'Đây là bài phát âm riêng — không nằm trong danh sách từ HSK 3.0. Nghe từng mẫu, chọn đúng pinyin + chữ (1–4). Mỗi cặp là bẫy thường gặp của người Việt; vào ải chỉ sau khi đã nghe ở đây.',
        minimalPairDrills: ch1InitialPairDrills,
      },
      {
        id: 'ch1-s-radicals',
        title: '20 bộ thủ đầu (nhận diện)',
        teachesConcepts: ['radicals-20', 'visual-glyphs'],
        body: 'Một bộ mỗi thẻ: nghe, xem nét, rồi kiểm tra nhanh sau mỗi nhóm 5 bộ.',
        radicalDeck: ch1RadicalDeck20,
      },
      {
        id: 'ch1-s7',
        title: 'Ghép bộ thủ',
        teachesConcepts: ['radical-craft'],
        body:
          'Ví dụ “nghỉ” ghép bộ người và bộ cây — bạn sẽ gõ phím bộ thủ theo thứ tự trong trò.',
        hanzi: '休',
        pinyin: 'xiū',
        radicalCompose: {
          left: { hanzi: '亻', label: 'người' },
          right: { hanzi: '木', label: 'cây' },
          result: { hanzi: '休', pinyin: 'xiū', label: 'nghỉ' },
          caption: '亻 (người) + 木 (cây) = 休 (nghỉ)',
        },
        strokeOrderHanzi: '休',
      },
      {
        id: 'ch1-s8',
        title: 'Ngữ pháp & dạng ải',
        teachesConcepts: ['grammar-svo', 'cloze-typing', 'token-reorder', 'syntax-hunt', 'tone-speaking', 'visual-glyphs', 'pinyin-typing', 'tone-audio'],
        body: 'Câu Trung thường SVO như tiếng Việt.',
        hanzi: '我喝水',
        pinyin: 'wǒ hē shuǐ',
        meaningVi: 'Tôi uống nước.',
      },
    ],
  },
  {
    chapterId: 'ch2-jqx-radicals',
    title: 'Phát âm nền tảng · Thư viện cổ (tùy chọn)',
    slides: [
      {
        id: 'ch2-s1',
        title: 'j / q / x',
        teachesConcepts: ['j-q-x', 'pinyin-basics', 'tones-chart', 'pinyin-typing'],
        body:
          'j- đầu lưỡi (去 qù KHÔNG phải jù). q- môi tròn + hơi mạnh. x- như “s” môi té (西 xī).',
        hanzi: '东西',
        pinyin: 'dōngxi',
      },
      {
        id: 'ch2-s2',
        title: 'd / t',
        teachesConcepts: ['d-t'],
        body: 'd- (大 dà) không aspiration · t- (他 tā) có hơi — tương tự b/p.',
      },
      {
        id: 'ch2-s-strokes',
        title: 'Ôn nét & thứ tự viết',
        teachesConcepts: ['stroke-basics'],
        body: 'Nhắc lại: trên→dưới, trái→phải, khung trước nội dung sau. Giúp phân biệt 口 (khẩu) vs 日 (nhật) — 日 có nét ngang giữa.',
      },
      {
        id: 'ch2-s-structure',
        title: 'Ôn cấu trúc chữ',
        teachesConcepts: ['char-structure', 'radicals-intro'],
        body: '左+右, 上+下, bọc ngoài — mỗi chữ ít nhất một bộ. Trước khi ghép bộ trong ải, xác định bộ ở đâu (trái? trên? bọc?).',
      },
      {
        id: 'ch2-s-tone',
        title: 'Nói thanh 3',
        teachesConcepts: ['tone-speaking', 'tones-chart'],
        body: 'Ải [Luyện nói]: giữ Space, đọc theo đường cong cao độ.',
      },
      {
        id: 'ch2-s3',
        title: 'ü và phím v',
        teachesConcepts: ['u-umlaut', 'pinyin-typing'],
        body:
          'Gõ v cho ü: nv3 → nǚ (女). Sau j, q, x, y dùng u thường: ju1, qu4, yu3, xue2.',
        hanzi: '女儿',
        pinyin: "nǚ'ér",
        warmup: {
          id: 'w-v',
          prompt: 'Bấm [v] — ký tự bạn sẽ dùng để gõ ü.',
          acceptKeys: ['v'],
          success: 'Đúng — v thay cho ü khi gõ.',
        },
      },
      {
        id: 'ch2-s4',
        title: 'Ôn 10 bộ thủ cơ bản',
        teachesConcepts: ['radicals-20', 'radicals-intro', 'visual-glyphs', 'cloze-typing', 'syntax-hunt', 'hsk-pinyin-ready'],
        body: 'Ôn lại 10 bộ đầu — cùng thẻ tương tác như chương 1.',
        radicalDeck: {
          ...ch1RadicalDeck20,
          id: 'ch2-radicals-10',
          title: '10 bộ thủ — ôn',
          cards: ch1RadicalDeck20.cards.slice(0, 10),
          cardsPerQuiz: 5,
        },
      },
      {
        id: 'ch2-s5',
        title: 'Ghép chữ',
        teachesConcepts: ['radical-craft', 'token-reorder', 'grammar-svo'],
        body: '好 = nữ + con · 明 = nhật + nguyệt · 林 = cây + cây. Thứ tự trái→phải, trên→dưới.',
        hanzi: '好',
        pinyin: 'hǎo',
        radicalCompose: {
          left: { hanzi: '女', label: 'nữ' },
          right: { hanzi: '子', label: 'con' },
          result: { hanzi: '好', pinyin: 'hǎo', label: 'tốt' },
        },
      },
    ],
  },
]

export function chapterLessons(): ChapterLesson[] {
  return [...introLessons, ...hsk1LessonsCache]
}

export const tutorialSlides: LessonSlide[] = [
  {
    id: 'tut-1',
    title: 'Chào! Học viện võ lâm',
    body:
      'Bạn là tân đệ. Đi ải học Hán ngữ — bàn phím là chính khi thi, chuột dùng được ở menu và bài học.',
  },
  {
    id: 'tut-2',
    title: 'Phím cơ bản',
    body:
      '[Enter] xác nhận · [P]/[Esc] tạm dừng · [Tab] giải thích (khi mở khóa) · [R] nghe · [↑↓] menu · [V] đổi giọng.',
  },
  {
    id: 'tut-3',
    title: 'Đọc bài học trước khi vào chương',
    body:
      'Mỗi chương có Bài học trước khi vào ải (bản đồ · ô Bài học). Trong ải: [← →] xem lại câu đã làm (không đổi điểm).',
  },
  {
    id: 'tut-4',
    title: 'Độ khó',
    body:
      'Dễ / Vừa / Khó trong Cài đặt. Dễ: thời gian dài, nhiều HP. Có Chế độ luyện (không trừ HP).',
  },
]

export function getLesson(chapterId: string): ChapterLesson | undefined {
  return chapterLessons().find((l) => l.chapterId === chapterId)
}