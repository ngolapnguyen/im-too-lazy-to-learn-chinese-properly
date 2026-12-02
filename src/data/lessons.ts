export interface LessonWarmup {
  id: string
  prompt: string
  /** keys user can press */
  acceptKeys: string[]
  success: string
}

import type { ConceptId } from './concepts'

export interface LessonSlide {
  id: string
  title: string
  body: string
  teachesConcepts?: (ConceptId | string)[]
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
    title: 'Bài học · Chương 1',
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
        body:
          'Hầu hết chữ ghép từ ít nhất hai phần. Ba kiểu hay gặp: 左右 trái–phải (休：亻 + 木), 上下 trên–dưới (明：日 + 月), 包围 bọc ngoài (国：囗 + bên trong). Bộ thủ (radical) = phần gợi ý nghĩa hoặc âm — thường đứng trái hoặc trên. Ví dụ 氵 liên quan nước, 讠 liên quan lời. Ải sau sẽ bắt bạn nhận bộ và ghép bộ — học nét & cấu trúc trước để không “đoán mò”.',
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
        id: 'ch1-s3',
        title: 'Bẫy zh / z (retroflex vs răng)',
        teachesConcepts: ['zh-z'],
        body:
          'zh- (知 zhī): đầu lưỡi cong về vòm miệng — KHÁC hẳn z- (字 zì) nhẹ ở răng. Mẹo cho người Việt: zh không phải “ch” hay “tr”; tưởng tượng lưỡi cuộn nhẹ như phát âm “r” Anh rồi bật “i”. Nghe cặp minimal bên dưới trước khi vào ải.',
        hanzi: '知道',
        pinyin: 'zhīdào',
      },
      {
        id: 'ch1-s4',
        title: 'ch / c và sh / s',
        teachesConcepts: ['ch-c', 'sh-s'],
        body:
          'ch- cong mạnh (吃 chī) vs c- (词 cí). sh- (是 shì) vs s- (四 sì): sh lưỡi cong, s ở răng.',
        hanzi: '知道',
        pinyin: 'zhīdào',
      },
      {
        id: 'ch1-s6',
        title: 'b / p',
        teachesConcepts: ['b-p'],
        body:
          'b- không hơi ( báo) · p- có hơi mạnh (pó). Giống “b” vs “ph” trong tiếng Việt.',
      },
      {
        id: 'ch1-s-radicals',
        title: '20 bộ thủ đầu (nhận diện)',
        teachesConcepts: ['radicals-20', 'visual-glyphs'],
        body:
          'Chữ Hán ghép từ bộ thủ (hình gợi nghĩa). Học nhận mặt: 人 người · 木 cây · 日 nhật · 月 nguyệt · 水 thủy · 火 hỏa · 土 thổ · 女 nữ · 子 tử · 口 khẩu · 目 mục · 手 thủ · 心 tâm · 口 miệng · 竹 trúc · 糸 mịch · 言 ngôn · 金 kim · 足 túc · 马 mã · 车 xa. Trong ải bạn gõ phím bộ theo thứ tự trái→phải.',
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
        id: 'ch1-s-audio',
        title: 'Thử: nghe & chọn',
        teachesConcepts: ['tone-audio'],
        body: 'Ải [Nghe phân biệt]: nghe mẫu, bấm 1–4 (hoặc H/J/K/L). Không cần chuột.',
        warmup: {
          id: 'w-audio',
          prompt: 'Bấm [1] — thử chọn đáp án (không trừ HP).',
          acceptKeys: ['1'],
          success: 'Đúng — trong ải bạn chọn 1–4 để khớp âm thanh.',
        },
      },
      {
        id: 'ch1-s-type',
        title: 'Thử: gõ pinyin',
        teachesConcepts: ['pinyin-typing'],
        body: 'Ải [Gõ pinyin]: mỗi âm tiết kết bằng số thanh — 你好 → ni3hao3 (có thể gõ liền hoặc có dấu cách).',
        hanzi: '你好',
        pinyin: 'nǐ hǎo',
        warmup: {
          id: 'w-type',
          prompt: 'Bấm phím [3] để thử đặt thanh 3 lên âm tiết đang gõ.',
          acceptKeys: ['3'],
          success: 'Thanh 3 (hạ–lên) thường gắn cuối âm tiết: …hao3.',
        },
      },
      {
        id: 'ch1-s-visual',
        title: 'Thử: nhận mặt chữ',
        teachesConcepts: ['visual-glyphs'],
        body: 'Ải [Nhận mặt chữ]: bốn ô hanzi giống nhau — bấm 1–4.',
        warmup: {
          id: 'w-visual',
          prompt: 'Bấm [2] — thử phím trên bàn phím.',
          acceptKeys: ['2'],
          success: 'Đúng — chọn ô đúng bằng số.',
        },
      },
      {
        id: 'ch1-s-mic',
        title: 'Thử: nói thanh',
        teachesConcepts: ['tone-speaking'],
        body: 'Ải [Luyện nói]: giữ Space, đọc theo đường cong. Không cần Azure — dùng micro trong trình duyệt.',
        warmup: {
          id: 'w-mic',
          prompt: 'Bấm [Space] một lần (thử phím).',
          acceptKeys: [' ', 'spacebar'],
          success: 'Trong ải: giữ Space để ghi âm.',
        },
      },
      {
        id: 'ch1-s-cloze',
        title: 'Thử: điền từ',
        teachesConcepts: ['cloze-typing', 'u-umlaut'],
        body: 'Ải [Điền pinyin]: gõ pinyin của từ thiếu (kèm số thanh).',
        warmup: {
          id: 'w-cloze',
          prompt: 'Bấm [v] — gõ ü bằng v.',
          acceptKeys: ['v'],
          success: 'v → ü khi gõ.',
        },
      },
      {
        id: 'ch1-s-token',
        title: 'Thử: sắp xếp câu',
        teachesConcepts: ['token-reorder'],
        body: 'Ải [Sắp từ]: bấm 1–4 để đặt từ vào ô trống, Enter nộp.',
        warmup: {
          id: 'w-token',
          prompt: 'Bấm [4] — thử đặt từ.',
          acceptKeys: ['4'],
          success: 'Số trên mỗi từ = phím đặt vào ô trống kế tiếp.',
        },
      },
      {
        id: 'ch1-s-syntax',
        title: 'Thử: tìm lỗi ngữ pháp',
        teachesConcepts: ['syntax-hunt'],
        body: 'Ải [Tìm từ sai]: bấm số trên ô chữ thừa/sai trong câu.',
        warmup: {
          id: 'w-syntax',
          prompt: 'Bấm [1] — chọn ô đầu tiên (ví dụ).',
          acceptKeys: ['1'],
          success: 'Chọn đúng ô sai, Enter nộp.',
        },
      },
      {
        id: 'ch1-s8',
        title: 'Ngữ pháp khởi động',
        teachesConcepts: ['grammar-svo'],
        body:
          'Trật tự cơ bản: Chủ ngữ + Động từ + Tân ngữ (SVO) giống Việt. Không chia động từ theo thì. Danh từ thường cần lượng từ (measure word): 三个人 sān ge rén.',
      },
    ],
  },
  {
    chapterId: 'ch2-jqx-radicals',
    title: 'Bài học · Chương 2',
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
        title: 'Bộ 人 木 日 月 水 火 土 女 子 口',
        teachesConcepts: ['radicals-20', 'radicals-intro'],
        body:
          'Học nhận diện bộ: 人 người, 木 cây, 日 mặt trời, 月 trăng, 水 nước, 火 lửa, 土 đất, 女 nữ, 子 con, 口 miệng. Mỗi bộ có phím riêng trong trò.',
      },
      {
        id: 'ch2-s5',
        title: 'Ghép chữ',
        teachesConcepts: ['radical-craft'],
        body: '好 = nữ + con · 明 = nhật + nguyệt · 林 = cây + cây. Thứ tự trái→phải, trên→dưới.',
        hanzi: '好',
        pinyin: 'hǎo',
        radicalCompose: {
          left: { hanzi: '女', label: 'nữ' },
          right: { hanzi: '子', label: 'con' },
          result: { hanzi: '好', pinyin: 'hǎo', label: 'tốt' },
        },
      },
      {
        id: 'ch2-s-visual',
        title: 'Nhận mặt chữ (口 vs 日)',
        teachesConcepts: ['visual-glyphs'],
        body: 'Ải [Nhận mặt chữ]: bốn hanzi gần giống — dùng số 1–4. Soi nét vuông 口 và 日.',
      },
      {
        id: 'ch2-s-cloze',
        title: 'Điền pinyin trong câu',
        teachesConcepts: ['cloze-typing'],
        body: 'Ải [Điền]: gõ pinyin ô trống, kèm số thanh.',
      },
      {
        id: 'ch2-s-token',
        title: 'Sắp từ thành câu',
        teachesConcepts: ['token-reorder', 'grammar-svo'],
        body: 'Ải [Sắp từ]: bấm số để đặt từ vào chỗ trống.',
      },
      {
        id: 'ch2-s-syntax',
        title: 'Tìm từ sai',
        teachesConcepts: ['syntax-hunt', 'hsk-pinyin-ready'],
        body:
          'Ải [Tìm lỗi]: chọn ô chữ không hợp ngữ pháp. Xong Nhập môn → mở khóa HSK 1.',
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