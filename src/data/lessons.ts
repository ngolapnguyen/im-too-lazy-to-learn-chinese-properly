export interface LessonWarmup {
  id: string
  prompt: string
  /** keys user can press */
  acceptKeys: string[]
  success: string
}

export interface LessonSlide {
  id: string
  title: string
  body: string
  hanzi?: string
  pinyin?: string
  showToneChart?: boolean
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

export const chapterLessons: ChapterLesson[] = [
  {
    chapterId: 'ch1-zh-z-tones',
    title: 'Bài học · Chương 1',
    slides: [
      {
        id: 'ch1-s1',
        title: 'Pinyin là gì?',
        body:
          'Pinyin = phiên âm Latin cho tiếng Trung. Bạn sẽ GÕ pinyin + số thanh, không chọn đáp án bằng chuột. Tiếng Việt cũng có thanh — nhưng quy tắc đặt dấu trên nguyên âm khác.',
      },
      {
        id: 'ch1-s2',
        title: 'Bốn thanh + thanh nhẹ',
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
        id: 'ch1-s3',
        title: 'Bẫy zh / z',
        body:
          'zh- (知 zhī): đầu lưỡi cong về vòm — KHÁC z- (字 zì) nhẹ ở răng. Người Việt hay gộp thành “ch/tr”.',
        hanzi: '知道',
        pinyin: 'zhīdào',
      },
      {
        id: 'ch1-s4',
        title: 'ch / c và sh / s',
        body:
          'ch- cong mạnh (吃 chī) vs c- (词 cí). sh- (是 shì) vs s- (四 sì): sh lưỡi cong, s ở răng.',
      },
      {
        id: 'ch1-s5',
        title: 'Thanh 2 vs 3',
        body: 'Ví dụ: má (2) vs mǎ (3). Nghe kỹ độ cao — đây là bẫy số một của người Việt.',
        hanzi: '马',
        pinyin: 'mǎ',
      },
      {
        id: 'ch1-s6',
        title: 'b / p',
        body:
          'b- không hơi ( báo) · p- có hơi mạnh (pó). Giống “b” vs “ph” trong tiếng Việt.',
      },
      {
        id: 'ch1-s7',
        title: 'Bộ thủ đầu tiên',
        body:
          'Chữ Hán ghép từ bộ thủ. Ví dụ “nghỉ” ghép bộ người và bộ cây — bạn sẽ gõ phím bộ thủ theo thứ tự trong trò.',
        hanzi: '休',
        pinyin: 'xiū',
        radicalCompose: {
          left: { hanzi: '亻', label: 'người' },
          right: { hanzi: '木', label: 'cây' },
          result: { hanzi: '休', pinyin: 'xiū', label: 'nghỉ' },
          caption: '亻 (người) + 木 (cây) = 休 (nghỉ)',
        },
      },
      {
        id: 'ch1-s8',
        title: 'Ngữ pháp khởi động',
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
        body:
          'j- đầu lưỡi (去 qù KHÔNG phải jù). q- môi tròn + hơi mạnh. x- như “s” môi té (西 xī).',
        hanzi: '东西',
        pinyin: 'dōngxi',
      },
      {
        id: 'ch2-s2',
        title: 'd / t',
        body: 'd- (大 dà) không aspiration · t- (他 tā) có hơi — tương tự b/p.',
      },
      {
        id: 'ch2-s3',
        title: 'ü và phím v',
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
        body:
          'Học nhận diện bộ: 人 người, 木 cây, 日 mặt trời, 月 trăng, 水 nước, 火 lửa, 土 đất, 女 nữ, 子 con, 口 miệng. Mỗi bộ có phím riêng trong trò.',
      },
      {
        id: 'ch2-s5',
        title: 'Ghép chữ',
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
      '[Enter] xác nhận · [P]/[Esc] tạm dừng · [Tab] giải thích (khi mở khóa) · [R] nghe · [J/K] menu.',
  },
  {
    id: 'tut-3',
    title: 'Đọc bài học trước khi vào chương',
    body:
      'Mỗi chương có Bài học (Enter / click trên bản đồ). [P] hoặc double-click = vào ải trực tiếp.',
  },
  {
    id: 'tut-4',
    title: 'Độ khó',
    body:
      'Dễ / Vừa / Khó trong Cài đặt. Dễ: thời gian dài, nhiều HP. Có Chế độ luyện (không trừ HP).',
  },
]

export function getLesson(chapterId: string): ChapterLesson | undefined {
  return chapterLessons.find((l) => l.chapterId === chapterId)
}