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
        id: 'ch1-s-audio',
        title: 'Thử: nghe & chọn',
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
  return chapterLessons.find((l) => l.chapterId === chapterId)
}