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

export interface LessonConceptCard {
  id: string
  titleVi: string
  bodyVi: string
  hanzi?: string
  pinyin?: string
  rawPinyin?: string
  meaningVi?: string
  quickCheck?: {
    promptVi: string
    acceptKeys: string[]
    successVi: string
  }
}

export interface LessonSlide {
  id: string
  title: string
  body: string
  vocabDeck?: { words: LessonVocabWord[] }
  grammarReveal?: LessonGrammarReveal
  /** One idea per card — replaces long prose `body` on intro slides */
  conceptDeck?: { cards: LessonConceptCard[] }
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
        body: 'Lật từng thẻ — một ý mỗi lần.',
        conceptDeck: {
          cards: [
            {
              id: 'ch1-s1-c1',
              titleVi: 'Pinyin là phiên âm Latin',
              bodyVi: 'Pinyin chép âm tiếng Hán bằng chữ Latin + số thanh (1–5).',
            },
            {
              id: 'ch1-s1-c2',
              titleVi: 'Bàn phím là chính',
              bodyVi: 'Trong ải bạn GÕ pinyin + số thanh. Chuột chỉ ở menu và bài học.',
              quickCheck: {
                promptVi: 'Bấm [1] — thanh 1 (bằng).',
                acceptKeys: ['1'],
                successVi: 'Đúng — thanh 1 cao bằng.',
              },
            },
            {
              id: 'ch1-s1-c3',
              titleVi: 'Thanh khác tiếng Việt',
              bodyVi: 'Tiếng Việt cũng có thanh, nhưng quy tắc đặt dấu trên nguyên âm trong pinyin khác Hán ngữ.',
            },
          ],
        },
      },
      {
        id: 'ch1-s2',
        title: 'Bốn thanh + thanh nhẹ',
        teachesConcepts: ['tones-chart', 'tone-audio', 'pinyin-typing', 'tone-2-3'],
        body: 'Nghe ma1–ma5 · xem biểu đồ · gõ thử.',
        conceptDeck: {
          cards: [
            {
              id: 'ch1-s2-c1',
              titleVi: 'Năm thanh',
              bodyVi: 'Bốn thanh chính + thanh nhẹ (số 5). Mỗi thanh có đường cao độ riêng.',
              hanzi: '妈',
              pinyin: 'mā',
              rawPinyin: 'ma1',
            },
            {
              id: 'ch1-s2-c2',
              titleVi: 'Nghe rồi gõ',
              bodyVi: 'Bảng bên dưới: nghe [R] hoặc loa, quan sát đồ thị, gõ ma1–ma5.',
              quickCheck: {
                promptVi: 'Khởi động: bấm [3] — thanh con vịt (không trừ HP).',
                acceptKeys: ['3'],
                successVi: 'Đúng — thanh 3 xuống rồi lên.',
              },
            },
          ],
        },
        showToneChart: true,
      },
      {
        id: 'ch1-s5',
        title: 'Thanh 2 vs 3',
        teachesConcepts: ['tone-2-3', 'tone-speaking'],
        body: 'Bẫy thanh phổ biến nhất.',
        conceptDeck: {
          cards: [
            {
              id: 'ch1-s5-c1',
              titleVi: 'Má (thanh 2)',
              bodyVi: 'Thanh 2: lên cao.',
              hanzi: '麻',
              pinyin: 'má',
              rawPinyin: 'ma2',
            },
            {
              id: 'ch1-s5-c2',
              titleVi: 'Mǎ (thanh 3)',
              bodyVi: 'Thanh 3: xuống rồi lên (“con vịt”).',
              hanzi: '马',
              pinyin: 'mǎ',
              rawPinyin: 'ma3',
              quickCheck: {
                promptVi: 'Bấm [3] — chọn thanh con vịt.',
                acceptKeys: ['3'],
                successVi: 'Đúng — 马 mǎ là thanh 3.',
              },
            },
          ],
        },
      },
      {
        id: 'ch1-s-strokes',
        title: 'Nét cơ bản & thứ tự viết',
        teachesConcepts: ['stroke-basics'],
        body: 'Thứ tự nét → dễ nhận bộ.',
        conceptDeck: {
          cards: [
            {
              id: 'ch1-s-strokes-c1',
              titleVi: 'Quy tắc chung',
              bodyVi: 'Trên → dưới · trái → phải · nhập nét trước, nét che sau.',
            },
            {
              id: 'ch1-s-strokes-c2',
              titleVi: 'Ví dụ 木 (mùc)',
              bodyVi: 'Chưa cần viết tay — chỉ quan sát thứ tự để sau này tách bộ thủ.',
              hanzi: '木',
              pinyin: 'mù',
              rawPinyin: 'mu4',
            },
            {
              id: 'ch1-s-strokes-c3',
              titleVi: 'Nét cơ bản',
              bodyVi: '一 ngang · 丨 dọc · 丿 phẩy · 丶 chấm · 乛 khuyên vuông — xem bảng bên dưới.',
            },
          ],
        },
        strokeOrderHanzi: '木',
        strokeGallery: {
          basics: [
            { hanzi: '一', labelVi: 'ngang' },
            { hanzi: '丨', labelVi: 'dọc' },
            { hanzi: '丿', labelVi: 'phẩy' },
            { hanzi: '丶', labelVi: 'chấm' },
            { hanzi: '乛', labelVi: 'khuyên vuông' },
          ],
          examples: [
            { hanzi: '木', captionVi: 'trên–dưới, trái–phải' },
            { hanzi: '十', captionVi: 'ngang trước, dọc sau' },
            { hanzi: '人', captionVi: 'phẩy rồi mác' },
            { hanzi: '水', captionVi: 'nét giữa trước, hai bên sau' },
            { hanzi: '永', captionVi: 'năm nét — ôn tổng hợp' },
          ],
        },
      },
      {
        id: 'ch1-s-structure',
        title: 'Cấu trúc chữ & bộ thủ là gì',
        teachesConcepts: ['char-structure', 'radicals-intro'],
        body: 'Ghép thành phần · bộ gợi ý nghĩa.',
        conceptDeck: {
          cards: [
            {
              id: 'ch1-s-structure-c1',
              titleVi: 'Ba kiểu ghép',
              bodyVi: 'Trái–phải · trên–dưới · bọc ngoài — hầu hết chữ thuộc một trong ba.',
            },
            {
              id: 'ch1-s-structure-c2',
              titleVi: 'Bộ thủ',
              bodyVi: 'Bộ thủ thường gợi ý nghĩa hoặc âm. Nhận bộ → đoán nghĩa nhanh hơn.',
              hanzi: '明',
              pinyin: 'míng',
              rawPinyin: 'ming2',
              meaningVi: 'sáng',
            },
          ],
        },
        radicalCompose: {
          left: { hanzi: '日', label: 'nhật' },
          right: { hanzi: '月', label: 'nguyệt' },
          result: { hanzi: '明', pinyin: 'míng', label: 'sáng' },
          caption: '日 (trái) + 月 (phải) = 明 — đọc trái → phải',
        },
        strokeOrderHanzi: '明',
      },
      {
        id: 'ch1-s-initial-pairs',
        title: 'Âm đầu hay lẫn (zh/z · ch/c · sh/s · b/p)',
        teachesConcepts: ['zh-z', 'ch-c', 'sh-s', 'b-p'],
        body: 'Nghe human audio · chọn 1–4.',
        conceptDeck: {
          cards: [
            {
              id: 'ch1-s-pairs-c1',
              titleVi: 'Không thuộc HSK — nhưng bắt buộc',
              bodyVi: 'Ải zh/z · ch/c · sh/s · b/p là bẫy người Việt. Luyện ở đây trước khi vào chương.',
            },
            {
              id: 'ch1-s-pairs-c2',
              titleVi: 'Cách luyện',
              bodyVi: 'Nghe mẫu (loa), chọn đúng pinyin + chữ bằng phím 1–4. Lặp đến khi tự tin.',
            },
          ],
        },
        minimalPairDrills: ch1InitialPairDrills,
      },
      {
        id: 'ch1-s-radicals',
        title: '20 bộ thủ đầu (nhận diện)',
        teachesConcepts: ['radicals-20', 'visual-glyphs'],
        body: '1 bộ / thẻ · quick-check mỗi 5 bộ.',
        conceptDeck: {
          cards: [
            {
              id: 'ch1-s-rad-c1',
              titleVi: 'Học bộ như flashcard',
              bodyVi: 'Nghe · xem StrokeOrder · Hán-Việt · gợi ý nhớ · ví dụ.',
            },
            {
              id: 'ch1-s-rad-c2',
              titleVi: 'Kiểm tra nhanh',
              bodyVi: 'Sau mỗi nhóm 5 bộ, chọn đúng chữ bằng phím 1–4.',
            },
          ],
        },
        radicalDeck: ch1RadicalDeck20,
      },
      {
        id: 'ch1-s7',
        title: 'Ghép bộ thủ',
        teachesConcepts: ['radical-craft'],
        body: 'Luyện ghép trong ải RADICAL_CRAFT.',
        conceptDeck: {
          cards: [
            {
              id: 'ch1-s7-c1',
              titleVi: '休 = người + cây',
              bodyVi: '亻 (người) + 木 (cây) → 休 nghỉ — nghỉ dưới bóng cây.',
              hanzi: '休',
              pinyin: 'xiū',
              rawPinyin: 'xiu1',
              meaningVi: 'nghỉ',
            },
            {
              id: 'ch1-s7-c2',
              titleVi: 'Trong ải',
              bodyVi: 'Gõ phím bộ theo thứ tự trái → phải / trên → dưới.',
            },
          ],
        },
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
        body: 'SVO · cloze · sắp xếp · săn cú pháp.',
        conceptDeck: {
          cards: [
            {
              id: 'ch1-s8-c1',
              titleVi: 'SVO',
              bodyVi: 'Chủ ngữ – Động từ – Tân ngữ, giống tiếng Việt.',
              hanzi: '我喝水',
              pinyin: 'wǒ hē shuǐ',
              rawPinyin: 'wo3 he1 shui3',
              meaningVi: 'Tôi uống nước.',
            },
            {
              id: 'ch1-s8-c2',
              titleVi: 'Các dạng ải',
              bodyVi: 'Cloze gõ từ · sắp thứ tự token · săn mẫu câu · luyện nói thanh.',
              quickCheck: {
                promptVi: 'Bấm [Enter] — sẵn sàng vào bản đồ?',
                acceptKeys: ['Enter'],
                successVi: 'Vào ải khi đã học xong bài này.',
              },
            },
          ],
        },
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
        body: 'j · q · x — ba âm môi.',
        conceptDeck: {
          cards: [
            {
              id: 'ch2-s1-c1',
              titleVi: 'j-',
              bodyVi: 'Đầu lưỡi — 去 qù (KHÔNG phải jù).',
              hanzi: '去',
              pinyin: 'qù',
              rawPinyin: 'qu4',
            },
            {
              id: 'ch2-s1-c2',
              titleVi: 'q-',
              bodyVi: 'Môi tròn + hơi mạnh hơn j.',
              hanzi: '七',
              pinyin: 'qī',
              rawPinyin: 'qi1',
            },
            {
              id: 'ch2-s1-c3',
              titleVi: 'x-',
              bodyVi: 'Như “s” môi té.',
              hanzi: '西',
              pinyin: 'xī',
              rawPinyin: 'xi1',
            },
          ],
        },
      },
      {
        id: 'ch2-s2',
        title: 'd / t',
        teachesConcepts: ['d-t'],
        body: 'Aspiration giống b/p.',
        conceptDeck: {
          cards: [
            {
              id: 'ch2-s2-c1',
              titleVi: 'd-',
              bodyVi: 'Không hơi — 大 dà.',
              hanzi: '大',
              pinyin: 'dà',
              rawPinyin: 'da4',
            },
            {
              id: 'ch2-s2-c2',
              titleVi: 't-',
              bodyVi: 'Có hơi — 他 tā.',
              hanzi: '他',
              pinyin: 'tā',
              rawPinyin: 'ta1',
            },
          ],
        },
      },
      {
        id: 'ch2-s-strokes',
        title: 'Ôn nét & thứ tự viết',
        teachesConcepts: ['stroke-basics'],
        body: '口 vs 日',
        conceptDeck: {
          cards: [
            {
              id: 'ch2-s-strokes-c1',
              titleVi: 'Quy tắc',
              bodyVi: 'Trên→dưới · trái→phải · khung trước nội dung sau.',
            },
            {
              id: 'ch2-s-strokes-c2',
              titleVi: 'Khẩu vs nhật',
              bodyVi: '口 khẩu — 日 nhật có nét ngang giữa.',
              hanzi: '日',
              pinyin: 'rì',
              rawPinyin: 'ri4',
              meaningVi: 'mặt trời / nhật',
            },
          ],
        },
      },
      {
        id: 'ch2-s-structure',
        title: 'Ôn cấu trúc chữ',
        teachesConcepts: ['char-structure', 'radicals-intro'],
        body: 'Vị trí bộ trong chữ.',
        conceptDeck: {
          cards: [
            {
              id: 'ch2-s-structure-c1',
              titleVi: 'Ba kiểu',
              bodyVi: '左+右 · 上+下 · bọc ngoài.',
            },
            {
              id: 'ch2-s-structure-c2',
              titleVi: 'Trước ải RADICAL_CRAFT',
              bodyVi: 'Xác định bộ ở đâu: trái? trên? bọc?',
              quickCheck: {
                promptVi: 'Bấm [1] — bộ thường ở bên trái?',
                acceptKeys: ['1'],
                successVi: 'Đúng — nhiều chữ ghép trái–phải.',
              },
            },
          ],
        },
      },
      {
        id: 'ch2-s-tone',
        title: 'Nói thanh 3',
        teachesConcepts: ['tone-speaking', 'tones-chart'],
        body: 'Space + đường cong.',
        conceptDeck: {
          cards: [
            {
              id: 'ch2-s-tone-c1',
              titleVi: 'Ải luyện nói',
              bodyVi: 'Giữ Space, đọc theo đường cao độ thanh 3.',
              hanzi: '马',
              pinyin: 'mǎ',
              rawPinyin: 'ma3',
            },
          ],
        },
      },
      {
        id: 'ch2-s3',
        title: 'ü và phím v',
        teachesConcepts: ['u-umlaut', 'pinyin-typing'],
        body: 'Phím v = ü',
        conceptDeck: {
          cards: [
            {
              id: 'ch2-s3-c1',
              titleVi: 'Gõ v',
              bodyVi: 'nv3 → nǚ (女).',
              hanzi: '女',
              pinyin: 'nǚ',
              rawPinyin: 'nv3',
              meaningVi: 'phụ nữ',
            },
            {
              id: 'ch2-s3-c2',
              titleVi: 'Sau j, q, x, y',
              bodyVi: 'Dùng u thường: ju1, qu4, yu3, xue2.',
              hanzi: '女儿',
              pinyin: "nǚ'ér",
              rawPinyin: 'nv3 er2',
              meaningVi: 'con gái',
            },
          ],
        },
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
        body: 'Ôn 10 bộ — thẻ + quiz.',
        conceptDeck: {
          cards: [
            {
              id: 'ch2-s4-c1',
              titleVi: 'Giống chương 1',
              bodyVi: 'Một bộ mỗi thẻ: nghe, nét, Hán-Việt, quick-check.',
            },
          ],
        },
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
        body: 'Ghép bộ — ví dụ 好.',
        conceptDeck: {
          cards: [
            {
              id: 'ch2-s5-c1',
              titleVi: '好 hǎo',
              bodyVi: '女 + 子 → tốt.',
              hanzi: '好',
              pinyin: 'hǎo',
              rawPinyin: 'hao3',
              meaningVi: 'tốt',
            },
            {
              id: 'ch2-s5-c2',
              titleVi: 'Thứ tự',
              bodyVi: 'Trái→phải, trên→dưới — xem sơ đồ bên dưới.',
            },
          ],
        },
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