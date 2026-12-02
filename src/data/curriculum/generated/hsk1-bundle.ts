/** AUTO-GENERATED — npm run curriculum:build -- 1 */
import type { Chapter } from '../../../types/game'
import type { ChapterLesson } from '../../lessons'

export const hsk1Meta = {
  "level": 1,
  "generatedAt": "2026-12-02T16:50:21.217Z",
  "stats": {
    "words": 506,
    "units": 29,
    "nodes": 311,
    "clipsEstimate": 506
  },
  "llmUsed": false,
  "pendingViReview": 0
} as const

export const hsk1Chapters: Chapter[] = [
  {
    "id": "hsk1-u01-numbers",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 1 · Numbers",
    "mapLabel": "Đơn 1",
    "theme": "bamboo",
    "description": "18 từ · Câu với 是 (thì là)",
    "warmupNodeIds": [
      "hsk1-u01-numbers-n00"
    ],
    "bossNodeIds": [
      "hsk1-u01-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u01-numbers-n00",
        "chapterId": "hsk1-u01-numbers",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "爱",
          "pinyin": "ài",
          "rawPinyin": "ai4",
          "meaningVi": "yêu, yêu thương",
          "hanViet": "Ái"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "ài",
            "hanzi": "爱",
            "rawPinyin": "ai4",
            "meaningVi": "yêu, yêu thương",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "bā",
            "hanzi": "八",
            "rawPinyin": "ba1",
            "meaningVi": "tám, số 8",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "bà",
            "hanzi": "爸",
            "rawPinyin": "ba4",
            "meaningVi": "bố, ba",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "bā",
            "hanzi": "吧",
            "rawPinyin": "ba1",
            "meaningVi": "trợ từ ngữ khí (nhé, đi)",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "爱",
              "pinyin": "ài",
              "vi": "yêu, yêu thương"
            },
            {
              "hanzi": "八",
              "pinyin": "bā",
              "vi": "tám, số 8"
            },
            {
              "hanzi": "爸",
              "pinyin": "bà",
              "vi": "bố, ba"
            }
          ]
        }
      },
      {
        "id": "hsk1-u01-numbers-n02",
        "chapterId": "hsk1-u01-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "爱",
          "pinyin": "ài",
          "rawPinyin": "ai4",
          "meaningVi": "yêu, yêu thương",
          "hanViet": "Ái",
          "mnemonic": "Giơ tay (爫) che chở dưới mái (冖) cho người bạn (友) → 'yêu thương' = 爱.",
          "strokeHint": "Viết 爫 trên (ba nét chụp), rồi 冖 (khăn che), rồi 友 dưới (一-phẩy → 又). Mẹo: tay che trên, bạn được ôm dưới."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Ái · Ghi nhớ: Giơ tay (爫) che chở dưới mái (冖) cho người bạn (友) → 'yêu thương' = 爱. · HSK 1: to love; to be fond of; to like",
          "examples": [
            {
              "hanzi": "爱",
              "pinyin": "ài",
              "vi": "yêu, yêu thương"
            }
          ]
        }
      },
      {
        "id": "hsk1-u01-numbers-n03",
        "chapterId": "hsk1-u01-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "爱好",
          "pinyin": "ài hào",
          "rawPinyin": "ai4hao4",
          "meaningVi": "thích",
          "hanViet": "Ái Hảo"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Ái Hảo · HSK 1: to like; to be fond of; to take pleasure in; to be keen on",
          "examples": [
            {
              "hanzi": "爱好",
              "pinyin": "ài hào",
              "vi": "thích"
            }
          ]
        }
      },
      {
        "id": "hsk1-u01-numbers-n04",
        "chapterId": "hsk1-u01-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "八",
          "pinyin": "bā",
          "rawPinyin": "ba1",
          "meaningVi": "tám, số 8",
          "hanViet": "Bát",
          "mnemonic": "Một phẩy một mác tách rời hai phía → con số 'tám' = 八.",
          "strokeHint": "Viết phẩy (nghiêng trái) → mác (nghiêng phải). Đúng 2 nét, không chạm nhau. Mẹo: hai nét xoè ra như cánh."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Bát · Ghi nhớ: Một phẩy một mác tách rời hai phía → con số 'tám' = 八. · HSK 1: eight; 8",
          "examples": [
            {
              "hanzi": "八",
              "pinyin": "bā",
              "vi": "tám, số 8"
            }
          ]
        }
      },
      {
        "id": "hsk1-u01-numbers-n05",
        "chapterId": "hsk1-u01-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "爸",
          "pinyin": "bà",
          "rawPinyin": "ba4",
          "meaningVi": "bố, ba",
          "hanViet": "Ba",
          "mnemonic": "Người cha (父) được con gọi thân mật bằng âm 'ba (巴)' → 'bố' = 爸.",
          "strokeHint": "Viết 父 trên (chấm → phẩy → phẩy → mác), rồi 巴 dưới (gập → ngang → sổ-gập → sổ-cong-móc). Mẹo: cha ở trên, âm 'ba' ở dưới."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Ba · Ghi nhớ: Người cha (父) được con gọi thân mật bằng âm 'ba (巴)' → 'bố' = 爸. · HSK 1: father",
          "examples": [
            {
              "hanzi": "爸",
              "pinyin": "bà",
              "vi": "bố, ba"
            }
          ]
        }
      },
      {
        "id": "hsk1-u01-numbers-n06",
        "chapterId": "hsk1-u01-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "爸爸",
          "pinyin": "bà ba",
          "rawPinyin": "ba4ba5",
          "meaningVi": "cha"
        },
        "explanation": {
          "breakdown": "HSK 1: (coll.) father; dad",
          "examples": [
            {
              "hanzi": "爸爸",
              "pinyin": "bà ba",
              "vi": "cha"
            }
          ]
        }
      },
      {
        "id": "hsk1-u01-numbers-n07",
        "chapterId": "hsk1-u01-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "吧",
          "pinyin": "bā",
          "rawPinyin": "ba1",
          "meaningVi": "trợ từ ngữ khí (nhé, đi)",
          "hanViet": "Ba",
          "mnemonic": "Miệng (口) nói nhỏ thêm chữ 巴 phía sau → buông câu rủ rê nhẹ 'nhé' = 吧.",
          "strokeHint": "Viết 口 bên trái (3 nét), rồi 巴 bên phải (sổ → gập → ngang → sổ-cong-móc). Mẹo: miệng nhỏ, đuôi 巴 móc nhẹ."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Ba · Ghi nhớ: Miệng (口) nói nhỏ thêm chữ 巴 phía sau → buông câu rủ rê nhẹ 'nhé' = 吧. · HSK 1: bar (loanword) (serving drinks, or providing Internet access etc)",
          "examples": [
            {
              "hanzi": "吧",
              "pinyin": "bā",
              "vi": "trợ từ ngữ khí (nhé, đi)"
            }
          ]
        }
      },
      {
        "id": "hsk1-u01-numbers-n08",
        "chapterId": "hsk1-u01-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "白",
          "pinyin": "Bái",
          "rawPinyin": "Bai2",
          "meaningVi": "trắng",
          "hanViet": "Bạch",
          "mnemonic": "Một tia nắng (丿) rọi lên mặt trời (日) → sáng loá đến 'trắng' tinh = 白."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "白",
              "pinyin": "Bái"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "Bái",
          "answerRaw": "Bai2",
          "translationVi": "trắng"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Bai",
          "examples": []
        }
      },
      {
        "id": "hsk1-u01-numbers-n09",
        "chapterId": "hsk1-u01-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "白天",
          "pinyin": "bái tiān",
          "rawPinyin": "bai2tian1",
          "meaningVi": "ban ngày",
          "hanViet": "Bạch Thiên"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "白",
              "pinyin": "bái"
            },
            {
              "hanzi": "天",
              "pinyin": "tiān"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "bái",
          "answerRaw": "bai2",
          "translationVi": "ban ngày"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: daytime",
          "examples": []
        }
      },
      {
        "id": "hsk1-u01-numbers-n10",
        "chapterId": "hsk1-u01-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "百",
          "pinyin": "Bǎi",
          "rawPinyin": "Bai3",
          "meaningVi": "trăm",
          "hanViet": "Bách",
          "mnemonic": "Một (一) gộp với trắng (白) → đếm rõ tới con số 'trăm' = 百."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "百",
              "pinyin": "Bǎi"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "Bǎi",
          "answerRaw": "Bai3",
          "translationVi": "trăm"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Bai",
          "examples": []
        }
      },
      {
        "id": "hsk1-u01-numbers-boss",
        "chapterId": "hsk1-u01-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "爱",
          "pinyin": "ài",
          "rawPinyin": "ai4",
          "meaningVi": "yêu, yêu thương",
          "hanViet": "Ái",
          "mnemonic": "Giơ tay (爫) che chở dưới mái (冖) cho người bạn (友) → 'yêu thương' = 爱."
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "爱",
              "pinyin": "ài",
              "vi": "yêu, yêu thương"
            },
            {
              "hanzi": "爱好",
              "pinyin": "ài hào",
              "vi": "thích"
            },
            {
              "hanzi": "八",
              "pinyin": "bā",
              "vi": "tám, số 8"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u02-family",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 2 · Family",
    "mapLabel": "Đơn 2",
    "theme": "library",
    "description": "18 từ · Câu hỏi với 吗",
    "warmupNodeIds": [
      "hsk1-u02-family-n00"
    ],
    "bossNodeIds": [
      "hsk1-u02-family-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u02-family-n00",
        "chapterId": "hsk1-u02-family",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "北",
          "pinyin": "běi",
          "rawPinyin": "bei3",
          "meaningVi": "hướng Bắc",
          "hanViet": "Bắc"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "běi",
            "hanzi": "北",
            "rawPinyin": "bei3",
            "meaningVi": "hướng Bắc",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "běn",
            "hanzi": "本",
            "rawPinyin": "ben3",
            "meaningVi": "gốc",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "Bǐ",
            "hanzi": "比",
            "rawPinyin": "Bi3",
            "meaningVi": "so sánh, so với",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "Bié",
            "hanzi": "别",
            "rawPinyin": "Bie2",
            "meaningVi": "khác",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "北",
              "pinyin": "běi",
              "vi": "hướng Bắc"
            },
            {
              "hanzi": "本",
              "pinyin": "běn",
              "vi": "gốc"
            },
            {
              "hanzi": "比",
              "pinyin": "Bǐ",
              "vi": "so sánh, so với"
            }
          ]
        }
      },
      {
        "id": "hsk1-u02-family-n02",
        "chapterId": "hsk1-u02-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "杯子",
          "pinyin": "bēi zi",
          "rawPinyin": "bei1zi5",
          "meaningVi": "cốc",
          "hanViet": "Bôi Tử"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Bôi Tử · HSK 1: cup",
          "examples": [
            {
              "hanzi": "杯子",
              "pinyin": "bēi zi",
              "vi": "cốc"
            }
          ]
        }
      },
      {
        "id": "hsk1-u02-family-n03",
        "chapterId": "hsk1-u02-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "北",
          "pinyin": "běi",
          "rawPinyin": "bei3",
          "meaningVi": "hướng Bắc",
          "hanViet": "Bắc",
          "mnemonic": "Hai người (丬 và 匕) đứng quay lưng vào nhau → xưa nhà quay lưng về hướng lạnh = 'Bắc' = 北.",
          "strokeHint": "Viết bên trái trước (ngang → sổ → hất), rồi bên phải (phẩy → sổ-cong-móc). Mẹo: hai người tựa lưng nhau."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Bắc · Ghi nhớ: Hai người (丬 và 匕) đứng quay lưng vào nhau → xưa nhà quay lưng về hướng lạnh = 'Bắc' = 北. · HSK 1: north",
          "examples": [
            {
              "hanzi": "北",
              "pinyin": "běi",
              "vi": "hướng Bắc"
            }
          ]
        }
      },
      {
        "id": "hsk1-u02-family-n04",
        "chapterId": "hsk1-u02-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "北边",
          "pinyin": "běi biān",
          "rawPinyin": "bei3bian1",
          "meaningVi": "phía bắc",
          "hanViet": "Bắc Biên"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Bắc Biên · HSK 1: north",
          "examples": [
            {
              "hanzi": "北边",
              "pinyin": "běi biān",
              "vi": "phía bắc"
            }
          ]
        }
      },
      {
        "id": "hsk1-u02-family-n05",
        "chapterId": "hsk1-u02-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "北京",
          "pinyin": "Běi jīng",
          "rawPinyin": "Bei3jing1",
          "meaningVi": "Bắc Kinh, thủ đô nước Cộng hòa Nhân dân Trung Hoa",
          "hanViet": "Bắc kinh"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Bắc kinh · HSK 1: Beijing, capital of the People's Republic of China",
          "examples": [
            {
              "hanzi": "北京",
              "pinyin": "Běi jīng",
              "vi": "Bắc Kinh, thủ đô nước Cộng hòa Nhân dân Trung Hoa"
            }
          ]
        }
      },
      {
        "id": "hsk1-u02-family-n06",
        "chapterId": "hsk1-u02-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "本",
          "pinyin": "běn",
          "rawPinyin": "ben3",
          "meaningVi": "gốc",
          "hanViet": "Bản",
          "mnemonic": "Thêm một vạch (一) ngay phần rễ cây (木) để chỉ 'gốc' → cũng là lượng từ 'quyển' = 本.",
          "strokeHint": "Viết 木 trước (ngang → sổ → phẩy → mác), rồi vạch ngang ngắn ở gốc cuối cùng. Mẹo: vẽ cây rồi gạch dấu ở rễ."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Bản · Ghi nhớ: Thêm một vạch (一) ngay phần rễ cây (木) để chỉ 'gốc' → cũng là lượng từ 'quyển' = 本. · HSK 1: root",
          "examples": [
            {
              "hanzi": "本",
              "pinyin": "běn",
              "vi": "gốc"
            }
          ]
        }
      },
      {
        "id": "hsk1-u02-family-n07",
        "chapterId": "hsk1-u02-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "本子",
          "pinyin": "běn zi",
          "rawPinyin": "ben3zi5",
          "meaningVi": "sách",
          "hanViet": "Bản Tử"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Bản Tử · HSK 1: book",
          "examples": [
            {
              "hanzi": "本子",
              "pinyin": "běn zi",
              "vi": "sách"
            }
          ]
        }
      },
      {
        "id": "hsk1-u02-family-n08",
        "chapterId": "hsk1-u02-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "比",
          "pinyin": "Bǐ",
          "rawPinyin": "Bi3",
          "meaningVi": "so sánh, so với",
          "hanViet": "Tỉ",
          "mnemonic": "Hai người (匕匕) đứng sát cạnh nhau cùng chiều → đặt cạnh để 'so sánh' = 比."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "比",
              "pinyin": "Bǐ"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "Bǐ",
          "answerRaw": "Bi3",
          "translationVi": "so sánh, so với"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: Belgium",
          "examples": []
        }
      },
      {
        "id": "hsk1-u02-family-n09",
        "chapterId": "hsk1-u02-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "别",
          "pinyin": "Bié",
          "rawPinyin": "Bie2",
          "meaningVi": "khác",
          "hanViet": "Biệt",
          "mnemonic": "Lấy dao (刂) cắt tách riêng (另) ra → 'khác, chia tách' = 别."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "别",
              "pinyin": "Bié"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "Bié",
          "answerRaw": "Bie2",
          "translationVi": "khác"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Bie",
          "examples": []
        }
      },
      {
        "id": "hsk1-u02-family-n10",
        "chapterId": "hsk1-u02-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "别的",
          "pinyin": "bié de",
          "rawPinyin": "bie2de5",
          "meaningVi": "khác",
          "hanViet": "Biệt Đích"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "别",
              "pinyin": "bié"
            },
            {
              "hanzi": "的",
              "pinyin": "de"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "bié",
          "answerRaw": "bie2",
          "translationVi": "khác"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: else",
          "examples": []
        }
      },
      {
        "id": "hsk1-u02-family-boss",
        "chapterId": "hsk1-u02-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "杯子",
          "pinyin": "bēi zi",
          "rawPinyin": "bei1zi5",
          "meaningVi": "cốc",
          "hanViet": "Bôi Tử"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "杯子",
              "pinyin": "bēi zi",
              "vi": "cốc"
            },
            {
              "hanzi": "北",
              "pinyin": "běi",
              "vi": "hướng Bắc"
            },
            {
              "hanzi": "北边",
              "pinyin": "běi biān",
              "vi": "phía bắc"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u03-family",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 3 · Family",
    "mapLabel": "Đơn 3",
    "theme": "mountain",
    "description": "18 từ · Phủ định 不",
    "warmupNodeIds": [
      "hsk1-u03-family-n00"
    ],
    "bossNodeIds": [
      "hsk1-u03-family-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u03-family-n00",
        "chapterId": "hsk1-u03-family",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "茶",
          "pinyin": "chá",
          "rawPinyin": "cha2",
          "meaningVi": "trà, chè",
          "hanViet": "Trà"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "chá",
            "hanzi": "茶",
            "rawPinyin": "cha2",
            "meaningVi": "trà, chè",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "chā",
            "hanzi": "差",
            "rawPinyin": "cha1",
            "meaningVi": "kém, thiếu",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "Cháng",
            "hanzi": "常",
            "rawPinyin": "Chang2",
            "meaningVi": "thường, hay",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "chàng",
            "hanzi": "唱",
            "rawPinyin": "chang4",
            "meaningVi": "hát, xướng lên",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "茶",
              "pinyin": "chá",
              "vi": "trà, chè"
            },
            {
              "hanzi": "差",
              "pinyin": "chā",
              "vi": "kém, thiếu"
            },
            {
              "hanzi": "常",
              "pinyin": "Cháng",
              "vi": "thường, hay"
            }
          ]
        }
      },
      {
        "id": "hsk1-u03-family-n02",
        "chapterId": "hsk1-u03-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "茶",
          "pinyin": "chá",
          "rawPinyin": "cha2",
          "meaningVi": "trà, chè",
          "hanViet": "Trà",
          "mnemonic": "Lá non (艹) được người (人) hái từ cây (木) → đem pha thành 'trà' = 茶.",
          "strokeHint": "Viết 艹 trên cùng, rồi 人 (phẩy → mác) che, rồi 木 đáy. Mẹo: lá trên, người giữa, gốc cây dưới."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Trà · Ghi nhớ: Lá non (艹) được người (人) hái từ cây (木) → đem pha thành 'trà' = 茶. · HSK 1: tea",
          "examples": [
            {
              "hanzi": "茶",
              "pinyin": "chá",
              "vi": "trà, chè"
            }
          ]
        }
      },
      {
        "id": "hsk1-u03-family-n03",
        "chapterId": "hsk1-u03-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "差",
          "pinyin": "chā",
          "rawPinyin": "cha1",
          "meaningVi": "kém, thiếu",
          "hanViet": "Sai",
          "mnemonic": "Đầu dê (丷+thân) lệch khỏi cái thước thợ (工) ở đáy → đo ra 'thiếu, sai' = 差.",
          "strokeHint": "Viết 丷 hai chấm trên → các ngang và phẩy buông xuống trái → 工 ở đáy. Mẹo: sừng trên, thân nghiêng, thước dưới."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Sai · Ghi nhớ: Đầu dê (丷+thân) lệch khỏi cái thước thợ (工) ở đáy → đo ra 'thiếu, sai' = 差. · HSK 1: difference; discrepancy",
          "examples": [
            {
              "hanzi": "差",
              "pinyin": "chā",
              "vi": "kém, thiếu"
            }
          ]
        }
      },
      {
        "id": "hsk1-u03-family-n04",
        "chapterId": "hsk1-u03-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "常",
          "pinyin": "Cháng",
          "rawPinyin": "Chang2",
          "meaningVi": "thường, hay",
          "hanViet": "Thường",
          "mnemonic": "Tấm khăn (巾) treo dưới mái che - vật dùng 'thường' ngày, quen thuộc → 常.",
          "strokeHint": "Viết ⺌ trên (chấm → phẩy → chấm), rồi 冖 và 口, cuối cùng 巾 dưới đáy. Mẹo: nhỏ trên, mái che giữa, khăn buông dưới."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Thường · Ghi nhớ: Tấm khăn (巾) treo dưới mái che - vật dùng 'thường' ngày, quen thuộc → 常. · HSK 1: surname Chang",
          "examples": [
            {
              "hanzi": "常",
              "pinyin": "Cháng",
              "vi": "thường, hay"
            }
          ]
        }
      },
      {
        "id": "hsk1-u03-family-n05",
        "chapterId": "hsk1-u03-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "常常",
          "pinyin": "cháng cháng",
          "rawPinyin": "chang2chang2",
          "meaningVi": "thường xuyên"
        },
        "explanation": {
          "breakdown": "HSK 1: frequently",
          "examples": [
            {
              "hanzi": "常常",
              "pinyin": "cháng cháng",
              "vi": "thường xuyên"
            }
          ]
        }
      },
      {
        "id": "hsk1-u03-family-n06",
        "chapterId": "hsk1-u03-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "唱",
          "pinyin": "chàng",
          "rawPinyin": "chang4",
          "meaningVi": "hát, xướng lên",
          "hanViet": "Xướng",
          "mnemonic": "Miệng (口) cất tiếng vang rạng rỡ (昌) như hai vầng nhật → 'hát' = 唱.",
          "strokeHint": "Viết 口 bên trái (3 nét), rồi 昌 bên phải (日 trên + 日 dưới). Mẹo: miệng há, hai mặt trời reo vui."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Xướng · Ghi nhớ: Miệng (口) cất tiếng vang rạng rỡ (昌) như hai vầng nhật → 'hát' = 唱. · HSK 1: to sing",
          "examples": [
            {
              "hanzi": "唱",
              "pinyin": "chàng",
              "vi": "hát, xướng lên"
            }
          ]
        }
      },
      {
        "id": "hsk1-u03-family-n07",
        "chapterId": "hsk1-u03-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "唱歌",
          "pinyin": "chàng gē",
          "rawPinyin": "chang4ge1",
          "meaningVi": "hát một bài hát",
          "hanViet": "Xướng Ca"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Xướng Ca · HSK 1: to sing a song",
          "examples": [
            {
              "hanzi": "唱歌",
              "pinyin": "chàng gē",
              "vi": "hát một bài hát"
            }
          ]
        }
      },
      {
        "id": "hsk1-u03-family-n08",
        "chapterId": "hsk1-u03-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "车",
          "pinyin": "Chē",
          "rawPinyin": "Che1",
          "meaningVi": "xe, xe cộ",
          "hanViet": "Xa",
          "mnemonic": "Một sổ xuyên qua thân xe, thêm nét hất cuối như trục bánh → chiếc 'xe' = 车."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "车",
              "pinyin": "Chē"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "Chē",
          "answerRaw": "Che1",
          "translationVi": "xe, xe cộ"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Che",
          "examples": []
        }
      },
      {
        "id": "hsk1-u03-family-n09",
        "chapterId": "hsk1-u03-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "车票",
          "pinyin": "chē piào",
          "rawPinyin": "che1piao4",
          "meaningVi": "vé (xe buýt hoặc tàu hỏa)",
          "hanViet": "Xa Phiếu"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "车",
              "pinyin": "chē"
            },
            {
              "hanzi": "票",
              "pinyin": "piào"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "chē",
          "answerRaw": "che1",
          "translationVi": "vé (xe buýt hoặc tàu hỏa)"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: ticket (for a bus or train)",
          "examples": []
        }
      },
      {
        "id": "hsk1-u03-family-n10",
        "chapterId": "hsk1-u03-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "车上",
          "pinyin": "chē shàng",
          "rawPinyin": "che1shang4",
          "meaningVi": "xe ô tô",
          "hanViet": "Xa Thượng"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "车",
              "pinyin": "chē"
            },
            {
              "hanzi": "上",
              "pinyin": "shàng"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "chē",
          "answerRaw": "che1",
          "translationVi": "xe ô tô"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: Car",
          "examples": []
        }
      },
      {
        "id": "hsk1-u03-family-boss",
        "chapterId": "hsk1-u03-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "茶",
          "pinyin": "chá",
          "rawPinyin": "cha2",
          "meaningVi": "trà, chè",
          "hanViet": "Trà",
          "mnemonic": "Lá non (艹) được người (人) hái từ cây (木) → đem pha thành 'trà' = 茶."
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "茶",
              "pinyin": "chá",
              "vi": "trà, chè"
            },
            {
              "hanzi": "差",
              "pinyin": "chā",
              "vi": "kém, thiếu"
            },
            {
              "hanzi": "常",
              "pinyin": "Cháng",
              "vi": "thường, hay"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u04-numbers",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 4 · Numbers",
    "mapLabel": "Đơn 4",
    "theme": "city",
    "description": "18 từ · 很 + tính từ",
    "warmupNodeIds": [
      "hsk1-u04-numbers-n00"
    ],
    "bossNodeIds": [
      "hsk1-u04-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u04-numbers-n00",
        "chapterId": "hsk1-u04-numbers",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "从",
          "pinyin": "cóng",
          "rawPinyin": "cong2",
          "meaningVi": "từ",
          "hanViet": "Tòng"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "cóng",
            "hanzi": "从",
            "rawPinyin": "cong2",
            "meaningVi": "từ",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "Cuò",
            "hanzi": "错",
            "rawPinyin": "Cuo4",
            "meaningVi": "sai, nhầm lẫn",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "dá",
            "hanzi": "打",
            "rawPinyin": "da2",
            "meaningVi": "đánh, làm, gọi (điện)",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "dà",
            "hanzi": "大",
            "rawPinyin": "da4",
            "meaningVi": "to, lớn",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "从",
              "pinyin": "cóng",
              "vi": "từ"
            },
            {
              "hanzi": "错",
              "pinyin": "Cuò",
              "vi": "sai, nhầm lẫn"
            },
            {
              "hanzi": "打",
              "pinyin": "dá",
              "vi": "đánh, làm, gọi (điện)"
            }
          ]
        }
      },
      {
        "id": "hsk1-u04-numbers-n02",
        "chapterId": "hsk1-u04-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "从",
          "pinyin": "cóng",
          "rawPinyin": "cong2",
          "meaningVi": "từ",
          "hanViet": "Tòng",
          "mnemonic": "Hai người (人 人) nối nhau, người sau đi 'theo' người trước, khởi hành 'từ' một nơi → 从.",
          "strokeHint": "Viết 人 bên trái nhỏ (phẩy → mác ngắn), rồi 人 bên phải (phẩy → mác). Mẹo: hai người xếp hàng, kẻ trước người sau."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Tòng · Ghi nhớ: Hai người (人 人) nối nhau, người sau đi 'theo' người trước, khởi hành 'từ' một nơi → 从. · HSK 1: variant of 从",
          "examples": [
            {
              "hanzi": "从",
              "pinyin": "cóng",
              "vi": "từ"
            }
          ]
        }
      },
      {
        "id": "hsk1-u04-numbers-n03",
        "chapterId": "hsk1-u04-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "错",
          "pinyin": "Cuò",
          "rawPinyin": "Cuo4",
          "meaningVi": "sai, nhầm lẫn",
          "hanViet": "Thác",
          "mnemonic": "Thợ rèn dùng kim loại (钅) theo cách cũ kĩ ngày xưa (昔), làm lệch một chút là 'sai' → 错.",
          "strokeHint": "Viết 钅 bên trái trước (5 nét), rồi 昔 bên phải (廿 trên: ngang → sổ → sổ → ngang, rồi 日 dưới). Mẹo: kim loại bên trái, ngày xưa bên phải."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Thác · Ghi nhớ: Thợ rèn dùng kim loại (钅) theo cách cũ kĩ ngày xưa (昔), làm lệch một chút là 'sai' → 错. · HSK 1: surname Cuo",
          "examples": [
            {
              "hanzi": "错",
              "pinyin": "Cuò",
              "vi": "sai, nhầm lẫn"
            }
          ]
        }
      },
      {
        "id": "hsk1-u04-numbers-n04",
        "chapterId": "hsk1-u04-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "打",
          "pinyin": "dá",
          "rawPinyin": "da2",
          "meaningVi": "đánh, làm, gọi (điện)",
          "hanViet": "Đả",
          "mnemonic": "Tay (扌) cầm búa nện cái đinh (丁) → 'đánh, ra tay làm' = 打.",
          "strokeHint": "Viết 扌 bên trái (ngang → sổ-móc → hất), rồi 丁 bên phải (ngang → sổ-móc). Mẹo: tay trái, đinh phải."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Đả · Ghi nhớ: Tay (扌) cầm búa nện cái đinh (丁) → 'đánh, ra tay làm' = 打. · HSK 1: dozen (loanword)",
          "examples": [
            {
              "hanzi": "打",
              "pinyin": "dá",
              "vi": "đánh, làm, gọi (điện)"
            }
          ]
        }
      },
      {
        "id": "hsk1-u04-numbers-n05",
        "chapterId": "hsk1-u04-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "打车",
          "pinyin": "dǎ chē",
          "rawPinyin": "da3che1",
          "meaningVi": "bắt taxi (trong thành phố)",
          "hanViet": "Đả Xa"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Đả Xa · HSK 1: to take a taxi (in town)",
          "examples": [
            {
              "hanzi": "打车",
              "pinyin": "dǎ chē",
              "vi": "bắt taxi (trong thành phố)"
            }
          ]
        }
      },
      {
        "id": "hsk1-u04-numbers-n06",
        "chapterId": "hsk1-u04-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "打电话",
          "pinyin": "dǎ diàn huà",
          "rawPinyin": "da3dian4hua4",
          "meaningVi": "gọi điện thoại",
          "hanViet": "Đả Điện Thoại"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Đả Điện Thoại · HSK 1: to make a telephone call",
          "examples": [
            {
              "hanzi": "打电话",
              "pinyin": "dǎ diàn huà",
              "vi": "gọi điện thoại"
            }
          ]
        }
      },
      {
        "id": "hsk1-u04-numbers-n07",
        "chapterId": "hsk1-u04-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "打开",
          "pinyin": "dǎ kāi",
          "rawPinyin": "da3kai1",
          "meaningVi": "mở",
          "hanViet": "Đả Khai"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Đả Khai · HSK 1: to open",
          "examples": [
            {
              "hanzi": "打开",
              "pinyin": "dǎ kāi",
              "vi": "mở"
            }
          ]
        }
      },
      {
        "id": "hsk1-u04-numbers-n08",
        "chapterId": "hsk1-u04-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "打球",
          "pinyin": "dǎ qiú",
          "rawPinyin": "da3qiu2",
          "meaningVi": "chơi bóng",
          "hanViet": "Đả Cầu"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "打",
              "pinyin": "dǎ"
            },
            {
              "hanzi": "球",
              "pinyin": "qiú"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "dǎ",
          "answerRaw": "da3",
          "translationVi": "chơi bóng"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: to play ball",
          "examples": []
        }
      },
      {
        "id": "hsk1-u04-numbers-n09",
        "chapterId": "hsk1-u04-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "大",
          "pinyin": "dà",
          "rawPinyin": "da4",
          "meaningVi": "to, lớn",
          "hanViet": "Đại",
          "mnemonic": "Người dang tay (一) chân (人) hết cỡ → to lớn = 大."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "大",
              "pinyin": "dà"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "dà",
          "answerRaw": "da4",
          "translationVi": "to, lớn"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: big; large; great",
          "examples": []
        }
      },
      {
        "id": "hsk1-u04-numbers-n10",
        "chapterId": "hsk1-u04-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "大学",
          "pinyin": "Dà xué",
          "rawPinyin": "Da4xue2",
          "meaningVi": "Đại học, một trong Tứ thư",
          "hanViet": "Đại Học"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "大",
              "pinyin": "Dà"
            },
            {
              "hanzi": "学",
              "pinyin": "xué"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "Dà",
          "answerRaw": "Da4",
          "translationVi": "Đại học, một trong Tứ thư"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: the Great Learning, one of the Four Books 四书 in Confucianism",
          "examples": []
        }
      },
      {
        "id": "hsk1-u04-numbers-boss",
        "chapterId": "hsk1-u04-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "从",
          "pinyin": "cóng",
          "rawPinyin": "cong2",
          "meaningVi": "từ",
          "hanViet": "Tòng",
          "mnemonic": "Hai người (人 人) nối nhau, người sau đi 'theo' người trước, khởi hành 'từ' một nơi → 从."
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "从",
              "pinyin": "cóng",
              "vi": "từ"
            },
            {
              "hanzi": "错",
              "pinyin": "Cuò",
              "vi": "sai, nhầm lẫn"
            },
            {
              "hanzi": "打",
              "pinyin": "dá",
              "vi": "đánh, làm, gọi (điện)"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u05-numbers",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 5 · Numbers",
    "mapLabel": "Đơn 5",
    "theme": "bamboo",
    "description": "18 từ · Số + lượng từ 个",
    "warmupNodeIds": [
      "hsk1-u05-numbers-n00"
    ],
    "bossNodeIds": [
      "hsk1-u05-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u05-numbers-n00",
        "chapterId": "hsk1-u05-numbers",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "等",
          "pinyin": "děng",
          "rawPinyin": "deng3",
          "meaningVi": "đợi, chờ; hạng, bằng nhau",
          "hanViet": "Đẳng"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "děng",
            "hanzi": "等",
            "rawPinyin": "deng3",
            "meaningVi": "đợi, chờ; hạng, bằng nhau",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "dì",
            "hanzi": "弟",
            "rawPinyin": "di4",
            "meaningVi": "em trai, em",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "dì",
            "hanzi": "第",
            "rawPinyin": "di4",
            "meaningVi": "thứ (đánh số thứ tự)",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "diǎn",
            "hanzi": "点",
            "rawPinyin": "dian3",
            "meaningVi": "giờ",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "等",
              "pinyin": "děng",
              "vi": "đợi, chờ; hạng, bằng nhau"
            },
            {
              "hanzi": "弟",
              "pinyin": "dì",
              "vi": "em trai, em"
            },
            {
              "hanzi": "第",
              "pinyin": "dì",
              "vi": "thứ (đánh số thứ tự)"
            }
          ]
        }
      },
      {
        "id": "hsk1-u05-numbers-n02",
        "chapterId": "hsk1-u05-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "等",
          "pinyin": "děng",
          "rawPinyin": "deng3",
          "meaningVi": "đợi, chờ; hạng, bằng nhau",
          "hanViet": "Đẳng",
          "mnemonic": "Cầm thẻ tre (竹) ngồi ở công đường (寺) xếp hàng 'đợi, chờ' đến lượt → 等.",
          "strokeHint": "Viết bộ trúc 竹 trên (hai cụm phẩy-ngang-chấm), rồi 寺 dưới (土 trên → 寸 dưới). Mẹo: thẻ tre trên, ngồi chùa chờ dưới."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Đẳng · Ghi nhớ: Cầm thẻ tre (竹) ngồi ở công đường (寺) xếp hàng 'đợi, chờ' đến lượt → 等. · HSK 1: class",
          "examples": [
            {
              "hanzi": "等",
              "pinyin": "děng",
              "vi": "đợi, chờ; hạng, bằng nhau"
            }
          ]
        }
      },
      {
        "id": "hsk1-u05-numbers-n03",
        "chapterId": "hsk1-u05-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "弟",
          "pinyin": "dì",
          "rawPinyin": "di4",
          "meaningVi": "em trai, em",
          "hanViet": "Đệ",
          "mnemonic": "Sợi dây quấn quanh cây cung (弓) theo thứ tự trên xuống dưới (丷) → người quấn theo sau là 'em' = 弟.",
          "strokeHint": "Viết hai chấm rẽ trên (chấm trái → chấm phải), rồi thân giữa, phần 弓 và nét sổ-móc xuyên cuối. Mẹo: dây cuốn cung từ trên xuống."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Đệ · Ghi nhớ: Sợi dây quấn quanh cây cung (弓) theo thứ tự trên xuống dưới (丷) → người quấn theo sau là 'em' = 弟. · HSK 1: younger brother",
          "examples": [
            {
              "hanzi": "弟",
              "pinyin": "dì",
              "vi": "em trai, em"
            }
          ]
        }
      },
      {
        "id": "hsk1-u05-numbers-n04",
        "chapterId": "hsk1-u05-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "弟弟",
          "pinyin": "dì di",
          "rawPinyin": "di4di5",
          "meaningVi": "em trai"
        },
        "explanation": {
          "breakdown": "HSK 1: younger brother",
          "examples": [
            {
              "hanzi": "弟弟",
              "pinyin": "dì di",
              "vi": "em trai"
            }
          ]
        }
      },
      {
        "id": "hsk1-u05-numbers-n05",
        "chapterId": "hsk1-u05-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "第",
          "pinyin": "dì",
          "rawPinyin": "di4",
          "meaningVi": "thứ (đánh số thứ tự)",
          "hanViet": "Đệ",
          "mnemonic": "Thẻ tre (⺮) khắc theo thứ bậc em út (弟) để xếp 'thứ tự' → 第.",
          "strokeHint": "Viết ⺮ trên trước (hai cụm lá tre), rồi 弟 dưới. Mẹo: thẻ tre trên đầu, đánh số thứ tự bên dưới."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Đệ · Ghi nhớ: Thẻ tre (⺮) khắc theo thứ bậc em út (弟) để xếp 'thứ tự' → 第. · HSK 1: (prefix indicating ordinal number, as in 六 \"sixth\")",
          "examples": [
            {
              "hanzi": "第",
              "pinyin": "dì",
              "vi": "thứ (đánh số thứ tự)"
            }
          ]
        }
      },
      {
        "id": "hsk1-u05-numbers-n06",
        "chapterId": "hsk1-u05-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "第二",
          "pinyin": "dì èr",
          "rawPinyin": "di4er4",
          "meaningVi": "thứ hai",
          "hanViet": "Đệ Nhị"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Đệ Nhị · HSK 1: second",
          "examples": [
            {
              "hanzi": "第二",
              "pinyin": "dì èr",
              "vi": "thứ hai"
            }
          ]
        }
      },
      {
        "id": "hsk1-u05-numbers-n07",
        "chapterId": "hsk1-u05-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "点",
          "pinyin": "diǎn",
          "rawPinyin": "dian3",
          "meaningVi": "giờ",
          "hanViet": "Điểm",
          "mnemonic": "Thầy bói (占) hơ trên lửa (灬), tàn lửa rơi thành từng 'chấm' → điểm giờ = 点.",
          "strokeHint": "Viết 占 trên (卜: sổ → chấm; rồi 口), sau cùng 4 chấm lửa 灬 dưới đáy. Mẹo: quẻ bói trên, tàn lửa lấm tấm dưới."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Điểm · Ghi nhớ: Thầy bói (占) hơ trên lửa (灬), tàn lửa rơi thành từng 'chấm' → điểm giờ = 点. · HSK 1: point",
          "examples": [
            {
              "hanzi": "点",
              "pinyin": "diǎn",
              "vi": "giờ"
            }
          ]
        }
      },
      {
        "id": "hsk1-u05-numbers-n08",
        "chapterId": "hsk1-u05-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "电",
          "pinyin": "diàn",
          "rawPinyin": "dian4",
          "meaningVi": "điện; điện lực",
          "hanViet": "Điện",
          "mnemonic": "Từ đám mây sáng (日) phóng xuống một tia chớp ngoằn ngoèo (乚) → 'điện' = 电."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "电",
              "pinyin": "diàn"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "diàn",
          "answerRaw": "dian4",
          "translationVi": "điện; điện lực"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: lightning",
          "examples": []
        }
      },
      {
        "id": "hsk1-u05-numbers-n09",
        "chapterId": "hsk1-u05-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "电话",
          "pinyin": "diàn huà",
          "rawPinyin": "dian4hua4",
          "meaningVi": "điện thoại",
          "hanViet": "Điện Thoại"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "电",
              "pinyin": "diàn"
            },
            {
              "hanzi": "话",
              "pinyin": "huà"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "diàn",
          "answerRaw": "dian4",
          "translationVi": "điện thoại"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: telephone",
          "examples": []
        }
      },
      {
        "id": "hsk1-u05-numbers-n10",
        "chapterId": "hsk1-u05-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "电脑",
          "pinyin": "diàn nǎo",
          "rawPinyin": "dian4nao3",
          "meaningVi": "máy tính",
          "hanViet": "Điện Não"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "电",
              "pinyin": "diàn"
            },
            {
              "hanzi": "脑",
              "pinyin": "nǎo"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "diàn",
          "answerRaw": "dian4",
          "translationVi": "máy tính"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: computer",
          "examples": []
        }
      },
      {
        "id": "hsk1-u05-numbers-boss",
        "chapterId": "hsk1-u05-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "等",
          "pinyin": "děng",
          "rawPinyin": "deng3",
          "meaningVi": "đợi, chờ; hạng, bằng nhau",
          "hanViet": "Đẳng",
          "mnemonic": "Cầm thẻ tre (竹) ngồi ở công đường (寺) xếp hàng 'đợi, chờ' đến lượt → 等."
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "等",
              "pinyin": "děng",
              "vi": "đợi, chờ; hạng, bằng nhau"
            },
            {
              "hanzi": "弟",
              "pinyin": "dì",
              "vi": "em trai, em"
            },
            {
              "hanzi": "弟弟",
              "pinyin": "dì di",
              "vi": "em trai"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u06-greetings",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 6 · Greetings",
    "mapLabel": "Đơn 6",
    "theme": "library",
    "description": "18 từ · Câu hỏi 呢",
    "warmupNodeIds": [
      "hsk1-u06-greetings-n00"
    ],
    "bossNodeIds": [
      "hsk1-u06-greetings-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u06-greetings-n00",
        "chapterId": "hsk1-u06-greetings",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "都",
          "pinyin": "Dū",
          "rawPinyin": "Du1",
          "meaningVi": "đều, tất cả; thủ đô",
          "hanViet": "Đô"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "Dū",
            "hanzi": "都",
            "rawPinyin": "Du1",
            "meaningVi": "đều, tất cả; thủ đô",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "dòu",
            "hanzi": "读",
            "rawPinyin": "dou4",
            "meaningVi": "đọc",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "duì",
            "hanzi": "对",
            "rawPinyin": "dui4",
            "meaningVi": "đúng; đối với, đối diện",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "duō",
            "hanzi": "多",
            "rawPinyin": "duo1",
            "meaningVi": "nhiều",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "都",
              "pinyin": "Dū",
              "vi": "đều, tất cả; thủ đô"
            },
            {
              "hanzi": "读",
              "pinyin": "dòu",
              "vi": "đọc"
            },
            {
              "hanzi": "对",
              "pinyin": "duì",
              "vi": "đúng; đối với, đối diện"
            }
          ]
        }
      },
      {
        "id": "hsk1-u06-greetings-n02",
        "chapterId": "hsk1-u06-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "都",
          "pinyin": "Dū",
          "rawPinyin": "Du1",
          "meaningVi": "đều, tất cả; thủ đô",
          "hanViet": "Đô",
          "mnemonic": "Mọi kẻ (者) đều dồn về thành ấp (阝) đông đúc → gom lại 'tất cả, đều' → 都.",
          "strokeHint": "Viết 者 bên trái (土 → 丿 → 日), rồi 阝 bên phải (gập-cong → sổ). Mẹo: người ấy bên trái, thành ấp bên phải."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Đô · Ghi nhớ: Mọi kẻ (者) đều dồn về thành ấp (阝) đông đúc → gom lại 'tất cả, đều' → 都. · HSK 1: surname Du",
          "examples": [
            {
              "hanzi": "都",
              "pinyin": "Dū",
              "vi": "đều, tất cả; thủ đô"
            }
          ]
        }
      },
      {
        "id": "hsk1-u06-greetings-n03",
        "chapterId": "hsk1-u06-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "读",
          "pinyin": "dòu",
          "rawPinyin": "dou4",
          "meaningVi": "đọc",
          "hanViet": "Độc",
          "mnemonic": "Cất lời (讠) rao theo chữ như người rao bán (卖) hàng → đọc thành tiếng = 读.",
          "strokeHint": "Viết 讠 bên trái (chấm → ngang-gập-hất), rồi 卖 bên phải (十 → 头 dạng dưới). Mẹo: lời bên trái, chữ rao bên phải."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Độc · Ghi nhớ: Cất lời (讠) rao theo chữ như người rao bán (卖) hàng → đọc thành tiếng = 读. · HSK 1: comma",
          "examples": [
            {
              "hanzi": "读",
              "pinyin": "dòu",
              "vi": "đọc"
            }
          ]
        }
      },
      {
        "id": "hsk1-u06-greetings-n04",
        "chapterId": "hsk1-u06-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "读书",
          "pinyin": "dú shū",
          "rawPinyin": "du2shu1",
          "meaningVi": "đọc sách",
          "hanViet": "Độc Thư"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Độc Thư · HSK 1: to read a book",
          "examples": [
            {
              "hanzi": "读书",
              "pinyin": "dú shū",
              "vi": "đọc sách"
            }
          ]
        }
      },
      {
        "id": "hsk1-u06-greetings-n05",
        "chapterId": "hsk1-u06-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "对",
          "pinyin": "duì",
          "rawPinyin": "dui4",
          "meaningVi": "đúng; đối với, đối diện",
          "hanViet": "Đối",
          "mnemonic": "Hai tay (又 + 寸) chụm lại khớp nhau → 'đối, đúng' = 对.",
          "strokeHint": "Viết 又 bên trái, rồi 寸 bên phải. Mẹo: hai tay đối khớp."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Đối · Ghi nhớ: Hai tay (又 + 寸) chụm lại khớp nhau → 'đối, đúng' = 对. · HSK 1: right; correct",
          "examples": [
            {
              "hanzi": "对",
              "pinyin": "duì",
              "vi": "đúng; đối với, đối diện"
            }
          ]
        }
      },
      {
        "id": "hsk1-u06-greetings-n06",
        "chapterId": "hsk1-u06-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "对不起",
          "pinyin": "duì bu qǐ",
          "rawPinyin": "dui4bu5qi3",
          "meaningVi": "Tôi xin lỗi",
          "hanViet": "Đối Bất Khởi"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Đối Bất Khởi · HSK 1: I'm sorry; excuse me; I beg your pardon",
          "examples": [
            {
              "hanzi": "对不起",
              "pinyin": "duì bu qǐ",
              "vi": "Tôi xin lỗi"
            }
          ]
        }
      },
      {
        "id": "hsk1-u06-greetings-n07",
        "chapterId": "hsk1-u06-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "多",
          "pinyin": "duō",
          "rawPinyin": "duo1",
          "meaningVi": "nhiều",
          "hanViet": "Đa",
          "mnemonic": "Một chiều (夕) lại thêm một chiều (夕) chồng lên → ngày tháng 'nhiều' = 多.",
          "strokeHint": "Viết 夕 trên (phẩy → ngang-gập-móc → chấm), rồi 夕 dưới y hệt. Mẹo: hai buổi chiều xếp chồng, trên trước dưới sau."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Đa · Ghi nhớ: Một chiều (夕) lại thêm một chiều (夕) chồng lên → ngày tháng 'nhiều' = 多. · HSK 1: many; much",
          "examples": [
            {
              "hanzi": "多",
              "pinyin": "duō",
              "vi": "nhiều"
            }
          ]
        }
      },
      {
        "id": "hsk1-u06-greetings-n08",
        "chapterId": "hsk1-u06-greetings",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "多少",
          "pinyin": "duō shǎo",
          "rawPinyin": "duo1shao3",
          "meaningVi": "số lượng",
          "hanViet": "Đa Thiểu"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "多",
              "pinyin": "duō"
            },
            {
              "hanzi": "少",
              "pinyin": "shǎo"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "duō",
          "answerRaw": "duo1",
          "translationVi": "số lượng"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: number",
          "examples": []
        }
      },
      {
        "id": "hsk1-u06-greetings-n09",
        "chapterId": "hsk1-u06-greetings",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "饿",
          "pinyin": "è",
          "rawPinyin": "e4",
          "meaningVi": "đói, đói bụng",
          "hanViet": "Ngạ",
          "mnemonic": "Tôi (我) nhìn thức ăn (饣) mà không được ăn - bụng réo lên vì 'đói' → 饿."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "饿",
              "pinyin": "è"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "è",
          "answerRaw": "e4",
          "translationVi": "đói, đói bụng"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: to be hungry",
          "examples": []
        }
      },
      {
        "id": "hsk1-u06-greetings-n10",
        "chapterId": "hsk1-u06-greetings",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "儿子",
          "pinyin": "ér zi",
          "rawPinyin": "er2zi5",
          "meaningVi": "con trai",
          "hanViet": "Nhi Tử"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "儿",
              "pinyin": "ér"
            },
            {
              "hanzi": "子",
              "pinyin": "zi"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "ér",
          "answerRaw": "er2",
          "translationVi": "con trai"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: son",
          "examples": []
        }
      },
      {
        "id": "hsk1-u06-greetings-boss",
        "chapterId": "hsk1-u06-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "都",
          "pinyin": "Dū",
          "rawPinyin": "Du1",
          "meaningVi": "đều, tất cả; thủ đô",
          "hanViet": "Đô",
          "mnemonic": "Mọi kẻ (者) đều dồn về thành ấp (阝) đông đúc → gom lại 'tất cả, đều' → 都."
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "都",
              "pinyin": "Dū",
              "vi": "đều, tất cả; thủ đô"
            },
            {
              "hanzi": "读",
              "pinyin": "dòu",
              "vi": "đọc"
            },
            {
              "hanzi": "读书",
              "pinyin": "dú shū",
              "vi": "đọc sách"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u07-family",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 7 · Family",
    "mapLabel": "Đơn 7",
    "theme": "mountain",
    "description": "18 từ · 这 / 那",
    "warmupNodeIds": [
      "hsk1-u07-family-n00"
    ],
    "bossNodeIds": [
      "hsk1-u07-family-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u07-family-n00",
        "chapterId": "hsk1-u07-family",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "分",
          "pinyin": "fēn",
          "rawPinyin": "fen1",
          "meaningVi": "phút",
          "hanViet": "Phân"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "fēn",
            "hanzi": "分",
            "rawPinyin": "fen1",
            "meaningVi": "phút",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "fēng",
            "hanzi": "风",
            "rawPinyin": "feng1",
            "meaningVi": "gió",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "gān",
            "hanzi": "干",
            "rawPinyin": "gan1",
            "meaningVi": "già, cũ",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "Gāo",
            "hanzi": "高",
            "rawPinyin": "Gao1",
            "meaningVi": "cao",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "分",
              "pinyin": "fēn",
              "vi": "phút"
            },
            {
              "hanzi": "风",
              "pinyin": "fēng",
              "vi": "gió"
            },
            {
              "hanzi": "干",
              "pinyin": "gān",
              "vi": "già, cũ"
            }
          ]
        }
      },
      {
        "id": "hsk1-u07-family-n02",
        "chapterId": "hsk1-u07-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "飞机",
          "pinyin": "fēi jī",
          "rawPinyin": "fei1ji1",
          "meaningVi": "máy bay",
          "hanViet": "Phi Cơ"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Phi Cơ · HSK 1: airplane",
          "examples": [
            {
              "hanzi": "飞机",
              "pinyin": "fēi jī",
              "vi": "máy bay"
            }
          ]
        }
      },
      {
        "id": "hsk1-u07-family-n03",
        "chapterId": "hsk1-u07-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "非常",
          "pinyin": "fēi cháng",
          "rawPinyin": "fei1chang2",
          "meaningVi": "rất",
          "hanViet": "Phi Thường"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Phi Thường · HSK 1: very; really",
          "examples": [
            {
              "hanzi": "非常",
              "pinyin": "fēi cháng",
              "vi": "rất"
            }
          ]
        }
      },
      {
        "id": "hsk1-u07-family-n04",
        "chapterId": "hsk1-u07-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "分",
          "pinyin": "fēn",
          "rawPinyin": "fen1",
          "meaningVi": "phút",
          "hanViet": "Phân",
          "mnemonic": "Con dao (刀) bổ xuống, tách (八) vật làm đôi → 'chia/phút' = 分.",
          "strokeHint": "Viết 八 trên (phẩy → mác tẽ ra), rồi 刀 dưới (gập-móc → phẩy). Mẹo: tẽ đôi ở trên, dao chém ở dưới."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Phân · Ghi nhớ: Con dao (刀) bổ xuống, tách (八) vật làm đôi → 'chia/phút' = 分. · HSK 1: to divide; to separate",
          "examples": [
            {
              "hanzi": "分",
              "pinyin": "fēn",
              "vi": "phút"
            }
          ]
        }
      },
      {
        "id": "hsk1-u07-family-n05",
        "chapterId": "hsk1-u07-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "风",
          "pinyin": "fēng",
          "rawPinyin": "feng1",
          "meaningVi": "gió",
          "hanViet": "Phong",
          "mnemonic": "Trong khung (几) có luồng xoáy chéo (乂) cuộn lên → cơn 'gió' = 风.",
          "strokeHint": "Viết phẩy → sổ-cong-móc (khung ngoài), rồi nét chéo 乂 bên trong. 4 nét. Mẹo: khung gió bọc cơn lốc xoáy."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Phong · Ghi nhớ: Trong khung (几) có luồng xoáy chéo (乂) cuộn lên → cơn 'gió' = 风. · HSK 1: wind",
          "examples": [
            {
              "hanzi": "风",
              "pinyin": "fēng",
              "vi": "gió"
            }
          ]
        }
      },
      {
        "id": "hsk1-u07-family-n06",
        "chapterId": "hsk1-u07-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "干",
          "pinyin": "gān",
          "rawPinyin": "gan1",
          "meaningVi": "già, cũ",
          "hanViet": "Cán",
          "mnemonic": "Hai vạch ngang xuyên một sổ thẳng như cái cán công cụ → cầm lên mà 'làm' = 干.",
          "strokeHint": "Viết ngang trên (ngắn), ngang dưới (dài), rồi nét sổ thẳng giữa. Mẹo: cây sào hai mấu, cầm vào làm việc."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Cán · Ghi nhớ: Hai vạch ngang xuyên một sổ thẳng như cái cán công cụ → cầm lên mà 'làm' = 干. · HSK 1: old variant of 干",
          "examples": [
            {
              "hanzi": "干",
              "pinyin": "gān",
              "vi": "già, cũ"
            }
          ]
        }
      },
      {
        "id": "hsk1-u07-family-n07",
        "chapterId": "hsk1-u07-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "干净",
          "pinyin": "gān jìng",
          "rawPinyin": "gan1jing4",
          "meaningVi": "sạch",
          "hanViet": "Cán Tịnh"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Cán Tịnh · HSK 1: clean",
          "examples": [
            {
              "hanzi": "干净",
              "pinyin": "gān jìng",
              "vi": "sạch"
            }
          ]
        }
      },
      {
        "id": "hsk1-u07-family-n08",
        "chapterId": "hsk1-u07-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "干什么",
          "pinyin": "gàn shén me",
          "rawPinyin": "gan4shen2me5",
          "meaningVi": "bạn đang làm gì?",
          "hanViet": "Cán Thập Ma"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "干",
              "pinyin": "gàn"
            },
            {
              "hanzi": "什",
              "pinyin": "shén"
            },
            {
              "hanzi": "么",
              "pinyin": "me"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "gàn",
          "answerRaw": "gan4",
          "translationVi": "bạn đang làm gì?"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: what are you doing?",
          "examples": []
        }
      },
      {
        "id": "hsk1-u07-family-n09",
        "chapterId": "hsk1-u07-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "高",
          "pinyin": "Gāo",
          "rawPinyin": "Gao1",
          "meaningVi": "cao",
          "hanViet": "Cao",
          "mnemonic": "Nóc (亠) trên đỉnh, tầng cửa (口) chồng lên gian dưới (冋) → toà nhà 'cao' = 高."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "高",
              "pinyin": "Gāo"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "Gāo",
          "answerRaw": "Gao1",
          "translationVi": "cao"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Gao",
          "examples": []
        }
      },
      {
        "id": "hsk1-u07-family-n10",
        "chapterId": "hsk1-u07-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "高兴",
          "pinyin": "gāo xìng",
          "rawPinyin": "gao1xing4",
          "meaningVi": "vui",
          "hanViet": "Cao Hứng"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "高",
              "pinyin": "gāo"
            },
            {
              "hanzi": "兴",
              "pinyin": "xìng"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "gāo",
          "answerRaw": "gao1",
          "translationVi": "vui"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: happy",
          "examples": []
        }
      },
      {
        "id": "hsk1-u07-family-boss",
        "chapterId": "hsk1-u07-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "飞机",
          "pinyin": "fēi jī",
          "rawPinyin": "fei1ji1",
          "meaningVi": "máy bay",
          "hanViet": "Phi Cơ"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "飞机",
              "pinyin": "fēi jī",
              "vi": "máy bay"
            },
            {
              "hanzi": "非常",
              "pinyin": "fēi cháng",
              "vi": "rất"
            },
            {
              "hanzi": "分",
              "pinyin": "fēn",
              "vi": "phút"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u08-place",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 8 · Place",
    "mapLabel": "Đơn 8",
    "theme": "city",
    "description": "18 từ · 有没有",
    "warmupNodeIds": [
      "hsk1-u08-place-n00"
    ],
    "bossNodeIds": [
      "hsk1-u08-place-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u08-place-n00",
        "chapterId": "hsk1-u08-place",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "关",
          "pinyin": "Guān",
          "rawPinyin": "Guan1",
          "meaningVi": "đóng (cửa); liên quan",
          "hanViet": "Quan"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "Guān",
            "hanzi": "关",
            "rawPinyin": "Guan1",
            "meaningVi": "đóng (cửa); liên quan",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "guì",
            "hanzi": "贵",
            "rawPinyin": "gui4",
            "meaningVi": "đắt, mắc; quý giá",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "Guó",
            "hanzi": "国",
            "rawPinyin": "Guo2",
            "meaningVi": "nước, quốc gia",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "Guō",
            "hanzi": "过",
            "rawPinyin": "Guo1",
            "meaningVi": "qua, vượt qua, trải qua",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "关",
              "pinyin": "Guān",
              "vi": "đóng (cửa); liên quan"
            },
            {
              "hanzi": "贵",
              "pinyin": "guì",
              "vi": "đắt, mắc; quý giá"
            },
            {
              "hanzi": "国",
              "pinyin": "Guó",
              "vi": "nước, quốc gia"
            }
          ]
        }
      },
      {
        "id": "hsk1-u08-place-n02",
        "chapterId": "hsk1-u08-place",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "关",
          "pinyin": "Guān",
          "rawPinyin": "Guan1",
          "meaningVi": "đóng (cửa); liên quan",
          "hanViet": "Quan",
          "mnemonic": "Hai cánh (丷) khép lại che cả khoảng trời (天) → 'đóng lại, liên quan' = 关.",
          "strokeHint": "Viết 丷 trên (chấm trái → chấm phải), rồi 天 (ngang → ngang → phẩy → mác). Mẹo: khép hai cánh, che khoảng trời."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Quan · Ghi nhớ: Hai cánh (丷) khép lại che cả khoảng trời (天) → 'đóng lại, liên quan' = 关. · HSK 1: surname Guan",
          "examples": [
            {
              "hanzi": "关",
              "pinyin": "Guān",
              "vi": "đóng (cửa); liên quan"
            }
          ]
        }
      },
      {
        "id": "hsk1-u08-place-n03",
        "chapterId": "hsk1-u08-place",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "关上",
          "pinyin": "guān shàng",
          "rawPinyin": "guan1shang4",
          "meaningVi": "đóng (cửa)",
          "hanViet": "Quan Thượng"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Quan Thượng · HSK 1: to close (a door)",
          "examples": [
            {
              "hanzi": "关上",
              "pinyin": "guān shàng",
              "vi": "đóng (cửa)"
            }
          ]
        }
      },
      {
        "id": "hsk1-u08-place-n04",
        "chapterId": "hsk1-u08-place",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "贵",
          "pinyin": "guì",
          "rawPinyin": "gui4",
          "meaningVi": "đắt, mắc; quý giá",
          "hanViet": "Quý",
          "mnemonic": "Thứ cất kỹ trên cao (phần trên) lại gắn nhiều tiền của (贝) → giá 'đắt, quý' = 贵.",
          "strokeHint": "Viết phần trên (sổ → ngang-gập → ngang → sổ → ngang), rồi 贝 dưới (sổ → gập → hai ngang → phẩy → chấm). Mẹo: đồ quý trên, đống tiền dưới."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Quý · Ghi nhớ: Thứ cất kỹ trên cao (phần trên) lại gắn nhiều tiền của (贝) → giá 'đắt, quý' = 贵. · HSK 1: expensive",
          "examples": [
            {
              "hanzi": "贵",
              "pinyin": "guì",
              "vi": "đắt, mắc; quý giá"
            }
          ]
        }
      },
      {
        "id": "hsk1-u08-place-n05",
        "chapterId": "hsk1-u08-place",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "国",
          "pinyin": "Guó",
          "rawPinyin": "Guo2",
          "meaningVi": "nước, quốc gia",
          "hanViet": "Quốc",
          "mnemonic": "Trong vòng biên giới (囗) cất giữ viên ngọc quý (玉) → 'đất nước' = 国.",
          "strokeHint": "Viết khung 囗 chừa đáy (sổ → ngang-gập), rồi 玉 bên trong, đóng đáy bằng nét ngang cuối. Mẹo: xây tường, cất ngọc, khoá cổng."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Quốc · Ghi nhớ: Trong vòng biên giới (囗) cất giữ viên ngọc quý (玉) → 'đất nước' = 国. · HSK 1: surname Guo",
          "examples": [
            {
              "hanzi": "国",
              "pinyin": "Guó",
              "vi": "nước, quốc gia"
            }
          ]
        }
      },
      {
        "id": "hsk1-u08-place-n06",
        "chapterId": "hsk1-u08-place",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "国家",
          "pinyin": "guó jiā",
          "rawPinyin": "guo2jia1",
          "meaningVi": "quốc gia",
          "hanViet": "Quốc Gia"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Quốc Gia · HSK 1: country; nation; state",
          "examples": [
            {
              "hanzi": "国家",
              "pinyin": "guó jiā",
              "vi": "quốc gia"
            }
          ]
        }
      },
      {
        "id": "hsk1-u08-place-n07",
        "chapterId": "hsk1-u08-place",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "国外",
          "pinyin": "guó wài",
          "rawPinyin": "guo2wai4",
          "meaningVi": "ở nước ngoài",
          "hanViet": "Quốc Ngoại"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Quốc Ngoại · HSK 1: abroad",
          "examples": [
            {
              "hanzi": "国外",
              "pinyin": "guó wài",
              "vi": "ở nước ngoài"
            }
          ]
        }
      },
      {
        "id": "hsk1-u08-place-n08",
        "chapterId": "hsk1-u08-place",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "过",
          "pinyin": "Guō",
          "rawPinyin": "Guo1",
          "meaningVi": "qua, vượt qua, trải qua",
          "hanViet": "Quá",
          "mnemonic": "Cứ bước đi (辶) vượt khỏi cái mốc một tấc (寸) phía trước → đã 'đi qua' = 过."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "过",
              "pinyin": "Guō"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "Guō",
          "answerRaw": "Guo1",
          "translationVi": "qua, vượt qua, trải qua"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Guo",
          "examples": []
        }
      },
      {
        "id": "hsk1-u08-place-n09",
        "chapterId": "hsk1-u08-place",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "还",
          "pinyin": "Huán",
          "rawPinyin": "Huan2",
          "meaningVi": "vẫn, còn",
          "hanViet": "Hoàn",
          "mnemonic": "Trên đường đi (辶), việc 'chưa' (不) xong nên 'vẫn còn' phải tiếp → 还."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "还",
              "pinyin": "Huán"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "Huán",
          "answerRaw": "Huan2",
          "translationVi": "vẫn, còn"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Huan",
          "examples": []
        }
      },
      {
        "id": "hsk1-u08-place-n10",
        "chapterId": "hsk1-u08-place",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "还是",
          "pinyin": "hái shi",
          "rawPinyin": "hai2shi5",
          "meaningVi": "vẫn (như trước)",
          "hanViet": "Hoàn Thị"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "还",
              "pinyin": "hái"
            },
            {
              "hanzi": "是",
              "pinyin": "shi"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "hái",
          "answerRaw": "hai2",
          "translationVi": "vẫn (như trước)"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: still (as before)",
          "examples": []
        }
      },
      {
        "id": "hsk1-u08-place-boss",
        "chapterId": "hsk1-u08-place",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "关",
          "pinyin": "Guān",
          "rawPinyin": "Guan1",
          "meaningVi": "đóng (cửa); liên quan",
          "hanViet": "Quan",
          "mnemonic": "Hai cánh (丷) khép lại che cả khoảng trời (天) → 'đóng lại, liên quan' = 关."
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "关",
              "pinyin": "Guān",
              "vi": "đóng (cửa); liên quan"
            },
            {
              "hanzi": "关上",
              "pinyin": "guān shàng",
              "vi": "đóng (cửa)"
            },
            {
              "hanzi": "贵",
              "pinyin": "guì",
              "vi": "đắt, mắc; quý giá"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u09-food",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 9 · Food",
    "mapLabel": "Đơn 9",
    "theme": "bamboo",
    "description": "18 từ · 在 — ở / đang",
    "warmupNodeIds": [
      "hsk1-u09-food-n00"
    ],
    "bossNodeIds": [
      "hsk1-u09-food-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u09-food-n00",
        "chapterId": "hsk1-u09-food",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "号",
          "pinyin": "háo",
          "rawPinyin": "hao2",
          "meaningVi": "số hiệu",
          "hanViet": "Hiệu"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "háo",
            "hanzi": "号",
            "rawPinyin": "hao2",
            "meaningVi": "số hiệu",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "hē",
            "hanzi": "喝",
            "rawPinyin": "he1",
            "meaningVi": "uống",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "hé",
            "hanzi": "和",
            "rawPinyin": "he2",
            "meaningVi": "già, cũ",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "hěn",
            "hanzi": "很",
            "rawPinyin": "hen3",
            "meaningVi": "rất",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "号",
              "pinyin": "háo",
              "vi": "số hiệu"
            },
            {
              "hanzi": "喝",
              "pinyin": "hē",
              "vi": "uống"
            },
            {
              "hanzi": "和",
              "pinyin": "hé",
              "vi": "già, cũ"
            }
          ]
        }
      },
      {
        "id": "hsk1-u09-food-n02",
        "chapterId": "hsk1-u09-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "号",
          "pinyin": "háo",
          "rawPinyin": "hao2",
          "meaningVi": "số hiệu",
          "hanViet": "Hiệu",
          "mnemonic": "Mở miệng (口) hô lớn, hơi (丂) ngân dài → 'hô hiệu, đánh số' = 号.",
          "strokeHint": "Viết 口 trên (3 nét), rồi 丂 dưới (ngang → gập-móc kéo ngang dài). Mẹo: miệng hô trên, tiếng ngân dưới."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Hiệu · Ghi nhớ: Mở miệng (口) hô lớn, hơi (丂) ngân dài → 'hô hiệu, đánh số' = 号. · HSK 1: roar",
          "examples": [
            {
              "hanzi": "号",
              "pinyin": "háo",
              "vi": "số hiệu"
            }
          ]
        }
      },
      {
        "id": "hsk1-u09-food-n03",
        "chapterId": "hsk1-u09-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "喝",
          "pinyin": "hē",
          "rawPinyin": "he1",
          "meaningVi": "uống",
          "hanViet": "Hát",
          "mnemonic": "Miệng (口) há ra, ngửa cổ nuốt ực (曷) chất lỏng → 'uống' = 喝.",
          "strokeHint": "Viết 口 bên trái trước (3 nét), rồi 曷 bên phải (日 trên + phần dưới). Mẹo: miệng nhỏ bên trái, ngụm to bên phải."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Hát · Ghi nhớ: Miệng (口) há ra, ngửa cổ nuốt ực (曷) chất lỏng → 'uống' = 喝. · HSK 1: to drink",
          "examples": [
            {
              "hanzi": "喝",
              "pinyin": "hē",
              "vi": "uống"
            }
          ]
        }
      },
      {
        "id": "hsk1-u09-food-n04",
        "chapterId": "hsk1-u09-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "和",
          "pinyin": "hé",
          "rawPinyin": "he2",
          "meaningVi": "già, cũ",
          "hanViet": "Hoà",
          "mnemonic": "Lúa (禾) chia đều cho mỗi miệng (口) ăn → mọi người 'hoà thuận', nối 'và' = 和.",
          "strokeHint": "Viết 禾 bên trái (phẩy → ngang → sổ → phẩy → mác), rồi 口 bên phải. Mẹo: lúa bên trái, miệng bên phải."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Hoà · Ghi nhớ: Lúa (禾) chia đều cho mỗi miệng (口) ăn → mọi người 'hoà thuận', nối 'và' = 和. · HSK 1: old variant of 和",
          "examples": [
            {
              "hanzi": "和",
              "pinyin": "hé",
              "vi": "già, cũ"
            }
          ]
        }
      },
      {
        "id": "hsk1-u09-food-n05",
        "chapterId": "hsk1-u09-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "很",
          "pinyin": "hěn",
          "rawPinyin": "hen3",
          "meaningVi": "rất",
          "hanViet": "Ngận",
          "mnemonic": "Bước đi (彳) mà cứ ương bướng dừng lại (艮) mãi → mức độ đậm 'rất' = 很.",
          "strokeHint": "Viết 彳 bên trái (phẩy → phẩy → sổ), rồi 艮 bên phải (日 → các nét trượt phẩy-mác). Mẹo: chân bước bên trái, đứng ì bên phải."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Ngận · Ghi nhớ: Bước đi (彳) mà cứ ương bướng dừng lại (艮) mãi → mức độ đậm 'rất' = 很. · HSK 1: (adverb of degree)",
          "examples": [
            {
              "hanzi": "很",
              "pinyin": "hěn",
              "vi": "rất"
            }
          ]
        }
      },
      {
        "id": "hsk1-u09-food-n06",
        "chapterId": "hsk1-u09-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "后",
          "pinyin": "Hòu",
          "rawPinyin": "Hou4",
          "meaningVi": "sau, phía sau",
          "hanViet": "Hậu",
          "mnemonic": "Đứng sau vách núi (厂) cất miệng (口) gọi với theo → người ở 'phía sau' = 后.",
          "strokeHint": "Viết phẩy → ngang (phần trên), rồi 口 (sổ → ngang-gập → ngang). Mẹo: mái đá che, miệng nói vọng sau."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Hậu · Ghi nhớ: Đứng sau vách núi (厂) cất miệng (口) gọi với theo → người ở 'phía sau' = 后. · HSK 1: surname Hou",
          "examples": [
            {
              "hanzi": "后",
              "pinyin": "Hòu",
              "vi": "sau, phía sau"
            }
          ]
        }
      },
      {
        "id": "hsk1-u09-food-n07",
        "chapterId": "hsk1-u09-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "后边",
          "pinyin": "hòu bian",
          "rawPinyin": "hou4bian5",
          "meaningVi": "phía sau",
          "hanViet": "Hậu Biên"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Hậu Biên · HSK 1: the back; the rear; the last bit",
          "examples": [
            {
              "hanzi": "后边",
              "pinyin": "hòu bian",
              "vi": "phía sau"
            }
          ]
        }
      },
      {
        "id": "hsk1-u09-food-n08",
        "chapterId": "hsk1-u09-food",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "后天",
          "pinyin": "hòu tiān",
          "rawPinyin": "hou4tian1",
          "meaningVi": "ngày mốt",
          "hanViet": "Hậu Thiên"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "后",
              "pinyin": "hòu"
            },
            {
              "hanzi": "天",
              "pinyin": "tiān"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "hòu",
          "answerRaw": "hou4",
          "translationVi": "ngày mốt"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: the day after tomorrow",
          "examples": []
        }
      },
      {
        "id": "hsk1-u09-food-n09",
        "chapterId": "hsk1-u09-food",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "花",
          "pinyin": "Huā",
          "rawPinyin": "Hua1",
          "meaningVi": "hoa",
          "hanViet": "Hoa",
          "mnemonic": "Cây cỏ (艹) trải qua biến hoá (化) bung nở → đoá 'hoa' = 花."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "花",
              "pinyin": "Huā"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "Huā",
          "answerRaw": "Hua1",
          "translationVi": "hoa"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Hua",
          "examples": []
        }
      },
      {
        "id": "hsk1-u09-food-n10",
        "chapterId": "hsk1-u09-food",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "话",
          "pinyin": "huà",
          "rawPinyin": "hua4",
          "meaningVi": "lời nói, câu nói",
          "hanViet": "Thoại",
          "mnemonic": "Lời (讠) bật ra nhờ cái lưỡi (舌) uốn éo → 'lời nói' = 话."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "话",
              "pinyin": "huà"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "huà",
          "answerRaw": "hua4",
          "translationVi": "lời nói, câu nói"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: dialect",
          "examples": []
        }
      },
      {
        "id": "hsk1-u09-food-boss",
        "chapterId": "hsk1-u09-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "号",
          "pinyin": "háo",
          "rawPinyin": "hao2",
          "meaningVi": "số hiệu",
          "hanViet": "Hiệu",
          "mnemonic": "Mở miệng (口) hô lớn, hơi (丂) ngân dài → 'hô hiệu, đánh số' = 号."
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "号",
              "pinyin": "háo",
              "vi": "số hiệu"
            },
            {
              "hanzi": "喝",
              "pinyin": "hē",
              "vi": "uống"
            },
            {
              "hanzi": "和",
              "pinyin": "hé",
              "vi": "già, cũ"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u10-family",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 10 · Family",
    "mapLabel": "Đơn 10",
    "theme": "library",
    "description": "18 từ · 了 (hoàn thành)",
    "warmupNodeIds": [
      "hsk1-u10-family-n00"
    ],
    "bossNodeIds": [
      "hsk1-u10-family-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u10-family-n00",
        "chapterId": "hsk1-u10-family",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "几",
          "pinyin": "jī",
          "rawPinyin": "ji1",
          "meaningVi": "nhỏ",
          "hanViet": "Kỷ"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "jī",
            "hanzi": "几",
            "rawPinyin": "ji1",
            "meaningVi": "nhỏ",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "jì",
            "hanzi": "记",
            "rawPinyin": "ji4",
            "meaningVi": "ghi, nhớ, ghi chép",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "jiā",
            "hanzi": "家",
            "rawPinyin": "jia1",
            "meaningVi": "nhà, gia đình",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "jiān",
            "hanzi": "间",
            "rawPinyin": "jian1",
            "meaningVi": "gian, phòng",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "几",
              "pinyin": "jī",
              "vi": "nhỏ"
            },
            {
              "hanzi": "记",
              "pinyin": "jì",
              "vi": "ghi, nhớ, ghi chép"
            },
            {
              "hanzi": "家",
              "pinyin": "jiā",
              "vi": "nhà, gia đình"
            }
          ]
        }
      },
      {
        "id": "hsk1-u10-family-n02",
        "chapterId": "hsk1-u10-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "机场",
          "pinyin": "jī chǎng",
          "rawPinyin": "ji1chang3",
          "meaningVi": "sân bay",
          "hanViet": "Cơ Trường"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Cơ Trường · HSK 1: airport; airfield",
          "examples": [
            {
              "hanzi": "机场",
              "pinyin": "jī chǎng",
              "vi": "sân bay"
            }
          ]
        }
      },
      {
        "id": "hsk1-u10-family-n03",
        "chapterId": "hsk1-u10-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "机票",
          "pinyin": "jī piào",
          "rawPinyin": "ji1piao4",
          "meaningVi": "vé máy bay",
          "hanViet": "Cơ Phiếu"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Cơ Phiếu · HSK 1: air ticket",
          "examples": [
            {
              "hanzi": "机票",
              "pinyin": "jī piào",
              "vi": "vé máy bay"
            }
          ]
        }
      },
      {
        "id": "hsk1-u10-family-n04",
        "chapterId": "hsk1-u10-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "鸡蛋",
          "pinyin": "jī dàn",
          "rawPinyin": "ji1dan4",
          "meaningVi": "trứng (gà)",
          "hanViet": "Kê Đản"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Kê Đản · HSK 1: (chicken) egg",
          "examples": [
            {
              "hanzi": "鸡蛋",
              "pinyin": "jī dàn",
              "vi": "trứng (gà)"
            }
          ]
        }
      },
      {
        "id": "hsk1-u10-family-n05",
        "chapterId": "hsk1-u10-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "几",
          "pinyin": "jī",
          "rawPinyin": "ji1",
          "meaningVi": "nhỏ",
          "hanViet": "Kỷ",
          "mnemonic": "Hai nét như cái ghế con - hỏi 'mấy' cái → 几.",
          "strokeHint": "Viết phẩy trước, rồi gập-móc cong (横折弯钩). Đúng 2 nét. Mẹo: lưng ghế rồi chân ghế."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Kỷ · Ghi nhớ: Hai nét như cái ghế con - hỏi 'mấy' cái → 几. · HSK 1: small table",
          "examples": [
            {
              "hanzi": "几",
              "pinyin": "jī",
              "vi": "nhỏ"
            }
          ]
        }
      },
      {
        "id": "hsk1-u10-family-n06",
        "chapterId": "hsk1-u10-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "记",
          "pinyin": "jì",
          "rawPinyin": "ji4",
          "meaningVi": "ghi, nhớ, ghi chép",
          "hanViet": "Ký",
          "mnemonic": "Đem lời (讠) khắc vào của riêng mình (己) → 'ghi nhớ' = 记.",
          "strokeHint": "Viết 讠 bên trái (chấm → gập-ngang → ngang), rồi 己 bên phải (gập → ngang → nét gập-móc). Mẹo: lời trái, mình phải."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Ký · Ghi nhớ: Đem lời (讠) khắc vào của riêng mình (己) → 'ghi nhớ' = 记. · HSK 1: to record",
          "examples": [
            {
              "hanzi": "记",
              "pinyin": "jì",
              "vi": "ghi, nhớ, ghi chép"
            }
          ]
        }
      },
      {
        "id": "hsk1-u10-family-n07",
        "chapterId": "hsk1-u10-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "记得",
          "pinyin": "jì de",
          "rawPinyin": "ji4de5",
          "meaningVi": "nhớ",
          "hanViet": "Ký Đắc"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Ký Đắc · HSK 1: to remember",
          "examples": [
            {
              "hanzi": "记得",
              "pinyin": "jì de",
              "vi": "nhớ"
            }
          ]
        }
      },
      {
        "id": "hsk1-u10-family-n08",
        "chapterId": "hsk1-u10-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "记住",
          "pinyin": "jì zhu",
          "rawPinyin": "ji4zhu5",
          "meaningVi": "nhớ",
          "hanViet": "Ký Trú"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "记",
              "pinyin": "jì"
            },
            {
              "hanzi": "住",
              "pinyin": "zhu"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "jì",
          "answerRaw": "ji4",
          "translationVi": "nhớ"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: to remember",
          "examples": []
        }
      },
      {
        "id": "hsk1-u10-family-n09",
        "chapterId": "hsk1-u10-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "家",
          "pinyin": "jiā",
          "rawPinyin": "jia1",
          "meaningVi": "nhà, gia đình",
          "hanViet": "Gia",
          "mnemonic": "Dưới mái nhà (宀) nuôi con lợn (豕) → nhà nông xưa có heo mới gọi là 'nhà' = 家."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "家",
              "pinyin": "jiā"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "jiā",
          "answerRaw": "jia1",
          "translationVi": "nhà, gia đình"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: used in 家伙 and 家俱",
          "examples": []
        }
      },
      {
        "id": "hsk1-u10-family-n10",
        "chapterId": "hsk1-u10-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "家里",
          "pinyin": "jiā lǐ",
          "rawPinyin": "jia1li3",
          "meaningVi": "nhà",
          "hanViet": "Gia Lý"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "家",
              "pinyin": "jiā"
            },
            {
              "hanzi": "里",
              "pinyin": "lǐ"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "jiā",
          "answerRaw": "jia1",
          "translationVi": "nhà"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: home",
          "examples": []
        }
      },
      {
        "id": "hsk1-u10-family-boss",
        "chapterId": "hsk1-u10-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "机场",
          "pinyin": "jī chǎng",
          "rawPinyin": "ji1chang3",
          "meaningVi": "sân bay",
          "hanViet": "Cơ Trường"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "机场",
              "pinyin": "jī chǎng",
              "vi": "sân bay"
            },
            {
              "hanzi": "机票",
              "pinyin": "jī piào",
              "vi": "vé máy bay"
            },
            {
              "hanzi": "鸡蛋",
              "pinyin": "jī dàn",
              "vi": "trứng (gà)"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u11-numbers",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 11 · Numbers",
    "mapLabel": "Đơn 11",
    "theme": "mountain",
    "description": "18 từ · Câu với 是 (thì là)",
    "warmupNodeIds": [
      "hsk1-u11-numbers-n00"
    ],
    "bossNodeIds": [
      "hsk1-u11-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u11-numbers-n00",
        "chapterId": "hsk1-u11-numbers",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "进",
          "pinyin": "jìn",
          "rawPinyin": "jin4",
          "meaningVi": "vào, tiến vào",
          "hanViet": "Tiến"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "jìn",
            "hanzi": "进",
            "rawPinyin": "jin4",
            "meaningVi": "vào, tiến vào",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "jiǔ",
            "hanzi": "九",
            "rawPinyin": "jiu3",
            "meaningVi": "chín, số 9",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "jiù",
            "hanzi": "就",
            "rawPinyin": "jiu4",
            "meaningVi": "liền, ngay, thì",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "kāi",
            "hanzi": "开",
            "rawPinyin": "kai1",
            "meaningVi": "mở, khai mở",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "进",
              "pinyin": "jìn",
              "vi": "vào, tiến vào"
            },
            {
              "hanzi": "九",
              "pinyin": "jiǔ",
              "vi": "chín, số 9"
            },
            {
              "hanzi": "就",
              "pinyin": "jiù",
              "vi": "liền, ngay, thì"
            }
          ]
        }
      },
      {
        "id": "hsk1-u11-numbers-n02",
        "chapterId": "hsk1-u11-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "姐姐",
          "pinyin": "jiě jie",
          "rawPinyin": "jie3jie5",
          "meaningVi": "chị gái"
        },
        "explanation": {
          "breakdown": "HSK 1: older sister",
          "examples": [
            {
              "hanzi": "姐姐",
              "pinyin": "jiě jie",
              "vi": "chị gái"
            }
          ]
        }
      },
      {
        "id": "hsk1-u11-numbers-n03",
        "chapterId": "hsk1-u11-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "今年",
          "pinyin": "jīn nián",
          "rawPinyin": "jin1nian2",
          "meaningVi": "năm nay",
          "hanViet": "Kim Niên"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Kim Niên · HSK 1: this year",
          "examples": [
            {
              "hanzi": "今年",
              "pinyin": "jīn nián",
              "vi": "năm nay"
            }
          ]
        }
      },
      {
        "id": "hsk1-u11-numbers-n04",
        "chapterId": "hsk1-u11-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "今天",
          "pinyin": "jīn tiān",
          "rawPinyin": "jin1tian1",
          "meaningVi": "hôm nay",
          "hanViet": "Kim Thiên"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Kim Thiên · HSK 1: today",
          "examples": [
            {
              "hanzi": "今天",
              "pinyin": "jīn tiān",
              "vi": "hôm nay"
            }
          ]
        }
      },
      {
        "id": "hsk1-u11-numbers-n05",
        "chapterId": "hsk1-u11-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "进",
          "pinyin": "jìn",
          "rawPinyin": "jin4",
          "meaningVi": "vào, tiến vào",
          "hanViet": "Tiến",
          "mnemonic": "Cất bước (辶) đi tới khung cổng (井) rồi 'tiến vào' trong → 进.",
          "strokeHint": "Viết 井 bên trong trước (ngang → ngang → sổ → sổ), RỒI mới viết 辶 bao bên trái-dưới (chấm → nhún → mác kéo dài). Mẹo: đích trước, bước chân bao sau."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Tiến · Ghi nhớ: Cất bước (辶) đi tới khung cổng (井) rồi 'tiến vào' trong → 进. · HSK 1: to go forward",
          "examples": [
            {
              "hanzi": "进",
              "pinyin": "jìn",
              "vi": "vào, tiến vào"
            }
          ]
        }
      },
      {
        "id": "hsk1-u11-numbers-n06",
        "chapterId": "hsk1-u11-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "进来",
          "pinyin": "jìn lái",
          "rawPinyin": "jin4lai2",
          "meaningVi": "đến",
          "hanViet": "Tiến Lai"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Tiến Lai · HSK 1: to come in",
          "examples": [
            {
              "hanzi": "进来",
              "pinyin": "jìn lái",
              "vi": "đến"
            }
          ]
        }
      },
      {
        "id": "hsk1-u11-numbers-n07",
        "chapterId": "hsk1-u11-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "进去",
          "pinyin": "jìn qù",
          "rawPinyin": "jin4qu4",
          "meaningVi": "đi vào",
          "hanViet": "Tiến Khứ"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Tiến Khứ · HSK 1: to go in",
          "examples": [
            {
              "hanzi": "进去",
              "pinyin": "jìn qù",
              "vi": "đi vào"
            }
          ]
        }
      },
      {
        "id": "hsk1-u11-numbers-n08",
        "chapterId": "hsk1-u11-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "九",
          "pinyin": "jiǔ",
          "rawPinyin": "jiu3",
          "meaningVi": "chín, số 9",
          "hanViet": "Cửu",
          "mnemonic": "Một phẩy ngắn móc với một nét cong hất lên → con số 'chín' = 九."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "九",
              "pinyin": "jiǔ"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "jiǔ",
          "answerRaw": "jiu3",
          "translationVi": "chín, số 9"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: nine",
          "examples": []
        }
      },
      {
        "id": "hsk1-u11-numbers-n09",
        "chapterId": "hsk1-u11-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "就",
          "pinyin": "jiù",
          "rawPinyin": "jiu4",
          "meaningVi": "liền, ngay, thì",
          "hanViet": "Tựu",
          "mnemonic": "Dời tới kinh thành (京) cao thì lập tức (尤) nên việc → 'liền, ngay' = 就."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "就",
              "pinyin": "jiù"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "jiù",
          "answerRaw": "jiu4",
          "translationVi": "liền, ngay, thì"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: (after a suppositional clause) in that case; then",
          "examples": []
        }
      },
      {
        "id": "hsk1-u11-numbers-n10",
        "chapterId": "hsk1-u11-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "觉得",
          "pinyin": "jué de",
          "rawPinyin": "jue2de5",
          "meaningVi": "nghĩ rằng ...",
          "hanViet": "Giác Đắc"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "觉",
              "pinyin": "jué"
            },
            {
              "hanzi": "得",
              "pinyin": "de"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "jué",
          "answerRaw": "jue2",
          "translationVi": "nghĩ rằng ..."
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: to think that ...; to feel that ...",
          "examples": []
        }
      },
      {
        "id": "hsk1-u11-numbers-boss",
        "chapterId": "hsk1-u11-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "姐姐",
          "pinyin": "jiě jie",
          "rawPinyin": "jie3jie5",
          "meaningVi": "chị gái"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "姐姐",
              "pinyin": "jiě jie",
              "vi": "chị gái"
            },
            {
              "hanzi": "今年",
              "pinyin": "jīn nián",
              "vi": "năm nay"
            },
            {
              "hanzi": "今天",
              "pinyin": "jīn tiān",
              "vi": "hôm nay"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u12-family",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 12 · Family",
    "mapLabel": "Đơn 12",
    "theme": "city",
    "description": "18 từ · Câu hỏi với 吗",
    "warmupNodeIds": [
      "hsk1-u12-family-n00"
    ],
    "bossNodeIds": [
      "hsk1-u12-family-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u12-family-n00",
        "chapterId": "hsk1-u12-family",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "渴",
          "pinyin": "kě",
          "rawPinyin": "ke3",
          "meaningVi": "khát nước",
          "hanViet": "Khát"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "kě",
            "hanzi": "渴",
            "rawPinyin": "ke3",
            "meaningVi": "khát nước",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "kè",
            "hanzi": "课",
            "rawPinyin": "ke4",
            "meaningVi": "bài học, tiết học",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "kǒu",
            "hanzi": "口",
            "rawPinyin": "kou3",
            "meaningVi": "miệng",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "kuài",
            "hanzi": "块",
            "rawPinyin": "kuai4",
            "meaningVi": "cục, miếng, đồng",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "渴",
              "pinyin": "kě",
              "vi": "khát nước"
            },
            {
              "hanzi": "课",
              "pinyin": "kè",
              "vi": "bài học, tiết học"
            },
            {
              "hanzi": "口",
              "pinyin": "kǒu",
              "vi": "miệng"
            }
          ]
        }
      },
      {
        "id": "hsk1-u12-family-n02",
        "chapterId": "hsk1-u12-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "考试",
          "pinyin": "kǎo shì",
          "rawPinyin": "kao3shi4",
          "meaningVi": "dự thi",
          "hanViet": "Khảo Thí"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Khảo Thí · HSK 1: to take an exam",
          "examples": [
            {
              "hanzi": "考试",
              "pinyin": "kǎo shì",
              "vi": "dự thi"
            }
          ]
        }
      },
      {
        "id": "hsk1-u12-family-n03",
        "chapterId": "hsk1-u12-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "渴",
          "pinyin": "kě",
          "rawPinyin": "ke3",
          "meaningVi": "khát nước",
          "hanViet": "Khát",
          "mnemonic": "Cạn nước (氵), miệng há kêu (曷) đòi uống → 'khát' = 渴.",
          "strokeHint": "Viết 氵 bên trái (3 chấm), rồi 曷 bên phải (日 trên phần dưới). Mẹo: thiếu nước bên trái, miệng kêu khô bên phải."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Khát · Ghi nhớ: Cạn nước (氵), miệng há kêu (曷) đòi uống → 'khát' = 渴. · HSK 1: thirsty",
          "examples": [
            {
              "hanzi": "渴",
              "pinyin": "kě",
              "vi": "khát nước"
            }
          ]
        }
      },
      {
        "id": "hsk1-u12-family-n04",
        "chapterId": "hsk1-u12-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "课",
          "pinyin": "kè",
          "rawPinyin": "ke4",
          "meaningVi": "bài học, tiết học",
          "hanViet": "Khoá",
          "mnemonic": "Thầy dùng lời nói (讠) gặt hái thành quả (果) cho trò → 'bài học' = 课.",
          "strokeHint": "Viết 讠 bên trái (chấm → gập → ngang), rồi 果 bên phải (sổ → ngang-gập → ngang → ngang → sổ → phẩy → mác). Mẹo: lời nói trước, trái quả tri thức sau."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Khoá · Ghi nhớ: Thầy dùng lời nói (讠) gặt hái thành quả (果) cho trò → 'bài học' = 课. · HSK 1: subject",
          "examples": [
            {
              "hanzi": "课",
              "pinyin": "kè",
              "vi": "bài học, tiết học"
            }
          ]
        }
      },
      {
        "id": "hsk1-u12-family-n05",
        "chapterId": "hsk1-u12-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "课本",
          "pinyin": "kè běn",
          "rawPinyin": "ke4ben3",
          "meaningVi": "sách giáo khoa",
          "hanViet": "Khoá Bản"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Khoá Bản · HSK 1: textbook",
          "examples": [
            {
              "hanzi": "课本",
              "pinyin": "kè běn",
              "vi": "sách giáo khoa"
            }
          ]
        }
      },
      {
        "id": "hsk1-u12-family-n06",
        "chapterId": "hsk1-u12-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "课文",
          "pinyin": "kè wén",
          "rawPinyin": "ke4wen2",
          "meaningVi": "bài đọc",
          "hanViet": "Khoá Văn"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Khoá Văn · HSK 1: text",
          "examples": [
            {
              "hanzi": "课文",
              "pinyin": "kè wén",
              "vi": "bài đọc"
            }
          ]
        }
      },
      {
        "id": "hsk1-u12-family-n07",
        "chapterId": "hsk1-u12-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "口",
          "pinyin": "kǒu",
          "rawPinyin": "kou3",
          "meaningVi": "miệng",
          "hanViet": "Khẩu",
          "mnemonic": "Một ô vuông há ra - vừa là cái 'miệng', vừa là 'cửa, lối ra vào' = 口.",
          "strokeHint": "Sổ bên trái → ngang-gập (trên + phải) → ngang đáy đóng lại. Đúng 3 nét. Mẹo: dựng khung rồi đóng đáy."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Khẩu · Ghi nhớ: Một ô vuông há ra - vừa là cái 'miệng', vừa là 'cửa, lối ra vào' = 口. · HSK 1: mouth",
          "examples": [
            {
              "hanzi": "口",
              "pinyin": "kǒu",
              "vi": "miệng"
            }
          ]
        }
      },
      {
        "id": "hsk1-u12-family-n08",
        "chapterId": "hsk1-u12-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "块",
          "pinyin": "kuài",
          "rawPinyin": "kuai4",
          "meaningVi": "cục, miếng, đồng",
          "hanViet": "Khối",
          "mnemonic": "Nắm đất (土) bị tay bẻ tách (夬) ra → từng 'cục, miếng' = 块."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "块",
              "pinyin": "kuài"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "kuài",
          "answerRaw": "kuai4",
          "translationVi": "cục, miếng, đồng"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: lump; chunk; piece",
          "examples": []
        }
      },
      {
        "id": "hsk1-u12-family-n09",
        "chapterId": "hsk1-u12-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "快",
          "pinyin": "kuài",
          "rawPinyin": "kuai4",
          "meaningVi": "nhanh",
          "hanViet": "Khoái",
          "mnemonic": "Tim (忄) đập dứt khoát (夬) → lòng phấn chấn, mọi việc trôi 'nhanh' = 快."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "快",
              "pinyin": "kuài"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "kuài",
          "answerRaw": "kuai4",
          "translationVi": "nhanh"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: rapid",
          "examples": []
        }
      },
      {
        "id": "hsk1-u12-family-n10",
        "chapterId": "hsk1-u12-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "来",
          "pinyin": "lái",
          "rawPinyin": "lai2",
          "meaningVi": "đến, tới",
          "hanViet": "Lai",
          "mnemonic": "Cây lúa (木) trổ hai bông (丷) mời ta lại gặt → 'đến' = 来."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "来",
              "pinyin": "lái"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "lái",
          "answerRaw": "lai2",
          "translationVi": "đến, tới"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: to come",
          "examples": []
        }
      },
      {
        "id": "hsk1-u12-family-boss",
        "chapterId": "hsk1-u12-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "考试",
          "pinyin": "kǎo shì",
          "rawPinyin": "kao3shi4",
          "meaningVi": "dự thi",
          "hanViet": "Khảo Thí"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "考试",
              "pinyin": "kǎo shì",
              "vi": "dự thi"
            },
            {
              "hanzi": "渴",
              "pinyin": "kě",
              "vi": "khát nước"
            },
            {
              "hanzi": "课",
              "pinyin": "kè",
              "vi": "bài học, tiết học"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u13-numbers",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 13 · Numbers",
    "mapLabel": "Đơn 13",
    "theme": "bamboo",
    "description": "18 từ · Phủ định 不",
    "warmupNodeIds": [
      "hsk1-u13-numbers-n00"
    ],
    "bossNodeIds": [
      "hsk1-u13-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u13-numbers-n00",
        "chapterId": "hsk1-u13-numbers",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "两",
          "pinyin": "liǎng",
          "rawPinyin": "liang3",
          "meaningVi": "hai",
          "hanViet": "Lưỡng"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "liǎng",
            "hanzi": "两",
            "rawPinyin": "liang3",
            "meaningVi": "hai",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "líng",
            "hanzi": "零",
            "rawPinyin": "ling2",
            "meaningVi": "số không",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "liù",
            "hanzi": "六",
            "rawPinyin": "liu4",
            "meaningVi": "sáu, số 6",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "Lóu",
            "hanzi": "楼",
            "rawPinyin": "Lou2",
            "meaningVi": "toà nhà, lầu, tầng",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "两",
              "pinyin": "liǎng",
              "vi": "hai"
            },
            {
              "hanzi": "零",
              "pinyin": "líng",
              "vi": "số không"
            },
            {
              "hanzi": "六",
              "pinyin": "liù",
              "vi": "sáu, số 6"
            }
          ]
        }
      },
      {
        "id": "hsk1-u13-numbers-n02",
        "chapterId": "hsk1-u13-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "两",
          "pinyin": "liǎng",
          "rawPinyin": "liang3",
          "meaningVi": "hai",
          "hanViet": "Lưỡng",
          "mnemonic": "Trong khung xe có HAI người ngồi song song - LƯỠNG: hai (đi với lượng từ: 两份, 两百).",
          "strokeHint": "Ngang trên, sổ trái, ngang-gập-móc, rồi hai chữ 人 nhỏ bên trong."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Lưỡng · Ghi nhớ: Trong khung xe có HAI người ngồi song song - LƯỠNG: hai (đi với lượng từ: 两份, 两百). · HSK 1: two",
          "examples": [
            {
              "hanzi": "两",
              "pinyin": "liǎng",
              "vi": "hai"
            }
          ]
        }
      },
      {
        "id": "hsk1-u13-numbers-n03",
        "chapterId": "hsk1-u13-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "零",
          "pinyin": "líng",
          "rawPinyin": "ling2",
          "meaningVi": "số không",
          "hanViet": "Linh",
          "mnemonic": "Bộ Vũ 雨 (mưa) rơi từng hạt lẻ tẻ → 'lẻ', 'vụn', và cả số '0'.",
          "strokeHint": "Viết bộ Vũ 雨 trên trước, rồi 令 xuống dưới."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Linh · Ghi nhớ: Bộ Vũ 雨 (mưa) rơi từng hạt lẻ tẻ → 'lẻ', 'vụn', và cả số '0'. · HSK 1: zero",
          "examples": [
            {
              "hanzi": "零",
              "pinyin": "líng",
              "vi": "số không"
            }
          ]
        }
      },
      {
        "id": "hsk1-u13-numbers-n04",
        "chapterId": "hsk1-u13-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "六",
          "pinyin": "liù",
          "rawPinyin": "liu4",
          "meaningVi": "sáu, số 6",
          "hanViet": "Lục",
          "mnemonic": "Cái nắp (亠) đậy trên, hai chân (八) chống dưới → mái nhà nhỏ, con số 'sáu' = 六.",
          "strokeHint": "Viết chấm trên → ngang, rồi phẩy (trái) → chấm (phải). Đúng 4 nét. Mẹo: chấm nóc, ngang mái, hai chân dạng ra."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Lục · Ghi nhớ: Cái nắp (亠) đậy trên, hai chân (八) chống dưới → mái nhà nhỏ, con số 'sáu' = 六. · HSK 1: six",
          "examples": [
            {
              "hanzi": "六",
              "pinyin": "liù",
              "vi": "sáu, số 6"
            }
          ]
        }
      },
      {
        "id": "hsk1-u13-numbers-n05",
        "chapterId": "hsk1-u13-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "楼",
          "pinyin": "Lóu",
          "rawPinyin": "Lou2",
          "meaningVi": "toà nhà, lầu, tầng",
          "hanViet": "Lâu",
          "mnemonic": "Khung gỗ (木) dựng chồng tầng như bó lúa (娄) xếp lên → 'lầu cao' = 楼.",
          "strokeHint": "Viết 木 bên trái, rồi 娄 bên phải (米 trên → 女 dưới). Mẹo: cột gỗ đỡ, các tầng chồng lên."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Lâu · Ghi nhớ: Khung gỗ (木) dựng chồng tầng như bó lúa (娄) xếp lên → 'lầu cao' = 楼. · HSK 1: surname Lou",
          "examples": [
            {
              "hanzi": "楼",
              "pinyin": "Lóu",
              "vi": "toà nhà, lầu, tầng"
            }
          ]
        }
      },
      {
        "id": "hsk1-u13-numbers-n06",
        "chapterId": "hsk1-u13-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "楼上",
          "pinyin": "lóu shàng",
          "rawPinyin": "lou2shang4",
          "meaningVi": "tầng trên",
          "hanViet": "Lâu Thượng"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Lâu Thượng · HSK 1: upstairs",
          "examples": [
            {
              "hanzi": "楼上",
              "pinyin": "lóu shàng",
              "vi": "tầng trên"
            }
          ]
        }
      },
      {
        "id": "hsk1-u13-numbers-n07",
        "chapterId": "hsk1-u13-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "楼下",
          "pinyin": "lóu xià",
          "rawPinyin": "lou2xia4",
          "meaningVi": "tầng dưới",
          "hanViet": "Lâu Hạ"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Lâu Hạ · HSK 1: downstairs",
          "examples": [
            {
              "hanzi": "楼下",
              "pinyin": "lóu xià",
              "vi": "tầng dưới"
            }
          ]
        }
      },
      {
        "id": "hsk1-u13-numbers-n08",
        "chapterId": "hsk1-u13-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "路",
          "pinyin": "Lù",
          "rawPinyin": "Lu4",
          "meaningVi": "đường, con đường, lối đi",
          "hanViet": "Lộ",
          "mnemonic": "Bàn chân (足) đi theo lối riêng của mỗi người (各) → đạp mòn thành 'con đường' = 路."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "路",
              "pinyin": "Lù"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "Lù",
          "answerRaw": "Lu4",
          "translationVi": "đường, con đường, lối đi"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Lu",
          "examples": []
        }
      },
      {
        "id": "hsk1-u13-numbers-n09",
        "chapterId": "hsk1-u13-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "路口",
          "pinyin": "lù kǒu",
          "rawPinyin": "lu4kou3",
          "meaningVi": "giao lộ",
          "hanViet": "Lộ Khẩu"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "路",
              "pinyin": "lù"
            },
            {
              "hanzi": "口",
              "pinyin": "kǒu"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "lù",
          "answerRaw": "lu4",
          "translationVi": "giao lộ"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: crossing",
          "examples": []
        }
      },
      {
        "id": "hsk1-u13-numbers-n10",
        "chapterId": "hsk1-u13-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "路上",
          "pinyin": "lù shang",
          "rawPinyin": "lu4shang5",
          "meaningVi": "ở trên",
          "hanViet": "Lộ Thượng"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "路",
              "pinyin": "lù"
            },
            {
              "hanzi": "上",
              "pinyin": "shang"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "lù",
          "answerRaw": "lu4",
          "translationVi": "ở trên"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: on the road",
          "examples": []
        }
      },
      {
        "id": "hsk1-u13-numbers-boss",
        "chapterId": "hsk1-u13-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "两",
          "pinyin": "liǎng",
          "rawPinyin": "liang3",
          "meaningVi": "hai",
          "hanViet": "Lưỡng",
          "mnemonic": "Trong khung xe có HAI người ngồi song song - LƯỠNG: hai (đi với lượng từ: 两份, 两百)."
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "两",
              "pinyin": "liǎng",
              "vi": "hai"
            },
            {
              "hanzi": "零",
              "pinyin": "líng",
              "vi": "số không"
            },
            {
              "hanzi": "六",
              "pinyin": "liù",
              "vi": "sáu, số 6"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u14-family",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 14 · Family",
    "mapLabel": "Đơn 14",
    "theme": "library",
    "description": "18 từ · 很 + tính từ",
    "warmupNodeIds": [
      "hsk1-u14-family-n00"
    ],
    "bossNodeIds": [
      "hsk1-u14-family-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u14-family-n00",
        "chapterId": "hsk1-u14-family",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "没",
          "pinyin": "méi",
          "rawPinyin": "mei2",
          "meaningVi": "không có",
          "hanViet": "Một"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "méi",
            "hanzi": "没",
            "rawPinyin": "mei2",
            "meaningVi": "không có",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "mèi",
            "hanzi": "妹",
            "rawPinyin": "mei4",
            "meaningVi": "em gái",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "Mén",
            "hanzi": "门",
            "rawPinyin": "Men2",
            "meaningVi": "cửa, cổng",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "men",
            "hanzi": "们",
            "rawPinyin": "men5",
            "meaningVi": "(đuôi số nhiều)",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "没",
              "pinyin": "méi",
              "vi": "không có"
            },
            {
              "hanzi": "妹",
              "pinyin": "mèi",
              "vi": "em gái"
            },
            {
              "hanzi": "门",
              "pinyin": "Mén",
              "vi": "cửa, cổng"
            }
          ]
        }
      },
      {
        "id": "hsk1-u14-family-n02",
        "chapterId": "hsk1-u14-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "没",
          "pinyin": "méi",
          "rawPinyin": "mei2",
          "meaningVi": "không có",
          "hanViet": "Một",
          "mnemonic": "Cây gậy (殳) rơi chìm mất dưới dòng nước (氵) → 'không còn, không có' = 没.",
          "strokeHint": "Viết 3 chấm nước 氵 bên trái (trên xuống), rồi 殳 bên phải (gập-cong → chấm → ngang-gập → phẩy → mác). Mẹo: thả xuống nước là mất."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Một · Ghi nhớ: Cây gậy (殳) rơi chìm mất dưới dòng nước (氵) → 'không còn, không có' = 没. · HSK 1: (negative prefix for verbs) have not; not",
          "examples": [
            {
              "hanzi": "没",
              "pinyin": "méi",
              "vi": "không có"
            }
          ]
        }
      },
      {
        "id": "hsk1-u14-family-n03",
        "chapterId": "hsk1-u14-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "没关系",
          "pinyin": "méi guān xi",
          "rawPinyin": "mei2guan1xi5",
          "meaningVi": "không sao đâu",
          "hanViet": "Một Quan Hệ"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Một Quan Hệ · HSK 1: it doesn't matter",
          "examples": [
            {
              "hanzi": "没关系",
              "pinyin": "méi guān xi",
              "vi": "không sao đâu"
            }
          ]
        }
      },
      {
        "id": "hsk1-u14-family-n04",
        "chapterId": "hsk1-u14-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "没什么",
          "pinyin": "méi shén me",
          "rawPinyin": "mei2shen2me5",
          "meaningVi": "không sao",
          "hanViet": "Một Thập Ma"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Một Thập Ma · HSK 1: nothing",
          "examples": [
            {
              "hanzi": "没什么",
              "pinyin": "méi shén me",
              "vi": "không sao"
            }
          ]
        }
      },
      {
        "id": "hsk1-u14-family-n05",
        "chapterId": "hsk1-u14-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "没事儿",
          "pinyin": "méi shì r",
          "rawPinyin": "mei2shi4r5",
          "meaningVi": "có thời gian rảnh",
          "hanViet": "Một Sự Nhi"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Một Sự Nhi · HSK 1: to have spare time",
          "examples": [
            {
              "hanzi": "没事儿",
              "pinyin": "méi shì r",
              "vi": "có thời gian rảnh"
            }
          ]
        }
      },
      {
        "id": "hsk1-u14-family-n06",
        "chapterId": "hsk1-u14-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "没有",
          "pinyin": "méi yǒu",
          "rawPinyin": "mei2you3",
          "meaningVi": "không có",
          "hanViet": "Một Hữu"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Một Hữu · HSK 1: haven't",
          "examples": [
            {
              "hanzi": "没有",
              "pinyin": "méi yǒu",
              "vi": "không có"
            }
          ]
        }
      },
      {
        "id": "hsk1-u14-family-n07",
        "chapterId": "hsk1-u14-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "妹",
          "pinyin": "mèi",
          "rawPinyin": "mei4",
          "meaningVi": "em gái",
          "hanViet": "Muội",
          "mnemonic": "Người con gái (女) tuổi còn 'chưa' lớn (未) → 'em gái' nhỏ trong nhà = 妹.",
          "strokeHint": "Viết 女 bên trái (phẩy-gập → phẩy → ngang), rồi 未 bên phải (ngang ngắn → ngang dài → sổ → phẩy → mác). Mẹo: con gái bên trái, chữ 'chưa' bên phải."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Muội · Ghi nhớ: Người con gái (女) tuổi còn 'chưa' lớn (未) → 'em gái' nhỏ trong nhà = 妹. · HSK 1: younger sister",
          "examples": [
            {
              "hanzi": "妹",
              "pinyin": "mèi",
              "vi": "em gái"
            }
          ]
        }
      },
      {
        "id": "hsk1-u14-family-n08",
        "chapterId": "hsk1-u14-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "妹妹",
          "pinyin": "mèi mei",
          "rawPinyin": "mei4mei5",
          "meaningVi": "em gái"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "妹",
              "pinyin": "mèi"
            },
            {
              "hanzi": "妹",
              "pinyin": "mei"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "mèi",
          "answerRaw": "mei4",
          "translationVi": "em gái"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: younger sister",
          "examples": []
        }
      },
      {
        "id": "hsk1-u14-family-n09",
        "chapterId": "hsk1-u14-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "门",
          "pinyin": "Mén",
          "rawPinyin": "Men2",
          "meaningVi": "cửa, cổng",
          "hanViet": "Môn",
          "mnemonic": "Một chấm-then trên, hai nét dựng làm hai cánh → khung 'cửa' = 门."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "门",
              "pinyin": "Mén"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "Mén",
          "answerRaw": "Men2",
          "translationVi": "cửa, cổng"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Men",
          "examples": []
        }
      },
      {
        "id": "hsk1-u14-family-n10",
        "chapterId": "hsk1-u14-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "门口",
          "pinyin": "mén kǒu",
          "rawPinyin": "men2kou3",
          "meaningVi": "cửa ra vào",
          "hanViet": "Môn Khẩu"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "门",
              "pinyin": "mén"
            },
            {
              "hanzi": "口",
              "pinyin": "kǒu"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "mén",
          "answerRaw": "men2",
          "translationVi": "cửa ra vào"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: doorway",
          "examples": []
        }
      },
      {
        "id": "hsk1-u14-family-boss",
        "chapterId": "hsk1-u14-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "没",
          "pinyin": "méi",
          "rawPinyin": "mei2",
          "meaningVi": "không có",
          "hanViet": "Một",
          "mnemonic": "Cây gậy (殳) rơi chìm mất dưới dòng nước (氵) → 'không còn, không có' = 没."
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "没",
              "pinyin": "méi",
              "vi": "không có"
            },
            {
              "hanzi": "没关系",
              "pinyin": "méi guān xi",
              "vi": "không sao đâu"
            },
            {
              "hanzi": "没什么",
              "pinyin": "méi shén me",
              "vi": "không sao"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u15-numbers",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 15 · Numbers",
    "mapLabel": "Đơn 15",
    "theme": "mountain",
    "description": "18 từ · Số + lượng từ 个",
    "warmupNodeIds": [
      "hsk1-u15-numbers-n00"
    ],
    "bossNodeIds": [
      "hsk1-u15-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u15-numbers-n00",
        "chapterId": "hsk1-u15-numbers",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "拿",
          "pinyin": "ná",
          "rawPinyin": "na2",
          "meaningVi": "già, cũ",
          "hanViet": "Nã"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "ná",
            "hanzi": "拿",
            "rawPinyin": "na2",
            "meaningVi": "già, cũ",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "nǎ",
            "hanzi": "哪",
            "rawPinyin": "na3",
            "meaningVi": "nào, đâu (nghi vấn)",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "Nā",
            "hanzi": "那",
            "rawPinyin": "Na1",
            "meaningVi": "kia, đó",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "nǎi",
            "hanzi": "奶",
            "rawPinyin": "nai3",
            "meaningVi": "sữa",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "拿",
              "pinyin": "ná",
              "vi": "già, cũ"
            },
            {
              "hanzi": "哪",
              "pinyin": "nǎ",
              "vi": "nào, đâu (nghi vấn)"
            },
            {
              "hanzi": "那",
              "pinyin": "Nā",
              "vi": "kia, đó"
            }
          ]
        }
      },
      {
        "id": "hsk1-u15-numbers-n02",
        "chapterId": "hsk1-u15-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "拿",
          "pinyin": "ná",
          "rawPinyin": "na2",
          "meaningVi": "già, cũ",
          "hanViet": "Nã",
          "mnemonic": "Hợp (合) các ngón của bàn tay (手) lại với nhau → động tác 'cầm, lấy' = 拿.",
          "strokeHint": "Viết 合 trên trước (人 chụp → 一 → 口), rồi 手 dưới (ngang → ngang → ngang → sổ-móc). Mẹo: khép tay trên, đặt bàn tay dưới."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Nã · Ghi nhớ: Hợp (合) các ngón của bàn tay (手) lại với nhau → động tác 'cầm, lấy' = 拿. · HSK 1: old variant of 拿",
          "examples": [
            {
              "hanzi": "拿",
              "pinyin": "ná",
              "vi": "già, cũ"
            }
          ]
        }
      },
      {
        "id": "hsk1-u15-numbers-n03",
        "chapterId": "hsk1-u15-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "哪",
          "pinyin": "nǎ",
          "rawPinyin": "na3",
          "meaningVi": "nào, đâu (nghi vấn)",
          "hanViet": "Na",
          "mnemonic": "Thêm cái miệng (口) vào chữ 'kia' (那) để bật ra câu hỏi → 'cái nào, ở đâu' = 哪.",
          "strokeHint": "Viết 口 bên trái trước (3 nét), rồi 那 bên phải (phần 冄 → tai phải 阝). Mẹo: miệng hỏi về cái 'kia'."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Na · Ghi nhớ: Thêm cái miệng (口) vào chữ 'kia' (那) để bật ra câu hỏi → 'cái nào, ở đâu' = 哪. · HSK 1: how",
          "examples": [
            {
              "hanzi": "哪",
              "pinyin": "nǎ",
              "vi": "nào, đâu (nghi vấn)"
            }
          ]
        }
      },
      {
        "id": "hsk1-u15-numbers-n04",
        "chapterId": "hsk1-u15-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "哪儿",
          "pinyin": "nǎ r",
          "rawPinyin": "na3r5",
          "meaningVi": "ở đâu?",
          "hanViet": "Na Nhi"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Na Nhi · HSK 1: where?",
          "examples": [
            {
              "hanzi": "哪儿",
              "pinyin": "nǎ r",
              "vi": "ở đâu?"
            }
          ]
        }
      },
      {
        "id": "hsk1-u15-numbers-n05",
        "chapterId": "hsk1-u15-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "哪里",
          "pinyin": "nǎ lǐ",
          "rawPinyin": "na3li3",
          "meaningVi": "ở đâu?",
          "hanViet": "Na Lý"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Na Lý · HSK 1: where?",
          "examples": [
            {
              "hanzi": "哪里",
              "pinyin": "nǎ lǐ",
              "vi": "ở đâu?"
            }
          ]
        }
      },
      {
        "id": "hsk1-u15-numbers-n06",
        "chapterId": "hsk1-u15-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "哪些",
          "pinyin": "nǎ xiē",
          "rawPinyin": "na3xie1",
          "meaningVi": "những cái nào?",
          "hanViet": "Na Ta"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Na Ta · HSK 1: which ones?",
          "examples": [
            {
              "hanzi": "哪些",
              "pinyin": "nǎ xiē",
              "vi": "những cái nào?"
            }
          ]
        }
      },
      {
        "id": "hsk1-u15-numbers-n07",
        "chapterId": "hsk1-u15-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "那",
          "pinyin": "Nā",
          "rawPinyin": "Na1",
          "meaningVi": "kia, đó",
          "hanViet": "Na",
          "mnemonic": "Chỉ về vùng đất xa (冄) bên kia ấp (阝) → 'cái kia, ở đó' = 那.",
          "strokeHint": "Viết phần trái 冄 trước (ngang-gập → sổ → hai ngang), rồi 阝 bên phải (gập-cong → sổ thẳng xuống). Mẹo: vùng xa bên trái, tai ấp bên phải."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Na · Ghi nhớ: Chỉ về vùng đất xa (冄) bên kia ấp (阝) → 'cái kia, ở đó' = 那. · HSK 1: surname Na",
          "examples": [
            {
              "hanzi": "那",
              "pinyin": "Nā",
              "vi": "kia, đó"
            }
          ]
        }
      },
      {
        "id": "hsk1-u15-numbers-n08",
        "chapterId": "hsk1-u15-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "那边",
          "pinyin": "nà bian",
          "rawPinyin": "na4bian5",
          "meaningVi": "đằng kia",
          "hanViet": "Na Biên"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "那",
              "pinyin": "nà"
            },
            {
              "hanzi": "边",
              "pinyin": "bian"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "nà",
          "answerRaw": "na4",
          "translationVi": "đằng kia"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: over there",
          "examples": []
        }
      },
      {
        "id": "hsk1-u15-numbers-n09",
        "chapterId": "hsk1-u15-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "那儿",
          "pinyin": "nà r",
          "rawPinyin": "na4r5",
          "meaningVi": "ở đó",
          "hanViet": "Na Nhi"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "那",
              "pinyin": "nà"
            },
            {
              "hanzi": "儿",
              "pinyin": "r"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "nà",
          "answerRaw": "na4",
          "translationVi": "ở đó"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: there",
          "examples": []
        }
      },
      {
        "id": "hsk1-u15-numbers-n10",
        "chapterId": "hsk1-u15-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "那里",
          "pinyin": "nà li",
          "rawPinyin": "na4li5",
          "meaningVi": "ở đó; nơi đó",
          "hanViet": "Na Lý"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "那",
              "pinyin": "nà"
            },
            {
              "hanzi": "里",
              "pinyin": "li"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "nà",
          "answerRaw": "na4",
          "translationVi": "ở đó; nơi đó"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: there; that place",
          "examples": []
        }
      },
      {
        "id": "hsk1-u15-numbers-boss",
        "chapterId": "hsk1-u15-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "拿",
          "pinyin": "ná",
          "rawPinyin": "na2",
          "meaningVi": "già, cũ",
          "hanViet": "Nã",
          "mnemonic": "Hợp (合) các ngón của bàn tay (手) lại với nhau → động tác 'cầm, lấy' = 拿."
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "拿",
              "pinyin": "ná",
              "vi": "già, cũ"
            },
            {
              "hanzi": "哪",
              "pinyin": "nǎ",
              "vi": "nào, đâu (nghi vấn)"
            },
            {
              "hanzi": "哪儿",
              "pinyin": "nǎ r",
              "vi": "ở đâu?"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u16-family",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 16 · Family",
    "mapLabel": "Đơn 16",
    "theme": "city",
    "description": "18 từ · Câu hỏi 呢",
    "warmupNodeIds": [
      "hsk1-u16-family-n00"
    ],
    "bossNodeIds": [
      "hsk1-u16-family-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u16-family-n00",
        "chapterId": "hsk1-u16-family",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "难",
          "pinyin": "nán",
          "rawPinyin": "nan2",
          "meaningVi": "khó, gian nan",
          "hanViet": "Nan"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "nán",
            "hanzi": "难",
            "rawPinyin": "nan2",
            "meaningVi": "khó, gian nan",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "ne",
            "hanzi": "呢",
            "rawPinyin": "ne5",
            "meaningVi": "trợ từ ngữ khí (hỏi lại / tiếp diễn)",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "Néng",
            "hanzi": "能",
            "rawPinyin": "Neng2",
            "meaningVi": "có thể, được",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "nǐ",
            "hanzi": "你",
            "rawPinyin": "ni3",
            "meaningVi": "bạn, ngươi",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "难",
              "pinyin": "nán",
              "vi": "khó, gian nan"
            },
            {
              "hanzi": "呢",
              "pinyin": "ne",
              "vi": "trợ từ ngữ khí (hỏi lại / tiếp diễn)"
            },
            {
              "hanzi": "能",
              "pinyin": "Néng",
              "vi": "có thể, được"
            }
          ]
        }
      },
      {
        "id": "hsk1-u16-family-n02",
        "chapterId": "hsk1-u16-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "南边",
          "pinyin": "nán bian",
          "rawPinyin": "nan2bian5",
          "meaningVi": "phía nam",
          "hanViet": "Nam Biên"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Nam Biên · HSK 1: south",
          "examples": [
            {
              "hanzi": "南边",
              "pinyin": "nán bian",
              "vi": "phía nam"
            }
          ]
        }
      },
      {
        "id": "hsk1-u16-family-n03",
        "chapterId": "hsk1-u16-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "难",
          "pinyin": "nán",
          "rawPinyin": "nan2",
          "meaningVi": "khó, gian nan",
          "hanViet": "Nan",
          "mnemonic": "Một bàn tay (又) cố chộp con chim (隹) đang vỗ cánh → bắt được thật 'khó' = 难.",
          "strokeHint": "Viết 又 bên trái (phẩy-gập → mác), rồi 隹 bên phải (phẩy → sổ → bốn ngang chen sổ). Mẹo: tay bên trái chộp con chim bên phải."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Nan · Ghi nhớ: Một bàn tay (又) cố chộp con chim (隹) đang vỗ cánh → bắt được thật 'khó' = 难. · HSK 1: difficult (to...)",
          "examples": [
            {
              "hanzi": "难",
              "pinyin": "nán",
              "vi": "khó, gian nan"
            }
          ]
        }
      },
      {
        "id": "hsk1-u16-family-n04",
        "chapterId": "hsk1-u16-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "呢",
          "pinyin": "ne",
          "rawPinyin": "ne5",
          "meaningVi": "trợ từ ngữ khí (hỏi lại / tiếp diễn)",
          "hanViet": "Ni",
          "mnemonic": "Miệng (口) buông một tiếng nhẹ tênh như ni cô (尼) → trợ từ hỏi lại cuối câu = 呢.",
          "strokeHint": "Viết 口 bên trái trước (3 nét), rồi 尼 bên phải (尸: phẩy → sổ → ngang-gập-móc; rồi 匕: phẩy → sổ-cong-móc). Mẹo: miệng nói nhẹ, ni cô ngồi bên."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Ni · Ghi nhớ: Miệng (口) buông một tiếng nhẹ tênh như ni cô (尼) → trợ từ hỏi lại cuối câu = 呢. · HSK 1: particle indicating that a previously asked question is to be applied to the preceding word (\"What about ...?\", \"And ...?\")",
          "examples": [
            {
              "hanzi": "呢",
              "pinyin": "ne",
              "vi": "trợ từ ngữ khí (hỏi lại / tiếp diễn)"
            }
          ]
        }
      },
      {
        "id": "hsk1-u16-family-n05",
        "chapterId": "hsk1-u16-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "能",
          "pinyin": "Néng",
          "rawPinyin": "Neng2",
          "meaningVi": "có thể, được",
          "hanViet": "Năng",
          "mnemonic": "Con gấu khoẻ: đầu (厶), thân thịt (月), hai chân vồ (匕匕) → đầy sức nên 'có thể làm được' = 能.",
          "strokeHint": "Viết 厶 trên-trái, 月 dưới-trái, rồi hai 匕 xếp bên phải (匕 trên, 匕 dưới). Mẹo: đầu trên, mình dưới, hai chân vồ bên phải."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Năng · Ghi nhớ: Con gấu khoẻ: đầu (厶), thân thịt (月), hai chân vồ (匕匕) → đầy sức nên 'có thể làm được' = 能. · HSK 1: surname Neng",
          "examples": [
            {
              "hanzi": "能",
              "pinyin": "Néng",
              "vi": "có thể, được"
            }
          ]
        }
      },
      {
        "id": "hsk1-u16-family-n06",
        "chapterId": "hsk1-u16-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "你",
          "pinyin": "nǐ",
          "rawPinyin": "ni3",
          "meaningVi": "bạn, ngươi",
          "hanViet": "Nễ",
          "mnemonic": "Người (亻) đứng đối diện được gọi là 'ngươi' (尔) → 'bạn' = 你.",
          "strokeHint": "Viết 亻 bên trái (phẩy → sổ), rồi 尔 bên phải. Mẹo: người đứng bên trái, chỉ vào 'ngươi'."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Nễ · Ghi nhớ: Người (亻) đứng đối diện được gọi là 'ngươi' (尔) → 'bạn' = 你. · HSK 1: you (informal, as opposed to courteous 您)",
          "examples": [
            {
              "hanzi": "你",
              "pinyin": "nǐ",
              "vi": "bạn, ngươi"
            }
          ]
        }
      },
      {
        "id": "hsk1-u16-family-n07",
        "chapterId": "hsk1-u16-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "你们",
          "pinyin": "nǐ men",
          "rawPinyin": "ni3men5",
          "meaningVi": "các bạn (số nhiều)",
          "hanViet": "Nễ Môn"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Nễ Môn · HSK 1: you (plural)",
          "examples": [
            {
              "hanzi": "你们",
              "pinyin": "nǐ men",
              "vi": "các bạn (số nhiều)"
            }
          ]
        }
      },
      {
        "id": "hsk1-u16-family-n08",
        "chapterId": "hsk1-u16-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "年",
          "pinyin": "Nián",
          "rawPinyin": "Nian2",
          "meaningVi": "năm",
          "hanViet": "Niên",
          "mnemonic": "Người gánh bó lúa (𠂉) trên cái đòn (干) đem về sau mỗi mùa gặt - một mùa là một 'năm' = 年."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "年",
              "pinyin": "Nián"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "Nián",
          "answerRaw": "Nian2",
          "translationVi": "năm"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Nian",
          "examples": []
        }
      },
      {
        "id": "hsk1-u16-family-n09",
        "chapterId": "hsk1-u16-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "您",
          "pinyin": "nín",
          "rawPinyin": "nin2",
          "meaningVi": "ngài (bạn - kính ngữ)",
          "hanViet": "Nâm",
          "mnemonic": "Đặt chữ 'bạn' (你) lên trên một trái tim (心) → gọi nhau bằng cả tấm lòng = 'ngài' = 您."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "您",
              "pinyin": "nín"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "nín",
          "answerRaw": "nin2",
          "translationVi": "ngài (bạn - kính ngữ)"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: you (courteous, as opposed to informal 你)",
          "examples": []
        }
      },
      {
        "id": "hsk1-u16-family-n10",
        "chapterId": "hsk1-u16-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "牛奶",
          "pinyin": "niú nǎi",
          "rawPinyin": "niu2nai3",
          "meaningVi": "sữa bò",
          "hanViet": "Ngưu Nãi"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "牛",
              "pinyin": "niú"
            },
            {
              "hanzi": "奶",
              "pinyin": "nǎi"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "niú",
          "answerRaw": "niu2",
          "translationVi": "sữa bò"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: cow's milk",
          "examples": []
        }
      },
      {
        "id": "hsk1-u16-family-boss",
        "chapterId": "hsk1-u16-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "南边",
          "pinyin": "nán bian",
          "rawPinyin": "nan2bian5",
          "meaningVi": "phía nam",
          "hanViet": "Nam Biên"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "南边",
              "pinyin": "nán bian",
              "vi": "phía nam"
            },
            {
              "hanzi": "难",
              "pinyin": "nán",
              "vi": "khó, gian nan"
            },
            {
              "hanzi": "呢",
              "pinyin": "ne",
              "vi": "trợ từ ngữ khí (hỏi lại / tiếp diễn)"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u17-greetings",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 17 · Greetings",
    "mapLabel": "Đơn 17",
    "theme": "bamboo",
    "description": "18 từ · 这 / 那",
    "warmupNodeIds": [
      "hsk1-u17-greetings-n00"
    ],
    "bossNodeIds": [
      "hsk1-u17-greetings-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u17-greetings-n00",
        "chapterId": "hsk1-u17-greetings",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "票",
          "pinyin": "piào",
          "rawPinyin": "piao4",
          "meaningVi": "vé, phiếu",
          "hanViet": "Phiếu"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "piào",
            "hanzi": "票",
            "rawPinyin": "piao4",
            "meaningVi": "vé, phiếu",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "qī",
            "hanzi": "七",
            "rawPinyin": "qi1",
            "meaningVi": "bảy, số 7",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "qǐ",
            "hanzi": "起",
            "rawPinyin": "qi3",
            "meaningVi": "đứng dậy, nổi lên, khởi đầu",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "qián",
            "hanzi": "前",
            "rawPinyin": "qian2",
            "meaningVi": "phía trước",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "票",
              "pinyin": "piào",
              "vi": "vé, phiếu"
            },
            {
              "hanzi": "七",
              "pinyin": "qī",
              "vi": "bảy, số 7"
            },
            {
              "hanzi": "起",
              "pinyin": "qǐ",
              "vi": "đứng dậy, nổi lên, khởi đầu"
            }
          ]
        }
      },
      {
        "id": "hsk1-u17-greetings-n02",
        "chapterId": "hsk1-u17-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "票",
          "pinyin": "piào",
          "rawPinyin": "piao4",
          "meaningVi": "vé, phiếu",
          "hanViet": "Phiếu",
          "mnemonic": "Phần trên (覀) như tấm bìa, phần dưới 示 'bày ra' để trình → tờ 'vé' đưa cho người soát = 票.",
          "strokeHint": "Viết phần trên 覀 (ngang → sổ → sổ → ngang...) trước, rồi 示 dưới (ngang → ngang → sổ-móc → chấm trái → chấm phải). Mẹo: bìa trên, bàn bày dưới."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Phiếu · Ghi nhớ: Phần trên (覀) như tấm bìa, phần dưới 示 'bày ra' để trình → tờ 'vé' đưa cho người soát = 票. · HSK 1: ticket",
          "examples": [
            {
              "hanzi": "票",
              "pinyin": "piào",
              "vi": "vé, phiếu"
            }
          ]
        }
      },
      {
        "id": "hsk1-u17-greetings-n03",
        "chapterId": "hsk1-u17-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "七",
          "pinyin": "qī",
          "rawPinyin": "qi1",
          "meaningVi": "bảy, số 7",
          "hanViet": "Thất",
          "mnemonic": "Một ngang bị một nét gập-móc cắt chéo lên → con số 'bảy' = 七.",
          "strokeHint": "Viết ngang → sổ-gập-móc (cắt chéo qua ngang rồi hất lên). Đúng 2 nét. Mẹo: gạch ngang, móc câu xiên qua."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Thất · Ghi nhớ: Một ngang bị một nét gập-móc cắt chéo lên → con số 'bảy' = 七. · HSK 1: seven",
          "examples": [
            {
              "hanzi": "七",
              "pinyin": "qī",
              "vi": "bảy, số 7"
            }
          ]
        }
      },
      {
        "id": "hsk1-u17-greetings-n04",
        "chapterId": "hsk1-u17-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "起",
          "pinyin": "qǐ",
          "rawPinyin": "qi3",
          "meaningVi": "đứng dậy, nổi lên, khởi đầu",
          "hanViet": "Khởi",
          "mnemonic": "Tự mình (己) cất bước chạy (走) lên → 'đứng dậy, khởi' = 起.",
          "strokeHint": "Viết 走 bao bên trái-dưới trước (土 → phẩy → ngang-mác), rồi 己 bên phải (gập → ngang → sổ-cong-móc). Mẹo: chạy mang theo chính mình → bật dậy."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Khởi · Ghi nhớ: Tự mình (己) cất bước chạy (走) lên → 'đứng dậy, khởi' = 起. · HSK 1: to rise",
          "examples": [
            {
              "hanzi": "起",
              "pinyin": "qǐ",
              "vi": "đứng dậy, nổi lên, khởi đầu"
            }
          ]
        }
      },
      {
        "id": "hsk1-u17-greetings-n05",
        "chapterId": "hsk1-u17-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "起床",
          "pinyin": "qǐ chuáng",
          "rawPinyin": "qi3chuang2",
          "meaningVi": "thức dậy",
          "hanViet": "Khởi Sàng"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Khởi Sàng · HSK 1: to get out of bed",
          "examples": [
            {
              "hanzi": "起床",
              "pinyin": "qǐ chuáng",
              "vi": "thức dậy"
            }
          ]
        }
      },
      {
        "id": "hsk1-u17-greetings-n06",
        "chapterId": "hsk1-u17-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "起来",
          "pinyin": "qǐ lai",
          "rawPinyin": "qi3lai5",
          "meaningVi": "đứng lên; thức dậy",
          "hanViet": "Khởi Lai"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Khởi Lai · HSK 1: to stand up",
          "examples": [
            {
              "hanzi": "起来",
              "pinyin": "qǐ lai",
              "vi": "đứng lên; thức dậy"
            }
          ]
        }
      },
      {
        "id": "hsk1-u17-greetings-n07",
        "chapterId": "hsk1-u17-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "汽车",
          "pinyin": "qì chē",
          "rawPinyin": "qi4che1",
          "meaningVi": "xe hơi",
          "hanViet": "Khí Xa"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Khí Xa · HSK 1: car",
          "examples": [
            {
              "hanzi": "汽车",
              "pinyin": "qì chē",
              "vi": "xe hơi"
            }
          ]
        }
      },
      {
        "id": "hsk1-u17-greetings-n08",
        "chapterId": "hsk1-u17-greetings",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "前",
          "pinyin": "qián",
          "rawPinyin": "qian2",
          "meaningVi": "phía trước",
          "hanViet": "Tiền",
          "mnemonic": "Mũi thuyền (丷) trên thân thuyền (月) rẽ nước bằng mái chèo (刂) → lướt về phía 'trước' = 前."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "前",
              "pinyin": "qián"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "qián",
          "answerRaw": "qian2",
          "translationVi": "phía trước"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: front",
          "examples": []
        }
      },
      {
        "id": "hsk1-u17-greetings-n09",
        "chapterId": "hsk1-u17-greetings",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "前边",
          "pinyin": "qián bian",
          "rawPinyin": "qian2bian5",
          "meaningVi": "phía trước",
          "hanViet": "Tiền Biên"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "前",
              "pinyin": "qián"
            },
            {
              "hanzi": "边",
              "pinyin": "bian"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "qián",
          "answerRaw": "qian2",
          "translationVi": "phía trước"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: front",
          "examples": []
        }
      },
      {
        "id": "hsk1-u17-greetings-n10",
        "chapterId": "hsk1-u17-greetings",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "前天",
          "pinyin": "qián tiān",
          "rawPinyin": "qian2tian1",
          "meaningVi": "ngày hôm kia",
          "hanViet": "Tiền Thiên"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "前",
              "pinyin": "qián"
            },
            {
              "hanzi": "天",
              "pinyin": "tiān"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "qián",
          "answerRaw": "qian2",
          "translationVi": "ngày hôm kia"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: the day before yesterday",
          "examples": []
        }
      },
      {
        "id": "hsk1-u17-greetings-boss",
        "chapterId": "hsk1-u17-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "票",
          "pinyin": "piào",
          "rawPinyin": "piao4",
          "meaningVi": "vé, phiếu",
          "hanViet": "Phiếu",
          "mnemonic": "Phần trên (覀) như tấm bìa, phần dưới 示 'bày ra' để trình → tờ 'vé' đưa cho người soát = 票."
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "票",
              "pinyin": "piào",
              "vi": "vé, phiếu"
            },
            {
              "hanzi": "七",
              "pinyin": "qī",
              "vi": "bảy, số 7"
            },
            {
              "hanzi": "起",
              "pinyin": "qǐ",
              "vi": "đứng dậy, nổi lên, khởi đầu"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u18-family",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 18 · Family",
    "mapLabel": "Đơn 18",
    "theme": "library",
    "description": "18 từ · 有没有",
    "warmupNodeIds": [
      "hsk1-u18-family-n00"
    ],
    "bossNodeIds": [
      "hsk1-u18-family-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u18-family-n00",
        "chapterId": "hsk1-u18-family",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "热",
          "pinyin": "rè",
          "rawPinyin": "re4",
          "meaningVi": "nóng, nhiệt",
          "hanViet": "Nhiệt"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "rè",
            "hanzi": "热",
            "rawPinyin": "re4",
            "meaningVi": "nóng, nhiệt",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "rén",
            "hanzi": "人",
            "rawPinyin": "ren2",
            "meaningVi": "người",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "Rì",
            "hanzi": "日",
            "rawPinyin": "Ri4",
            "meaningVi": "ngày",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "ròu",
            "hanzi": "肉",
            "rawPinyin": "rou4",
            "meaningVi": "thịt",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "热",
              "pinyin": "rè",
              "vi": "nóng, nhiệt"
            },
            {
              "hanzi": "人",
              "pinyin": "rén",
              "vi": "người"
            },
            {
              "hanzi": "日",
              "pinyin": "Rì",
              "vi": "ngày"
            }
          ]
        }
      },
      {
        "id": "hsk1-u18-family-n02",
        "chapterId": "hsk1-u18-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "去年",
          "pinyin": "qù nián",
          "rawPinyin": "qu4nian2",
          "meaningVi": "năm ngoái",
          "hanViet": "Khứ Niên"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Khứ Niên · HSK 1: last year",
          "examples": [
            {
              "hanzi": "去年",
              "pinyin": "qù nián",
              "vi": "năm ngoái"
            }
          ]
        }
      },
      {
        "id": "hsk1-u18-family-n03",
        "chapterId": "hsk1-u18-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "热",
          "pinyin": "rè",
          "rawPinyin": "re4",
          "meaningVi": "nóng, nhiệt",
          "hanViet": "Nhiệt",
          "mnemonic": "Tay nắm (执) vật trên lửa (灬) - bị bỏng vì 'nóng' quá → 热.",
          "strokeHint": "Phần trên viết 执 (cầm nắm), rồi bốn chấm lửa (灬) bên dưới, viết từ trái sang phải."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Nhiệt · Ghi nhớ: Tay nắm (执) vật trên lửa (灬) - bị bỏng vì 'nóng' quá → 热. · HSK 1: to warm up",
          "examples": [
            {
              "hanzi": "热",
              "pinyin": "rè",
              "vi": "nóng, nhiệt"
            }
          ]
        }
      },
      {
        "id": "hsk1-u18-family-n04",
        "chapterId": "hsk1-u18-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "人",
          "pinyin": "rén",
          "rawPinyin": "ren2",
          "meaningVi": "người",
          "hanViet": "Nhân",
          "mnemonic": "Một phẩy một mác dựa vào nhau - như hai chân đứng vững → 'người' = 人.",
          "strokeHint": "Viết phẩy (nghiêng trái) trước, rồi mác (nghiêng phải) sau. Đúng 2 nét. Mẹo: chân trái trước, chân phải sau."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Nhân · Ghi nhớ: Một phẩy một mác dựa vào nhau - như hai chân đứng vững → 'người' = 人. · HSK 1: person; people",
          "examples": [
            {
              "hanzi": "人",
              "pinyin": "rén",
              "vi": "người"
            }
          ]
        }
      },
      {
        "id": "hsk1-u18-family-n05",
        "chapterId": "hsk1-u18-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "认识",
          "pinyin": "rèn shi",
          "rawPinyin": "ren4shi5",
          "meaningVi": "biết",
          "hanViet": "Nhận Thức"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Nhận Thức · HSK 1: to know",
          "examples": [
            {
              "hanzi": "认识",
              "pinyin": "rèn shi",
              "vi": "biết"
            }
          ]
        }
      },
      {
        "id": "hsk1-u18-family-n06",
        "chapterId": "hsk1-u18-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "认真",
          "pinyin": "rèn zhēn",
          "rawPinyin": "ren4zhen1",
          "meaningVi": "tận tâm",
          "hanViet": "Nhận Chân"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Nhận Chân · HSK 1: conscientious",
          "examples": [
            {
              "hanzi": "认真",
              "pinyin": "rèn zhēn",
              "vi": "tận tâm"
            }
          ]
        }
      },
      {
        "id": "hsk1-u18-family-n07",
        "chapterId": "hsk1-u18-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "日",
          "pinyin": "Rì",
          "rawPinyin": "Ri4",
          "meaningVi": "ngày",
          "hanViet": "Nhật",
          "mnemonic": "Vòng tròn mặt trời vẽ vuông lại, thêm vạch giữa làm tâm → 'ngày' = 日.",
          "strokeHint": "Viết sổ trái → ngang-gập (trên+phải) → ngang giữa → ngang đáy. Đúng 4 nét. Mẹo: khung trước, vạch giữa, đóng đáy."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Nhật · Ghi nhớ: Vòng tròn mặt trời vẽ vuông lại, thêm vạch giữa làm tâm → 'ngày' = 日. · HSK 1: abbr. for 本, Japan",
          "examples": [
            {
              "hanzi": "日",
              "pinyin": "Rì",
              "vi": "ngày"
            }
          ]
        }
      },
      {
        "id": "hsk1-u18-family-n08",
        "chapterId": "hsk1-u18-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "日期",
          "pinyin": "rì qī",
          "rawPinyin": "ri4qi1",
          "meaningVi": "ngày tháng",
          "hanViet": "Nhật Kỳ"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "日",
              "pinyin": "rì"
            },
            {
              "hanzi": "期",
              "pinyin": "qī"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "rì",
          "answerRaw": "ri4",
          "translationVi": "ngày tháng"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: date",
          "examples": []
        }
      },
      {
        "id": "hsk1-u18-family-n09",
        "chapterId": "hsk1-u18-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "肉",
          "pinyin": "ròu",
          "rawPinyin": "rou4",
          "meaningVi": "thịt",
          "hanViet": "Nhục",
          "mnemonic": "Trong khung (冂) treo hai thớ thịt (giống 人 chồng nhau) → miếng 'thịt' = 肉."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "肉",
              "pinyin": "ròu"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "ròu",
          "answerRaw": "rou4",
          "translationVi": "thịt"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: meat",
          "examples": []
        }
      },
      {
        "id": "hsk1-u18-family-n10",
        "chapterId": "hsk1-u18-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "三",
          "pinyin": "Sān",
          "rawPinyin": "San1",
          "meaningVi": "ba (số 3)",
          "hanViet": "Tam",
          "mnemonic": "Ba vạch ngang song song, đếm vạch là ra số → 'ba' = 三. Cùng một lối với 一 (một vạch) và 二 (hai vạch): số nét chính là con số."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "三",
              "pinyin": "Sān"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "Sān",
          "answerRaw": "San1",
          "translationVi": "ba (số 3)"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname San",
          "examples": []
        }
      },
      {
        "id": "hsk1-u18-family-boss",
        "chapterId": "hsk1-u18-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "去年",
          "pinyin": "qù nián",
          "rawPinyin": "qu4nian2",
          "meaningVi": "năm ngoái",
          "hanViet": "Khứ Niên"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "去年",
              "pinyin": "qù nián",
              "vi": "năm ngoái"
            },
            {
              "hanzi": "热",
              "pinyin": "rè",
              "vi": "nóng, nhiệt"
            },
            {
              "hanzi": "人",
              "pinyin": "rén",
              "vi": "người"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u19-numbers",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 19 · Numbers",
    "mapLabel": "Đơn 19",
    "theme": "mountain",
    "description": "18 từ · 在 — ở / đang",
    "warmupNodeIds": [
      "hsk1-u19-numbers-n00"
    ],
    "bossNodeIds": [
      "hsk1-u19-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u19-numbers-n00",
        "chapterId": "hsk1-u19-numbers",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "少",
          "pinyin": "shǎo",
          "rawPinyin": "shao3",
          "meaningVi": "ít",
          "hanViet": "Thiểu"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "shǎo",
            "hanzi": "少",
            "rawPinyin": "shao3",
            "meaningVi": "ít",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "shí",
            "hanzi": "十",
            "rawPinyin": "shi2",
            "meaningVi": "mười",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "shì",
            "hanzi": "事",
            "rawPinyin": "shi4",
            "meaningVi": "việc, sự việc",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "shì",
            "hanzi": "试",
            "rawPinyin": "shi4",
            "meaningVi": "thử, kiểm tra",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "少",
              "pinyin": "shǎo",
              "vi": "ít"
            },
            {
              "hanzi": "十",
              "pinyin": "shí",
              "vi": "mười"
            },
            {
              "hanzi": "事",
              "pinyin": "shì",
              "vi": "việc, sự việc"
            }
          ]
        }
      },
      {
        "id": "hsk1-u19-numbers-n02",
        "chapterId": "hsk1-u19-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "上网",
          "pinyin": "shàng wǎng",
          "rawPinyin": "shang4wang3",
          "meaningVi": "lên mạng",
          "hanViet": "Thượng Võng"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Thượng Võng · HSK 1: to go online",
          "examples": [
            {
              "hanzi": "上网",
              "pinyin": "shàng wǎng",
              "vi": "lên mạng"
            }
          ]
        }
      },
      {
        "id": "hsk1-u19-numbers-n03",
        "chapterId": "hsk1-u19-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "上午",
          "pinyin": "shàng wǔ",
          "rawPinyin": "shang4wu3",
          "meaningVi": "buổi sáng",
          "hanViet": "Thượng Ngọ"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Thượng Ngọ · HSK 1: morning",
          "examples": [
            {
              "hanzi": "上午",
              "pinyin": "shàng wǔ",
              "vi": "buổi sáng"
            }
          ]
        }
      },
      {
        "id": "hsk1-u19-numbers-n04",
        "chapterId": "hsk1-u19-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "上学",
          "pinyin": "shàng xué",
          "rawPinyin": "shang4xue2",
          "meaningVi": "đi học",
          "hanViet": "Thượng Học"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Thượng Học · HSK 1: to go to school",
          "examples": [
            {
              "hanzi": "上学",
              "pinyin": "shàng xué",
              "vi": "đi học"
            }
          ]
        }
      },
      {
        "id": "hsk1-u19-numbers-n05",
        "chapterId": "hsk1-u19-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "少",
          "pinyin": "shǎo",
          "rawPinyin": "shao3",
          "meaningVi": "ít",
          "hanViet": "Thiểu",
          "mnemonic": "Lấy cái nhỏ (小) gạt bớt thêm một nét (丿) → còn lại 'ít' = 少.",
          "strokeHint": "Viết sổ ở giữa → chấm trái → chấm phải (như 小), rồi phẩy dài kéo xuống. Đúng 4 nét. Mẹo: nhỏ rồi gạt bớt cho ít."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Thiểu · Ghi nhớ: Lấy cái nhỏ (小) gạt bớt thêm một nét (丿) → còn lại 'ít' = 少. · HSK 1: few",
          "examples": [
            {
              "hanzi": "少",
              "pinyin": "shǎo",
              "vi": "ít"
            }
          ]
        }
      },
      {
        "id": "hsk1-u19-numbers-n06",
        "chapterId": "hsk1-u19-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "身上",
          "pinyin": "shēn shang",
          "rawPinyin": "shen1shang5",
          "meaningVi": "ở trên",
          "hanViet": "Thân Thượng"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Thân Thượng · HSK 1: on the body",
          "examples": [
            {
              "hanzi": "身上",
              "pinyin": "shēn shang",
              "vi": "ở trên"
            }
          ]
        }
      },
      {
        "id": "hsk1-u19-numbers-n07",
        "chapterId": "hsk1-u19-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "身体",
          "pinyin": "shēn tǐ",
          "rawPinyin": "shen1ti3",
          "meaningVi": "cơ thể",
          "hanViet": "Thân Thể"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Thân Thể · HSK 1: the body",
          "examples": [
            {
              "hanzi": "身体",
              "pinyin": "shēn tǐ",
              "vi": "cơ thể"
            }
          ]
        }
      },
      {
        "id": "hsk1-u19-numbers-n08",
        "chapterId": "hsk1-u19-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "什么",
          "pinyin": "shén me",
          "rawPinyin": "shen2me5",
          "meaningVi": "gì?",
          "hanViet": "Thập Ma"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "什",
              "pinyin": "shén"
            },
            {
              "hanzi": "么",
              "pinyin": "me"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "shén",
          "answerRaw": "shen2",
          "translationVi": "gì?"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: what?",
          "examples": []
        }
      },
      {
        "id": "hsk1-u19-numbers-n09",
        "chapterId": "hsk1-u19-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "生病",
          "pinyin": "shēng bìng",
          "rawPinyin": "sheng1bing4",
          "meaningVi": "bị ốm",
          "hanViet": "Sinh Bệnh"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "生",
              "pinyin": "shēng"
            },
            {
              "hanzi": "病",
              "pinyin": "bìng"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "shēng",
          "answerRaw": "sheng1",
          "translationVi": "bị ốm"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: to fall ill",
          "examples": []
        }
      },
      {
        "id": "hsk1-u19-numbers-n10",
        "chapterId": "hsk1-u19-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "生气",
          "pinyin": "shēng qì",
          "rawPinyin": "sheng1qi4",
          "meaningVi": "nổi giận",
          "hanViet": "Sinh Khí"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "生",
              "pinyin": "shēng"
            },
            {
              "hanzi": "气",
              "pinyin": "qì"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "shēng",
          "answerRaw": "sheng1",
          "translationVi": "nổi giận"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: to get angry",
          "examples": []
        }
      },
      {
        "id": "hsk1-u19-numbers-boss",
        "chapterId": "hsk1-u19-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "上网",
          "pinyin": "shàng wǎng",
          "rawPinyin": "shang4wang3",
          "meaningVi": "lên mạng",
          "hanViet": "Thượng Võng"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "上网",
              "pinyin": "shàng wǎng",
              "vi": "lên mạng"
            },
            {
              "hanzi": "上午",
              "pinyin": "shàng wǔ",
              "vi": "buổi sáng"
            },
            {
              "hanzi": "上学",
              "pinyin": "shàng xué",
              "vi": "đi học"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u20-numbers",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 20 · Numbers",
    "mapLabel": "Đơn 20",
    "theme": "city",
    "description": "18 từ · 了 (hoàn thành)",
    "warmupNodeIds": [
      "hsk1-u20-numbers-n00"
    ],
    "bossNodeIds": [
      "hsk1-u20-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u20-numbers-n00",
        "chapterId": "hsk1-u20-numbers",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "书",
          "pinyin": "Shū",
          "rawPinyin": "Shu1",
          "meaningVi": "sách, viết",
          "hanViet": "Thư"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "Shū",
            "hanzi": "书",
            "rawPinyin": "Shu1",
            "meaningVi": "sách, viết",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "shù",
            "hanzi": "树",
            "rawPinyin": "shu4",
            "meaningVi": "cây, cây cối",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "shéi",
            "hanzi": "谁",
            "rawPinyin": "shei2",
            "meaningVi": "ai (nghi vấn)",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "Shuǐ",
            "hanzi": "水",
            "rawPinyin": "Shui3",
            "meaningVi": "nước",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "书",
              "pinyin": "Shū",
              "vi": "sách, viết"
            },
            {
              "hanzi": "树",
              "pinyin": "shù",
              "vi": "cây, cây cối"
            },
            {
              "hanzi": "谁",
              "pinyin": "shéi",
              "vi": "ai (nghi vấn)"
            }
          ]
        }
      },
      {
        "id": "hsk1-u20-numbers-n02",
        "chapterId": "hsk1-u20-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "手机",
          "pinyin": "shǒu jī",
          "rawPinyin": "shou3ji1",
          "meaningVi": "điện thoại di động",
          "hanViet": "Thủ Cơ"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Thủ Cơ · HSK 1: cell phone",
          "examples": [
            {
              "hanzi": "手机",
              "pinyin": "shǒu jī",
              "vi": "điện thoại di động"
            }
          ]
        }
      },
      {
        "id": "hsk1-u20-numbers-n03",
        "chapterId": "hsk1-u20-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "书",
          "pinyin": "Shū",
          "rawPinyin": "Shu1",
          "meaningVi": "sách, viết",
          "hanViet": "Thư",
          "mnemonic": "Cây bút (丨) lia một nét cong (乛) thêm chấm → trang 'sách' viết ra = 书.",
          "strokeHint": "Viết ngang-gập-móc, rồi nét sổ xuyên, nét ngang, cuối là chấm. Đúng 4 nét. Mẹo: bút lia, một chấm."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Thư · Ghi nhớ: Cây bút (丨) lia một nét cong (乛) thêm chấm → trang 'sách' viết ra = 书. · HSK 1: abbr. for 书经",
          "examples": [
            {
              "hanzi": "书",
              "pinyin": "Shū",
              "vi": "sách, viết"
            }
          ]
        }
      },
      {
        "id": "hsk1-u20-numbers-n04",
        "chapterId": "hsk1-u20-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "书包",
          "pinyin": "shū bāo",
          "rawPinyin": "shu1bao1",
          "meaningVi": "cặp sách",
          "hanViet": "Thư Bao"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Thư Bao · HSK 1: schoolbag",
          "examples": [
            {
              "hanzi": "书包",
              "pinyin": "shū bāo",
              "vi": "cặp sách"
            }
          ]
        }
      },
      {
        "id": "hsk1-u20-numbers-n05",
        "chapterId": "hsk1-u20-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "书店",
          "pinyin": "shū diàn",
          "rawPinyin": "shu1dian4",
          "meaningVi": "nhà sách",
          "hanViet": "Thư Điếm"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Thư Điếm · HSK 1: bookstore",
          "examples": [
            {
              "hanzi": "书店",
              "pinyin": "shū diàn",
              "vi": "nhà sách"
            }
          ]
        }
      },
      {
        "id": "hsk1-u20-numbers-n06",
        "chapterId": "hsk1-u20-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "树",
          "pinyin": "shù",
          "rawPinyin": "shu4",
          "meaningVi": "cây, cây cối",
          "hanViet": "Thụ",
          "mnemonic": "Cây gỗ (木) do bàn tay (对/寸) trồng ngay ngắn → 'cây xanh' = 树.",
          "strokeHint": "Viết 木 bên trái, rồi 又 (giữa) và 寸 (phải). Mẹo: thân cây - tay trồng - đo cho thẳng."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Thụ · Ghi nhớ: Cây gỗ (木) do bàn tay (对/寸) trồng ngay ngắn → 'cây xanh' = 树. · HSK 1: tree",
          "examples": [
            {
              "hanzi": "树",
              "pinyin": "shù",
              "vi": "cây, cây cối"
            }
          ]
        }
      },
      {
        "id": "hsk1-u20-numbers-n07",
        "chapterId": "hsk1-u20-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "谁",
          "pinyin": "shéi",
          "rawPinyin": "shei2",
          "meaningVi": "ai (nghi vấn)",
          "hanViet": "Thuỳ",
          "mnemonic": "Cất lời (讠) hỏi xem con chim (隹) ấy là của 'ai' → 谁.",
          "strokeHint": "Viết 讠 bên trái (chấm → ngang-gập-hất), rồi 隹 bên phải (phẩy → sổ → bốn ngang xen sổ). Mẹo: hỏi xem chim của ai."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Thuỳ · Ghi nhớ: Cất lời (讠) hỏi xem con chim (隹) ấy là của 'ai' → 谁. · HSK 1: who",
          "examples": [
            {
              "hanzi": "谁",
              "pinyin": "shéi",
              "vi": "ai (nghi vấn)"
            }
          ]
        }
      },
      {
        "id": "hsk1-u20-numbers-n08",
        "chapterId": "hsk1-u20-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "水",
          "pinyin": "Shuǐ",
          "rawPinyin": "Shui3",
          "meaningVi": "nước",
          "hanViet": "Thuỷ",
          "mnemonic": "Dòng nước giữa chảy thẳng, hai bên sóng vỗ → nước = 水."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "水",
              "pinyin": "Shuǐ"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "Shuǐ",
          "answerRaw": "Shui3",
          "translationVi": "nước"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Shui",
          "examples": []
        }
      },
      {
        "id": "hsk1-u20-numbers-n09",
        "chapterId": "hsk1-u20-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "水果",
          "pinyin": "shuǐ guǒ",
          "rawPinyin": "shui3guo3",
          "meaningVi": "trái cây",
          "hanViet": "Thuỷ Quả"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "水",
              "pinyin": "shuǐ"
            },
            {
              "hanzi": "果",
              "pinyin": "guǒ"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "shuǐ",
          "answerRaw": "shui3",
          "translationVi": "trái cây"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: fruit",
          "examples": []
        }
      },
      {
        "id": "hsk1-u20-numbers-n10",
        "chapterId": "hsk1-u20-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "睡",
          "pinyin": "shuì",
          "rawPinyin": "shui4",
          "meaningVi": "ngủ",
          "hanViet": "Thuỵ",
          "mnemonic": "Con mắt (目) mí buông rủ xuống (垂) → díp lại 'ngủ' = 睡."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "睡",
              "pinyin": "shuì"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "shuì",
          "answerRaw": "shui4",
          "translationVi": "ngủ"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: to sleep",
          "examples": []
        }
      },
      {
        "id": "hsk1-u20-numbers-boss",
        "chapterId": "hsk1-u20-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "手机",
          "pinyin": "shǒu jī",
          "rawPinyin": "shou3ji1",
          "meaningVi": "điện thoại di động",
          "hanViet": "Thủ Cơ"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "手机",
              "pinyin": "shǒu jī",
              "vi": "điện thoại di động"
            },
            {
              "hanzi": "书",
              "pinyin": "Shū",
              "vi": "sách, viết"
            },
            {
              "hanzi": "书包",
              "pinyin": "shū bāo",
              "vi": "cặp sách"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u21-food",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 21 · Food",
    "mapLabel": "Đơn 21",
    "theme": "bamboo",
    "description": "18 từ · Câu với 是 (thì là)",
    "warmupNodeIds": [
      "hsk1-u21-food-n00"
    ],
    "bossNodeIds": [
      "hsk1-u21-food-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u21-food-n00",
        "chapterId": "hsk1-u21-food",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "太",
          "pinyin": "tài",
          "rawPinyin": "tai4",
          "meaningVi": "quá, rất",
          "hanViet": "Thái"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "tài",
            "hanzi": "太",
            "rawPinyin": "tai4",
            "meaningVi": "quá, rất",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "tiān",
            "hanzi": "天",
            "rawPinyin": "tian1",
            "meaningVi": "trời, bầu trời",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "yǐn",
            "hanzi": "听",
            "rawPinyin": "yin3",
            "meaningVi": "nghe",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "wài",
            "hanzi": "外",
            "rawPinyin": "wai4",
            "meaningVi": "ngoài, bên ngoài",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "太",
              "pinyin": "tài",
              "vi": "quá, rất"
            },
            {
              "hanzi": "天",
              "pinyin": "tiān",
              "vi": "trời, bầu trời"
            },
            {
              "hanzi": "听",
              "pinyin": "yǐn",
              "vi": "nghe"
            }
          ]
        }
      },
      {
        "id": "hsk1-u21-food-n02",
        "chapterId": "hsk1-u21-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "她们",
          "pinyin": "tā men",
          "rawPinyin": "ta1men5",
          "meaningVi": "họ",
          "hanViet": "Tha Môn"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Tha Môn · HSK 1: they",
          "examples": [
            {
              "hanzi": "她们",
              "pinyin": "tā men",
              "vi": "họ"
            }
          ]
        }
      },
      {
        "id": "hsk1-u21-food-n03",
        "chapterId": "hsk1-u21-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "太",
          "pinyin": "tài",
          "rawPinyin": "tai4",
          "meaningVi": "quá, rất",
          "hanViet": "Thái",
          "mnemonic": "Chữ 大 (to) thêm một chấm (丶) → to đến mức 'quá' = 太.",
          "strokeHint": "Viết 大 trước (ngang → phẩy → mác), rồi thêm chấm (丶) dưới phần phẩy-mác. Mẹo: to rồi, chấm thêm cho quá to."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Thái · Ghi nhớ: Chữ 大 (to) thêm một chấm (丶) → to đến mức 'quá' = 太. · HSK 1: highest",
          "examples": [
            {
              "hanzi": "太",
              "pinyin": "tài",
              "vi": "quá, rất"
            }
          ]
        }
      },
      {
        "id": "hsk1-u21-food-n04",
        "chapterId": "hsk1-u21-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "天",
          "pinyin": "tiān",
          "rawPinyin": "tian1",
          "meaningVi": "trời, bầu trời",
          "hanViet": "Thiên",
          "mnemonic": "Người to lớn (大) đội thêm một vạch (一) trên đầu - cái gì cao hơn cả người? 'Bầu trời' = 天.",
          "strokeHint": "Hai ngang trước (ngang ngắn trên → ngang dài dưới), rồi phẩy → mác như chữ 大. Mẹo: trời có hai tầng vạch, người đứng dưới."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Thiên · Ghi nhớ: Người to lớn (大) đội thêm một vạch (一) trên đầu - cái gì cao hơn cả người? 'Bầu trời' = 天. · HSK 1: day",
          "examples": [
            {
              "hanzi": "天",
              "pinyin": "tiān",
              "vi": "trời, bầu trời"
            }
          ]
        }
      },
      {
        "id": "hsk1-u21-food-n05",
        "chapterId": "hsk1-u21-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "天气",
          "pinyin": "tiān qì",
          "rawPinyin": "tian1qi4",
          "meaningVi": "thời tiết",
          "hanViet": "Thiên Khí"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Thiên Khí · HSK 1: weather",
          "examples": [
            {
              "hanzi": "天气",
              "pinyin": "tiān qì",
              "vi": "thời tiết"
            }
          ]
        }
      },
      {
        "id": "hsk1-u21-food-n06",
        "chapterId": "hsk1-u21-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "听",
          "pinyin": "yǐn",
          "rawPinyin": "yin3",
          "meaningVi": "nghe",
          "hanViet": "Thính",
          "mnemonic": "Lời từ miệng (口) phát ra, sắc như rìu (斤) khắc vào tai → 'nghe' rõ = 听.",
          "strokeHint": "Viết 口 bên trái (3 nét), rồi 斤 bên phải (phẩy → phẩy → ngang → sổ). Mẹo: miệng nói, rìu khắc vào tai."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Thính · Ghi nhớ: Lời từ miệng (口) phát ra, sắc như rìu (斤) khắc vào tai → 'nghe' rõ = 听. · HSK 1: smile (archaic)",
          "examples": [
            {
              "hanzi": "听",
              "pinyin": "yǐn",
              "vi": "nghe"
            }
          ]
        }
      },
      {
        "id": "hsk1-u21-food-n07",
        "chapterId": "hsk1-u21-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "听到",
          "pinyin": "tīng dào",
          "rawPinyin": "ting1dao4",
          "meaningVi": "nghe thấy",
          "hanViet": "Thính Đáo"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Thính Đáo · HSK 1: to hear",
          "examples": [
            {
              "hanzi": "听到",
              "pinyin": "tīng dào",
              "vi": "nghe thấy"
            }
          ]
        }
      },
      {
        "id": "hsk1-u21-food-n08",
        "chapterId": "hsk1-u21-food",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "听见",
          "pinyin": "tīng jiàn",
          "rawPinyin": "ting1jian4",
          "meaningVi": "nghe thấy",
          "hanViet": "Thính Kiến"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "听",
              "pinyin": "tīng"
            },
            {
              "hanzi": "见",
              "pinyin": "jiàn"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "tīng",
          "answerRaw": "ting1",
          "translationVi": "nghe thấy"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: to hear",
          "examples": []
        }
      },
      {
        "id": "hsk1-u21-food-n09",
        "chapterId": "hsk1-u21-food",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "听写",
          "pinyin": "tīng xiě",
          "rawPinyin": "ting1xie3",
          "meaningVi": "viết chính tả",
          "hanViet": "Thính Tả"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "听",
              "pinyin": "tīng"
            },
            {
              "hanzi": "写",
              "pinyin": "xiě"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "tīng",
          "answerRaw": "ting1",
          "translationVi": "viết chính tả"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: (of a pupil) to write down (in a dictation exercise)",
          "examples": []
        }
      },
      {
        "id": "hsk1-u21-food-n10",
        "chapterId": "hsk1-u21-food",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "同学",
          "pinyin": "tóng xué",
          "rawPinyin": "tong2xue2",
          "meaningVi": "học cùng trường",
          "hanViet": "Đồng Học"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "同",
              "pinyin": "tóng"
            },
            {
              "hanzi": "学",
              "pinyin": "xué"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "tóng",
          "answerRaw": "tong2",
          "translationVi": "học cùng trường"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: to study at the same school",
          "examples": []
        }
      },
      {
        "id": "hsk1-u21-food-boss",
        "chapterId": "hsk1-u21-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "她们",
          "pinyin": "tā men",
          "rawPinyin": "ta1men5",
          "meaningVi": "họ",
          "hanViet": "Tha Môn"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "她们",
              "pinyin": "tā men",
              "vi": "họ"
            },
            {
              "hanzi": "太",
              "pinyin": "tài",
              "vi": "quá, rất"
            },
            {
              "hanzi": "天",
              "pinyin": "tiān",
              "vi": "trời, bầu trời"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u22-numbers",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 22 · Numbers",
    "mapLabel": "Đơn 22",
    "theme": "library",
    "description": "18 từ · Câu hỏi với 吗",
    "warmupNodeIds": [
      "hsk1-u22-numbers-n00"
    ],
    "bossNodeIds": [
      "hsk1-u22-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u22-numbers-n00",
        "chapterId": "hsk1-u22-numbers",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "忘",
          "pinyin": "wàng",
          "rawPinyin": "wang4",
          "meaningVi": "quên",
          "hanViet": "Vong"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "wàng",
            "hanzi": "忘",
            "rawPinyin": "wang4",
            "meaningVi": "quên",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "wèn",
            "hanzi": "问",
            "rawPinyin": "wen4",
            "meaningVi": "hỏi, hỏi han",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "wǒ",
            "hanzi": "我",
            "rawPinyin": "wo3",
            "meaningVi": "tôi",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "wǔ",
            "hanzi": "五",
            "rawPinyin": "wu3",
            "meaningVi": "năm, số 5",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "忘",
              "pinyin": "wàng",
              "vi": "quên"
            },
            {
              "hanzi": "问",
              "pinyin": "wèn",
              "vi": "hỏi, hỏi han"
            },
            {
              "hanzi": "我",
              "pinyin": "wǒ",
              "vi": "tôi"
            }
          ]
        }
      },
      {
        "id": "hsk1-u22-numbers-n02",
        "chapterId": "hsk1-u22-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "网上",
          "pinyin": "wǎng shàng",
          "rawPinyin": "wang3shang4",
          "meaningVi": "trực tuyến",
          "hanViet": "Võng Thượng"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Võng Thượng · HSK 1: online",
          "examples": [
            {
              "hanzi": "网上",
              "pinyin": "wǎng shàng",
              "vi": "trực tuyến"
            }
          ]
        }
      },
      {
        "id": "hsk1-u22-numbers-n03",
        "chapterId": "hsk1-u22-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "网友",
          "pinyin": "wǎng yǒu",
          "rawPinyin": "wang3you3",
          "meaningVi": "bạn online",
          "hanViet": "Võng Hữu"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Võng Hữu · HSK 1: online friend",
          "examples": [
            {
              "hanzi": "网友",
              "pinyin": "wǎng yǒu",
              "vi": "bạn online"
            }
          ]
        }
      },
      {
        "id": "hsk1-u22-numbers-n04",
        "chapterId": "hsk1-u22-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "忘",
          "pinyin": "wàng",
          "rawPinyin": "wang4",
          "meaningVi": "quên",
          "hanViet": "Vong",
          "mnemonic": "Điều mất (亡) khỏi trái tim (心) → 'quên' = 忘.",
          "strokeHint": "Viết 亡 trên trước (chấm → ngang → nét gập), rồi 心 dưới (nét móc → ba chấm). Mẹo: mất trên, lòng dưới."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Vong · Ghi nhớ: Điều mất (亡) khỏi trái tim (心) → 'quên' = 忘. · HSK 1: to forget",
          "examples": [
            {
              "hanzi": "忘",
              "pinyin": "wàng",
              "vi": "quên"
            }
          ]
        }
      },
      {
        "id": "hsk1-u22-numbers-n05",
        "chapterId": "hsk1-u22-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "忘记",
          "pinyin": "wàng jì",
          "rawPinyin": "wang4ji4",
          "meaningVi": "quên",
          "hanViet": "Vong Ký"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Vong Ký · HSK 1: to forget",
          "examples": [
            {
              "hanzi": "忘记",
              "pinyin": "wàng jì",
              "vi": "quên"
            }
          ]
        }
      },
      {
        "id": "hsk1-u22-numbers-n06",
        "chapterId": "hsk1-u22-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "问",
          "pinyin": "wèn",
          "rawPinyin": "wen4",
          "meaningVi": "hỏi, hỏi han",
          "hanViet": "Vấn",
          "mnemonic": "Ghé miệng (口) vào trước cánh cửa (门) gọi to để 'hỏi' người trong nhà → 问.",
          "strokeHint": "Viết khung 门 (giản thể) trước, rồi 口 đặt bên trong. Mẹo: cửa bao ngoài, miệng hỏi ở trong."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Vấn · Ghi nhớ: Ghé miệng (口) vào trước cánh cửa (门) gọi to để 'hỏi' người trong nhà → 问. · HSK 1: to ask; to inquire",
          "examples": [
            {
              "hanzi": "问",
              "pinyin": "wèn",
              "vi": "hỏi, hỏi han"
            }
          ]
        }
      },
      {
        "id": "hsk1-u22-numbers-n07",
        "chapterId": "hsk1-u22-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "我",
          "pinyin": "wǒ",
          "rawPinyin": "wo3",
          "meaningVi": "tôi",
          "hanViet": "Ngã",
          "mnemonic": "Tay (扌) nắm cây giáo (戈) giữ lấy bản thân → 'tôi' = 我.",
          "strokeHint": "Viết bên trái trước (phẩy → ngang → sổ-móc), rồi 戈 bên phải: ngang → nghiêng → móc-cong → phẩy → chấm. Mẹo: tay trước, giáo sau."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Ngã · Ghi nhớ: Tay (扌) nắm cây giáo (戈) giữ lấy bản thân → 'tôi' = 我. · HSK 1: I; me; my",
          "examples": [
            {
              "hanzi": "我",
              "pinyin": "wǒ",
              "vi": "tôi"
            }
          ]
        }
      },
      {
        "id": "hsk1-u22-numbers-n08",
        "chapterId": "hsk1-u22-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "我们",
          "pinyin": "wǒ men",
          "rawPinyin": "wo3men5",
          "meaningVi": "chúng tôi",
          "hanViet": "Ngã Môn"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "我",
              "pinyin": "wǒ"
            },
            {
              "hanzi": "们",
              "pinyin": "men"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "wǒ",
          "answerRaw": "wo3",
          "translationVi": "chúng tôi"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: we",
          "examples": []
        }
      },
      {
        "id": "hsk1-u22-numbers-n09",
        "chapterId": "hsk1-u22-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "五",
          "pinyin": "wǔ",
          "rawPinyin": "wu3",
          "meaningVi": "năm, số 5",
          "hanViet": "Ngũ",
          "mnemonic": "Giữa trời và đất (二) đan một nét gập chéo → con số 'năm' = 五."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "五",
              "pinyin": "wǔ"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "wǔ",
          "answerRaw": "wu3",
          "translationVi": "năm, số 5"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: five",
          "examples": []
        }
      },
      {
        "id": "hsk1-u22-numbers-n10",
        "chapterId": "hsk1-u22-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "午饭",
          "pinyin": "wǔ fàn",
          "rawPinyin": "wu3fan4",
          "meaningVi": "bữa trưa",
          "hanViet": "Ngọ Phạn"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "午",
              "pinyin": "wǔ"
            },
            {
              "hanzi": "饭",
              "pinyin": "fàn"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "wǔ",
          "answerRaw": "wu3",
          "translationVi": "bữa trưa"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: lunch",
          "examples": []
        }
      },
      {
        "id": "hsk1-u22-numbers-boss",
        "chapterId": "hsk1-u22-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "网上",
          "pinyin": "wǎng shàng",
          "rawPinyin": "wang3shang4",
          "meaningVi": "trực tuyến",
          "hanViet": "Võng Thượng"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "网上",
              "pinyin": "wǎng shàng",
              "vi": "trực tuyến"
            },
            {
              "hanzi": "网友",
              "pinyin": "wǎng yǒu",
              "vi": "bạn online"
            },
            {
              "hanzi": "忘",
              "pinyin": "wàng",
              "vi": "quên"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u23-food",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 23 · Food",
    "mapLabel": "Đơn 23",
    "theme": "mountain",
    "description": "18 từ · Phủ định 不",
    "warmupNodeIds": [
      "hsk1-u23-food-n00"
    ],
    "bossNodeIds": [
      "hsk1-u23-food-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u23-food-n00",
        "chapterId": "hsk1-u23-food",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "先",
          "pinyin": "xiān",
          "rawPinyin": "xian1",
          "meaningVi": "trước, đầu tiên",
          "hanViet": "Tiên"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "xiān",
            "hanzi": "先",
            "rawPinyin": "xian1",
            "meaningVi": "trước, đầu tiên",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "xiǎng",
            "hanzi": "想",
            "rawPinyin": "xiang3",
            "meaningVi": "muốn, nghĩ, nhớ",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "xiǎo",
            "hanzi": "小",
            "rawPinyin": "xiao3",
            "meaningVi": "nhỏ",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "xiào",
            "hanzi": "笑",
            "rawPinyin": "xiao4",
            "meaningVi": "già, cũ",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "先",
              "pinyin": "xiān",
              "vi": "trước, đầu tiên"
            },
            {
              "hanzi": "想",
              "pinyin": "xiǎng",
              "vi": "muốn, nghĩ, nhớ"
            },
            {
              "hanzi": "小",
              "pinyin": "xiǎo",
              "vi": "nhỏ"
            }
          ]
        }
      },
      {
        "id": "hsk1-u23-food-n02",
        "chapterId": "hsk1-u23-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "下次",
          "pinyin": "xià cì",
          "rawPinyin": "xia4ci4",
          "meaningVi": "lần tới",
          "hanViet": "Hạ Thứ"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Hạ Thứ · HSK 1: next time",
          "examples": [
            {
              "hanzi": "下次",
              "pinyin": "xià cì",
              "vi": "lần tới"
            }
          ]
        }
      },
      {
        "id": "hsk1-u23-food-n03",
        "chapterId": "hsk1-u23-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "下课",
          "pinyin": "xià kè",
          "rawPinyin": "xia4ke4",
          "meaningVi": "tan học",
          "hanViet": "Hạ Khoá"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Hạ Khoá · HSK 1: to finish class",
          "examples": [
            {
              "hanzi": "下课",
              "pinyin": "xià kè",
              "vi": "tan học"
            }
          ]
        }
      },
      {
        "id": "hsk1-u23-food-n04",
        "chapterId": "hsk1-u23-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "下午",
          "pinyin": "xià wǔ",
          "rawPinyin": "xia4wu3",
          "meaningVi": "buổi chiều",
          "hanViet": "Hạ Ngọ"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Hạ Ngọ · HSK 1: afternoon",
          "examples": [
            {
              "hanzi": "下午",
              "pinyin": "xià wǔ",
              "vi": "buổi chiều"
            }
          ]
        }
      },
      {
        "id": "hsk1-u23-food-n05",
        "chapterId": "hsk1-u23-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "下雨",
          "pinyin": "xià yǔ",
          "rawPinyin": "xia4yu3",
          "meaningVi": "trời mưa",
          "hanViet": "Hạ Vũ"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Hạ Vũ · HSK 1: to rain",
          "examples": [
            {
              "hanzi": "下雨",
              "pinyin": "xià yǔ",
              "vi": "trời mưa"
            }
          ]
        }
      },
      {
        "id": "hsk1-u23-food-n06",
        "chapterId": "hsk1-u23-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "先",
          "pinyin": "xiān",
          "rawPinyin": "xian1",
          "meaningVi": "trước, đầu tiên",
          "hanViet": "Tiên",
          "mnemonic": "Bàn chân người (儿) đặt lên gò đất nhú mầm (土) bước ra → kẻ đi 'trước' = 先.",
          "strokeHint": "Viết phần trên trước (phẩy → ngang → ngang → sổ), rồi 儿 dưới (phẩy → nét hất). Mẹo: mầm vươn lên, chân bước tới trước."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Tiên · Ghi nhớ: Bàn chân người (儿) đặt lên gò đất nhú mầm (土) bước ra → kẻ đi 'trước' = 先. · HSK 1: early",
          "examples": [
            {
              "hanzi": "先",
              "pinyin": "xiān",
              "vi": "trước, đầu tiên"
            }
          ]
        }
      },
      {
        "id": "hsk1-u23-food-n07",
        "chapterId": "hsk1-u23-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "先生",
          "pinyin": "xiān sheng",
          "rawPinyin": "xian1sheng5",
          "meaningVi": "giáo viên",
          "hanViet": "Tiên Sinh"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Tiên Sinh · HSK 1: teacher",
          "examples": [
            {
              "hanzi": "先生",
              "pinyin": "xiān sheng",
              "vi": "giáo viên"
            }
          ]
        }
      },
      {
        "id": "hsk1-u23-food-n08",
        "chapterId": "hsk1-u23-food",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "现在",
          "pinyin": "xiàn zài",
          "rawPinyin": "xian4zai4",
          "meaningVi": "bây giờ",
          "hanViet": "Hiện Tại"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "现",
              "pinyin": "xiàn"
            },
            {
              "hanzi": "在",
              "pinyin": "zài"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "xiàn",
          "answerRaw": "xian4",
          "translationVi": "bây giờ"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: now",
          "examples": []
        }
      },
      {
        "id": "hsk1-u23-food-n09",
        "chapterId": "hsk1-u23-food",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "想",
          "pinyin": "xiǎng",
          "rawPinyin": "xiang3",
          "meaningVi": "muốn, nghĩ, nhớ",
          "hanViet": "Tưởng",
          "mnemonic": "Mắt ngắm cây (相) xong khắc vào trái tim (心) → 'nghĩ tới, muốn' = 想."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "想",
              "pinyin": "xiǎng"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "xiǎng",
          "answerRaw": "xiang3",
          "translationVi": "muốn, nghĩ, nhớ"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: to think (about)",
          "examples": []
        }
      },
      {
        "id": "hsk1-u23-food-n10",
        "chapterId": "hsk1-u23-food",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "小",
          "pinyin": "xiǎo",
          "rawPinyin": "xiao3",
          "meaningVi": "nhỏ",
          "hanViet": "Tiểu",
          "mnemonic": "Một nét móc ở giữa, hai chấm tí xíu hai bên → vật 'nhỏ bé' = 小."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "小",
              "pinyin": "xiǎo"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "xiǎo",
          "answerRaw": "xiao3",
          "translationVi": "nhỏ"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: small",
          "examples": []
        }
      },
      {
        "id": "hsk1-u23-food-boss",
        "chapterId": "hsk1-u23-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "下次",
          "pinyin": "xià cì",
          "rawPinyin": "xia4ci4",
          "meaningVi": "lần tới",
          "hanViet": "Hạ Thứ"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "下次",
              "pinyin": "xià cì",
              "vi": "lần tới"
            },
            {
              "hanzi": "下课",
              "pinyin": "xià kè",
              "vi": "tan học"
            },
            {
              "hanzi": "下午",
              "pinyin": "xià wǔ",
              "vi": "buổi chiều"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u24-numbers",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 24 · Numbers",
    "mapLabel": "Đơn 24",
    "theme": "city",
    "description": "18 từ · 很 + tính từ",
    "warmupNodeIds": [
      "hsk1-u24-numbers-n00"
    ],
    "bossNodeIds": [
      "hsk1-u24-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u24-numbers-n00",
        "chapterId": "hsk1-u24-numbers",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "新",
          "pinyin": "Xīn",
          "rawPinyin": "Xin1",
          "meaningVi": "mới, mới mẻ",
          "hanViet": "Tân"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "Xīn",
            "hanzi": "新",
            "rawPinyin": "Xin1",
            "meaningVi": "mới, mới mẻ",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "háng",
            "hanzi": "行",
            "rawPinyin": "hang2",
            "meaningVi": "đi, được; thực hành",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "xué",
            "hanzi": "学",
            "rawPinyin": "xue2",
            "meaningVi": "học",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "yāo",
            "hanzi": "要",
            "rawPinyin": "yao1",
            "meaningVi": "cần, muốn",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "新",
              "pinyin": "Xīn",
              "vi": "mới, mới mẻ"
            },
            {
              "hanzi": "行",
              "pinyin": "háng",
              "vi": "đi, được; thực hành"
            },
            {
              "hanzi": "学",
              "pinyin": "xué",
              "vi": "học"
            }
          ]
        }
      },
      {
        "id": "hsk1-u24-numbers-n02",
        "chapterId": "hsk1-u24-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "新",
          "pinyin": "Xīn",
          "rawPinyin": "Xin1",
          "meaningVi": "mới, mới mẻ",
          "hanViet": "Tân",
          "mnemonic": "Lấy rìu (斤) đốn cây đứng (立 + 木) lấy gỗ tươi → đồ vừa làm còn 'mới' = 新.",
          "strokeHint": "Viết phần trái 立 trên 木 (gồm 亲) trước, rồi 斤 bên phải. Mẹo: cây mới đốn bên trái, rìu bên phải."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Tân · Ghi nhớ: Lấy rìu (斤) đốn cây đứng (立 + 木) lấy gỗ tươi → đồ vừa làm còn 'mới' = 新. · HSK 1: abbr. for Xinjiang 疆 or Singapore 坡",
          "examples": [
            {
              "hanzi": "新",
              "pinyin": "Xīn",
              "vi": "mới, mới mẻ"
            }
          ]
        }
      },
      {
        "id": "hsk1-u24-numbers-n03",
        "chapterId": "hsk1-u24-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "新年",
          "pinyin": "xīn nián",
          "rawPinyin": "xin1nian2",
          "meaningVi": "mới",
          "hanViet": "Tân Niên"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Tân Niên · HSK 1: New Year",
          "examples": [
            {
              "hanzi": "新年",
              "pinyin": "xīn nián",
              "vi": "mới"
            }
          ]
        }
      },
      {
        "id": "hsk1-u24-numbers-n04",
        "chapterId": "hsk1-u24-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "星期",
          "pinyin": "xīng qī",
          "rawPinyin": "xing1qi1",
          "meaningVi": "tuần",
          "hanViet": "Tinh Kỳ"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Tinh Kỳ · HSK 1: week",
          "examples": [
            {
              "hanzi": "星期",
              "pinyin": "xīng qī",
              "vi": "tuần"
            }
          ]
        }
      },
      {
        "id": "hsk1-u24-numbers-n05",
        "chapterId": "hsk1-u24-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "星期日",
          "pinyin": "Xīng qī rì",
          "rawPinyin": "Xing1qi1ri4",
          "meaningVi": "chủ nhật",
          "hanViet": "Tinh Kỳ Nhật"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Tinh Kỳ Nhật · HSK 1: Sunday",
          "examples": [
            {
              "hanzi": "星期日",
              "pinyin": "Xīng qī rì",
              "vi": "chủ nhật"
            }
          ]
        }
      },
      {
        "id": "hsk1-u24-numbers-n06",
        "chapterId": "hsk1-u24-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "星期天",
          "pinyin": "Xīng qī tiān",
          "rawPinyin": "Xing1qi1tian1",
          "meaningVi": "Chủ Nhật",
          "hanViet": "Tinh Kỳ Thiên"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Tinh Kỳ Thiên · HSK 1: Sunday",
          "examples": [
            {
              "hanzi": "星期天",
              "pinyin": "Xīng qī tiān",
              "vi": "Chủ Nhật"
            }
          ]
        }
      },
      {
        "id": "hsk1-u24-numbers-n07",
        "chapterId": "hsk1-u24-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "行",
          "pinyin": "háng",
          "rawPinyin": "hang2",
          "meaningVi": "đi, được; thực hành",
          "hanViet": "Hành",
          "mnemonic": "Hai bước chân (彳 và 亍) thay nhau bước → việc 'đi', 'được' = 行.",
          "strokeHint": "Viết 彳 bên trái (phẩy → phẩy → sổ), rồi bên phải (ngang → phẩy → ngang → sổ-móc). Mẹo: hai chân nối nhau cùng đi."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Hành · Ghi nhớ: Hai bước chân (彳 và 亍) thay nhau bước → việc 'đi', 'được' = 行. · HSK 1: row",
          "examples": [
            {
              "hanzi": "行",
              "pinyin": "háng",
              "vi": "đi, được; thực hành"
            }
          ]
        }
      },
      {
        "id": "hsk1-u24-numbers-n08",
        "chapterId": "hsk1-u24-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "休息",
          "pinyin": "xiū xi",
          "rawPinyin": "xiu1xi5",
          "meaningVi": "nghỉ",
          "hanViet": "Hưu Tức"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "休",
              "pinyin": "xiū"
            },
            {
              "hanzi": "息",
              "pinyin": "xi"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "xiū",
          "answerRaw": "xiu1",
          "translationVi": "nghỉ"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: rest",
          "examples": []
        }
      },
      {
        "id": "hsk1-u24-numbers-n09",
        "chapterId": "hsk1-u24-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "学",
          "pinyin": "xué",
          "rawPinyin": "xue2",
          "meaningVi": "học",
          "hanViet": "Học",
          "mnemonic": "Đứa trẻ (子) ngồi dưới mái trường (冖), trên rắc chữ nghĩa → 'học' = 学."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "学",
              "pinyin": "xué"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "xué",
          "answerRaw": "xue2",
          "translationVi": "học"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: to learn",
          "examples": []
        }
      },
      {
        "id": "hsk1-u24-numbers-n10",
        "chapterId": "hsk1-u24-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "学生",
          "pinyin": "xué sheng",
          "rawPinyin": "xue2sheng5",
          "meaningVi": "học sinh",
          "hanViet": "Học Sinh"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "学",
              "pinyin": "xué"
            },
            {
              "hanzi": "生",
              "pinyin": "sheng"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "xué",
          "answerRaw": "xue2",
          "translationVi": "học sinh"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: student",
          "examples": []
        }
      },
      {
        "id": "hsk1-u24-numbers-boss",
        "chapterId": "hsk1-u24-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "新",
          "pinyin": "Xīn",
          "rawPinyin": "Xin1",
          "meaningVi": "mới, mới mẻ",
          "hanViet": "Tân",
          "mnemonic": "Lấy rìu (斤) đốn cây đứng (立 + 木) lấy gỗ tươi → đồ vừa làm còn 'mới' = 新."
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "新",
              "pinyin": "Xīn",
              "vi": "mới, mới mẻ"
            },
            {
              "hanzi": "新年",
              "pinyin": "xīn nián",
              "vi": "mới"
            },
            {
              "hanzi": "星期",
              "pinyin": "xīng qī",
              "vi": "tuần"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u25-numbers",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 25 · Numbers",
    "mapLabel": "Đơn 25",
    "theme": "bamboo",
    "description": "18 từ · Số + lượng từ 个",
    "warmupNodeIds": [
      "hsk1-u25-numbers-n00"
    ],
    "bossNodeIds": [
      "hsk1-u25-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u25-numbers-n00",
        "chapterId": "hsk1-u25-numbers",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "用",
          "pinyin": "yòng",
          "rawPinyin": "yong4",
          "meaningVi": "dùng",
          "hanViet": "Dụng"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "yòng",
            "hanzi": "用",
            "rawPinyin": "yong4",
            "meaningVi": "dùng",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "yǒu",
            "hanzi": "有",
            "rawPinyin": "you3",
            "meaningVi": "có, sở hữu",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "yòng",
            "hanzi": "用",
            "rawPinyin": "yong4",
            "meaningVi": "dùng",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "yòng",
            "hanzi": "用",
            "rawPinyin": "yong4",
            "meaningVi": "dùng",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "用",
              "pinyin": "yòng",
              "vi": "dùng"
            },
            {
              "hanzi": "有",
              "pinyin": "yǒu",
              "vi": "có, sở hữu"
            }
          ]
        }
      },
      {
        "id": "hsk1-u25-numbers-n02",
        "chapterId": "hsk1-u25-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "一边",
          "pinyin": "yī biān",
          "rawPinyin": "yi1bian1",
          "meaningVi": "một bên",
          "hanViet": "Nhất Biên"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Nhất Biên · HSK 1: one side",
          "examples": [
            {
              "hanzi": "一边",
              "pinyin": "yī biān",
              "vi": "một bên"
            }
          ]
        }
      },
      {
        "id": "hsk1-u25-numbers-n03",
        "chapterId": "hsk1-u25-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "一点儿",
          "pinyin": "yī diǎn r",
          "rawPinyin": "yi1dian3r5",
          "meaningVi": "biến thể er hoá của 一點",
          "hanViet": "Nhất Điểm Nhi"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Nhất Điểm Nhi · HSK 1: erhua variant of 一点",
          "examples": [
            {
              "hanzi": "一点儿",
              "pinyin": "yī diǎn r",
              "vi": "biến thể er hoá của 一點"
            }
          ]
        }
      },
      {
        "id": "hsk1-u25-numbers-n04",
        "chapterId": "hsk1-u25-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "一会儿",
          "pinyin": "yī huì r",
          "rawPinyin": "yi1hui4r5",
          "meaningVi": "một lúc",
          "hanViet": "Nhất Hội Nhi"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Nhất Hội Nhi · HSK 1: a moment",
          "examples": [
            {
              "hanzi": "一会儿",
              "pinyin": "yī huì r",
              "vi": "một lúc"
            }
          ]
        }
      },
      {
        "id": "hsk1-u25-numbers-n05",
        "chapterId": "hsk1-u25-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "一块儿",
          "pinyin": "yī kuài r",
          "rawPinyin": "yi1kuai4r5",
          "meaningVi": "biến thể er hoá của 一塊",
          "hanViet": "Nhất Khối Nhi"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Nhất Khối Nhi · HSK 1: erhua variant of 一块",
          "examples": [
            {
              "hanzi": "一块儿",
              "pinyin": "yī kuài r",
              "vi": "biến thể er hoá của 一塊"
            }
          ]
        }
      },
      {
        "id": "hsk1-u25-numbers-n06",
        "chapterId": "hsk1-u25-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "一起",
          "pinyin": "yī qǐ",
          "rawPinyin": "yi1qi3",
          "meaningVi": "ở cùng một nơi",
          "hanViet": "Nhất Khởi"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Nhất Khởi · HSK 1: in the same place",
          "examples": [
            {
              "hanzi": "一起",
              "pinyin": "yī qǐ",
              "vi": "ở cùng một nơi"
            }
          ]
        }
      },
      {
        "id": "hsk1-u25-numbers-n07",
        "chapterId": "hsk1-u25-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "一下儿",
          "pinyin": "yī xià r",
          "rawPinyin": "yi1xia4r5",
          "meaningVi": "biến thể er hoá của 一下[yi1 xia4]",
          "hanViet": "Nhất Hạ Nhi"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Nhất Hạ Nhi · HSK 1: erhua variant of 一下",
          "examples": [
            {
              "hanzi": "一下儿",
              "pinyin": "yī xià r",
              "vi": "biến thể er hoá của 一下[yi1 xia4]"
            }
          ]
        }
      },
      {
        "id": "hsk1-u25-numbers-n08",
        "chapterId": "hsk1-u25-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "一些",
          "pinyin": "yī xiē",
          "rawPinyin": "yi1xie1",
          "meaningVi": "một số",
          "hanViet": "Nhất Ta"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "一",
              "pinyin": "yī"
            },
            {
              "hanzi": "些",
              "pinyin": "xiē"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "yī",
          "answerRaw": "yi1",
          "translationVi": "một số"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: some",
          "examples": []
        }
      },
      {
        "id": "hsk1-u25-numbers-n09",
        "chapterId": "hsk1-u25-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "一样",
          "pinyin": "yī yàng",
          "rawPinyin": "yi1yang4",
          "meaningVi": "giống",
          "hanViet": "Nhất Dạng"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "一",
              "pinyin": "yī"
            },
            {
              "hanzi": "样",
              "pinyin": "yàng"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "yī",
          "answerRaw": "yi1",
          "translationVi": "giống"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: same",
          "examples": []
        }
      },
      {
        "id": "hsk1-u25-numbers-n10",
        "chapterId": "hsk1-u25-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "衣服",
          "pinyin": "yī fu",
          "rawPinyin": "yi1fu5",
          "meaningVi": "quần áo",
          "hanViet": "Y Phục"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "衣",
              "pinyin": "yī"
            },
            {
              "hanzi": "服",
              "pinyin": "fu"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "yī",
          "answerRaw": "yi1",
          "translationVi": "quần áo"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: clothes",
          "examples": []
        }
      },
      {
        "id": "hsk1-u25-numbers-boss",
        "chapterId": "hsk1-u25-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "一边",
          "pinyin": "yī biān",
          "rawPinyin": "yi1bian1",
          "meaningVi": "một bên",
          "hanViet": "Nhất Biên"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "一边",
              "pinyin": "yī biān",
              "vi": "một bên"
            },
            {
              "hanzi": "一点儿",
              "pinyin": "yī diǎn r",
              "vi": "biến thể er hoá của 一點"
            },
            {
              "hanzi": "一会儿",
              "pinyin": "yī huì r",
              "vi": "một lúc"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u26-greetings",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 26 · Greetings",
    "mapLabel": "Đơn 26",
    "theme": "library",
    "description": "18 từ · Câu hỏi 呢",
    "warmupNodeIds": [
      "hsk1-u26-greetings-n00"
    ],
    "bossNodeIds": [
      "hsk1-u26-greetings-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u26-greetings-n00",
        "chapterId": "hsk1-u26-greetings",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "右",
          "pinyin": "yòu",
          "rawPinyin": "you4",
          "meaningVi": "bên phải, phía phải",
          "hanViet": "Hữu"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "yòu",
            "hanzi": "右",
            "rawPinyin": "you4",
            "meaningVi": "bên phải, phía phải",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "yǔ",
            "hanzi": "雨",
            "rawPinyin": "yu3",
            "meaningVi": "mưa",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "Yuán",
            "hanzi": "元",
            "rawPinyin": "Yuan2",
            "meaningVi": "đồng tiền; khởi đầu, gốc",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "yuǎn",
            "hanzi": "远",
            "rawPinyin": "yuan3",
            "meaningVi": "xa, xa xôi",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "右",
              "pinyin": "yòu",
              "vi": "bên phải, phía phải"
            },
            {
              "hanzi": "雨",
              "pinyin": "yǔ",
              "vi": "mưa"
            },
            {
              "hanzi": "元",
              "pinyin": "Yuán",
              "vi": "đồng tiền; khởi đầu, gốc"
            }
          ]
        }
      },
      {
        "id": "hsk1-u26-greetings-n02",
        "chapterId": "hsk1-u26-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "有一些",
          "pinyin": "yǒu yī xiē",
          "rawPinyin": "you3yi1xie1",
          "meaningVi": "một chút",
          "hanViet": "Hữu Nhất Ta"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Hữu Nhất Ta · HSK 1: somewhat",
          "examples": [
            {
              "hanzi": "有一些",
              "pinyin": "yǒu yī xiē",
              "vi": "một chút"
            }
          ]
        }
      },
      {
        "id": "hsk1-u26-greetings-n03",
        "chapterId": "hsk1-u26-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "有用",
          "pinyin": "yǒu yòng",
          "rawPinyin": "you3yong4",
          "meaningVi": "hữu ích",
          "hanViet": "Hữu Dụng"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Hữu Dụng · HSK 1: useful",
          "examples": [
            {
              "hanzi": "有用",
              "pinyin": "yǒu yòng",
              "vi": "hữu ích"
            }
          ]
        }
      },
      {
        "id": "hsk1-u26-greetings-n04",
        "chapterId": "hsk1-u26-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "右",
          "pinyin": "yòu",
          "rawPinyin": "you4",
          "meaningVi": "bên phải, phía phải",
          "hanViet": "Hữu",
          "mnemonic": "Tay (𠂇) phải đưa thức ăn lên miệng (口) → quen dùng tay 'phải' = 右.",
          "strokeHint": "Viết ngang → phẩy (tay) trước, rồi 口 dưới. Mẹo: tay đưa lên, miệng đón dưới."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Hữu · Ghi nhớ: Tay (𠂇) phải đưa thức ăn lên miệng (口) → quen dùng tay 'phải' = 右. · HSK 1: (bound form) right; right-hand side",
          "examples": [
            {
              "hanzi": "右",
              "pinyin": "yòu",
              "vi": "bên phải, phía phải"
            }
          ]
        }
      },
      {
        "id": "hsk1-u26-greetings-n05",
        "chapterId": "hsk1-u26-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "右边",
          "pinyin": "yòu bian",
          "rawPinyin": "you4bian5",
          "meaningVi": "bên phải",
          "hanViet": "Hữu Biên"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Hữu Biên · HSK 1: right side",
          "examples": [
            {
              "hanzi": "右边",
              "pinyin": "yòu bian",
              "vi": "bên phải"
            }
          ]
        }
      },
      {
        "id": "hsk1-u26-greetings-n06",
        "chapterId": "hsk1-u26-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "雨",
          "pinyin": "yǔ",
          "rawPinyin": "yu3",
          "meaningVi": "mưa",
          "hanViet": "Vũ",
          "mnemonic": "Đám mây thành khung, bốn giọt nước treo bên trong rơi xuống → 'mưa' = 雨.",
          "strokeHint": "Ngang trên → sổ giữa → khung gập hai bên → rồi bốn chấm (trái 2, phải 2) bên trong. Mẹo: mái trời che, bốn giọt mưa lọt vào."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Vũ · Ghi nhớ: Đám mây thành khung, bốn giọt nước treo bên trong rơi xuống → 'mưa' = 雨. · HSK 1: rain",
          "examples": [
            {
              "hanzi": "雨",
              "pinyin": "yǔ",
              "vi": "mưa"
            }
          ]
        }
      },
      {
        "id": "hsk1-u26-greetings-n07",
        "chapterId": "hsk1-u26-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "元",
          "pinyin": "Yuán",
          "rawPinyin": "Yuan2",
          "meaningVi": "đồng tiền; khởi đầu, gốc",
          "hanViet": "Nguyên",
          "mnemonic": "Hai vạch (二) gối lên đôi chân người (儿) → chỉ cái 'đứng đầu, gốc', mượn làm đơn vị 'đồng' = 元.",
          "strokeHint": "Viết 二 (ngang ngắn → ngang dài) trên, rồi 儿 (phẩy → sổ-cong-móc) dưới. Đúng 4 nét. Mẹo: hai vạch đè lên hai chân."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Nguyên · Ghi nhớ: Hai vạch (二) gối lên đôi chân người (儿) → chỉ cái 'đứng đầu, gốc', mượn làm đơn vị 'đồng' = 元. · HSK 1: surname Yuan",
          "examples": [
            {
              "hanzi": "元",
              "pinyin": "Yuán",
              "vi": "đồng tiền; khởi đầu, gốc"
            }
          ]
        }
      },
      {
        "id": "hsk1-u26-greetings-n08",
        "chapterId": "hsk1-u26-greetings",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "远",
          "pinyin": "yuǎn",
          "rawPinyin": "yuan3",
          "meaningVi": "xa, xa xôi",
          "hanViet": "Viễn",
          "mnemonic": "Cứ bước đi (辶) hoài về phía cội nguồn (元) tận chân trời → 'xa' = 远."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "远",
              "pinyin": "yuǎn"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "yuǎn",
          "answerRaw": "yuan3",
          "translationVi": "xa, xa xôi"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: far",
          "examples": []
        }
      },
      {
        "id": "hsk1-u26-greetings-n09",
        "chapterId": "hsk1-u26-greetings",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "月",
          "pinyin": "yuè",
          "rawPinyin": "yue4",
          "meaningVi": "trăng",
          "hanViet": "Nguyệt",
          "mnemonic": "Khung cong như lưỡi liềm, hai vạch trong là bóng → vầng 'trăng' = 月."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "月",
              "pinyin": "yuè"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "yuè",
          "answerRaw": "yue4",
          "translationVi": "trăng"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: moon",
          "examples": []
        }
      },
      {
        "id": "hsk1-u26-greetings-n10",
        "chapterId": "hsk1-u26-greetings",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "再",
          "pinyin": "zài",
          "rawPinyin": "zai4",
          "meaningVi": "lại, lần nữa",
          "hanViet": "Tái",
          "mnemonic": "Trên một (一) vạch, chồng thêm khung (冂) có vạch xuyên → làm thêm 'một lần nữa' = 再."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "再",
              "pinyin": "zài"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "zài",
          "answerRaw": "zai4",
          "translationVi": "lại, lần nữa"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: again; once more; re-",
          "examples": []
        }
      },
      {
        "id": "hsk1-u26-greetings-boss",
        "chapterId": "hsk1-u26-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "有一些",
          "pinyin": "yǒu yī xiē",
          "rawPinyin": "you3yi1xie1",
          "meaningVi": "một chút",
          "hanViet": "Hữu Nhất Ta"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "有一些",
              "pinyin": "yǒu yī xiē",
              "vi": "một chút"
            },
            {
              "hanzi": "有用",
              "pinyin": "yǒu yòng",
              "vi": "hữu ích"
            },
            {
              "hanzi": "右",
              "pinyin": "yòu",
              "vi": "bên phải, phía phải"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u27-time",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 27 · Time",
    "mapLabel": "Đơn 27",
    "theme": "mountain",
    "description": "18 từ · 这 / 那",
    "warmupNodeIds": [
      "hsk1-u27-time-n00"
    ],
    "bossNodeIds": [
      "hsk1-u27-time-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u27-time-n00",
        "chapterId": "hsk1-u27-time",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "这",
          "pinyin": "zhè",
          "rawPinyin": "zhe4",
          "meaningVi": "này, cái này",
          "hanViet": "Giá"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "zhè",
            "hanzi": "这",
            "rawPinyin": "zhe4",
            "meaningVi": "này, cái này",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "zhāo",
            "hanzi": "着",
            "rawPinyin": "zhao1",
            "meaningVi": "dính, chạm tới",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "zhēn",
            "hanzi": "真",
            "rawPinyin": "zhen1",
            "meaningVi": "thật, chân thật",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "zhēng",
            "hanzi": "正",
            "rawPinyin": "zheng1",
            "meaningVi": "ngay thẳng, chính, đúng",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "这",
              "pinyin": "zhè",
              "vi": "này, cái này"
            },
            {
              "hanzi": "着",
              "pinyin": "zhāo",
              "vi": "dính, chạm tới"
            },
            {
              "hanzi": "真",
              "pinyin": "zhēn",
              "vi": "thật, chân thật"
            }
          ]
        }
      },
      {
        "id": "hsk1-u27-time-n02",
        "chapterId": "hsk1-u27-time",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "找到",
          "pinyin": "zhǎo dào",
          "rawPinyin": "zhao3dao4",
          "meaningVi": "tìm thấy",
          "hanViet": "Trảo Đáo"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Trảo Đáo · HSK 1: to find",
          "examples": [
            {
              "hanzi": "找到",
              "pinyin": "zhǎo dào",
              "vi": "tìm thấy"
            }
          ]
        }
      },
      {
        "id": "hsk1-u27-time-n03",
        "chapterId": "hsk1-u27-time",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "这",
          "pinyin": "zhè",
          "rawPinyin": "zhe4",
          "meaningVi": "này, cái này",
          "hanViet": "Giá",
          "mnemonic": "Bước chân (辶) dừng ngay chỗ có chữ (文) → chỉ vào 'cái này' đây → 这.",
          "strokeHint": "Viết 文 trước (chấm → ngang → phẩy → mác), rồi bộ 辶 bao dưới-trái (chấm → gập → mác kéo ngang). Mẹo: viết chữ trước, đường đi bọc sau."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Giá · Ghi nhớ: Bước chân (辶) dừng ngay chỗ có chữ (文) → chỉ vào 'cái này' đây → 这. · HSK 1: (pronoun) this; these",
          "examples": [
            {
              "hanzi": "这",
              "pinyin": "zhè",
              "vi": "này, cái này"
            }
          ]
        }
      },
      {
        "id": "hsk1-u27-time-n04",
        "chapterId": "hsk1-u27-time",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "这边",
          "pinyin": "zhè biān",
          "rawPinyin": "zhe4bian1",
          "meaningVi": "bên này",
          "hanViet": "Giá Biên"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Giá Biên · HSK 1: this side",
          "examples": [
            {
              "hanzi": "这边",
              "pinyin": "zhè biān",
              "vi": "bên này"
            }
          ]
        }
      },
      {
        "id": "hsk1-u27-time-n05",
        "chapterId": "hsk1-u27-time",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "这儿",
          "pinyin": "zhè r",
          "rawPinyin": "zhe4r5",
          "meaningVi": "ở đây",
          "hanViet": "Giá Nhi"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Giá Nhi · HSK 1: here",
          "examples": [
            {
              "hanzi": "这儿",
              "pinyin": "zhè r",
              "vi": "ở đây"
            }
          ]
        }
      },
      {
        "id": "hsk1-u27-time-n06",
        "chapterId": "hsk1-u27-time",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "这里",
          "pinyin": "zhè lǐ",
          "rawPinyin": "zhe4li3",
          "meaningVi": "biến thể của 這裡",
          "hanViet": "Giá Lý"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Giá Lý · HSK 1: variant of 这里",
          "examples": [
            {
              "hanzi": "这里",
              "pinyin": "zhè lǐ",
              "vi": "biến thể của 這裡"
            }
          ]
        }
      },
      {
        "id": "hsk1-u27-time-n07",
        "chapterId": "hsk1-u27-time",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "这些",
          "pinyin": "zhè xiē",
          "rawPinyin": "zhe4xie1",
          "meaningVi": "những... này",
          "hanViet": "Giá Ta"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Giá Ta · HSK 1: these",
          "examples": [
            {
              "hanzi": "这些",
              "pinyin": "zhè xiē",
              "vi": "những... này"
            }
          ]
        }
      },
      {
        "id": "hsk1-u27-time-n08",
        "chapterId": "hsk1-u27-time",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "着",
          "pinyin": "zhāo",
          "rawPinyin": "zhao1",
          "meaningVi": "dính, chạm tới",
          "hanViet": "Trước",
          "mnemonic": "Con dê (⺶) đứng ngay trước mắt (目) - chạm tới, 'dính' vào tầm nhìn = 着."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "着",
              "pinyin": "zhāo"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "zhāo",
          "answerRaw": "zhao1",
          "translationVi": "dính, chạm tới"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: (chess) move",
          "examples": []
        }
      },
      {
        "id": "hsk1-u27-time-n09",
        "chapterId": "hsk1-u27-time",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "真",
          "pinyin": "zhēn",
          "rawPinyin": "zhen1",
          "meaningVi": "thật, chân thật",
          "hanViet": "Chân",
          "mnemonic": "Mười (十) con mắt (目) cùng soi từ hai phía (八) → nhìn ra điều 'thật' = 真."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "真",
              "pinyin": "zhēn"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "zhēn",
          "answerRaw": "zhen1",
          "translationVi": "thật, chân thật"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: really",
          "examples": []
        }
      },
      {
        "id": "hsk1-u27-time-n10",
        "chapterId": "hsk1-u27-time",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "真的",
          "pinyin": "zhēn de",
          "rawPinyin": "zhen1de",
          "meaningVi": "thực sự",
          "hanViet": "Chân Đích"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "真",
              "pinyin": "zhēn"
            },
            {
              "hanzi": "的",
              "pinyin": "de"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "zhēn",
          "answerRaw": "zhen1",
          "translationVi": "thực sự"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: really, truly, indeed",
          "examples": []
        }
      },
      {
        "id": "hsk1-u27-time-boss",
        "chapterId": "hsk1-u27-time",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "找到",
          "pinyin": "zhǎo dào",
          "rawPinyin": "zhao3dao4",
          "meaningVi": "tìm thấy",
          "hanViet": "Trảo Đáo"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "找到",
              "pinyin": "zhǎo dào",
              "vi": "tìm thấy"
            },
            {
              "hanzi": "这",
              "pinyin": "zhè",
              "vi": "này, cái này"
            },
            {
              "hanzi": "这边",
              "pinyin": "zhè biān",
              "vi": "bên này"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u28-family",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 28 · Family",
    "mapLabel": "Đơn 28",
    "theme": "city",
    "description": "18 từ · 有没有",
    "warmupNodeIds": [
      "hsk1-u28-family-n00"
    ],
    "bossNodeIds": [
      "hsk1-u28-family-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u28-family-n00",
        "chapterId": "hsk1-u28-family",
        "type": "AUDIO_MINIMAL_PAIR",
        "timeLimitMs": 4000,
        "prompt": {
          "hanzi": "重",
          "pinyin": "chóng",
          "rawPinyin": "chong2",
          "meaningVi": "nặng, hệ trọng",
          "hanViet": "Trọng"
        },
        "options": [
          {
            "keyBinding": "1",
            "label": "chóng",
            "hanzi": "重",
            "rawPinyin": "chong2",
            "meaningVi": "nặng, hệ trọng",
            "isCorrect": true
          },
          {
            "keyBinding": "2",
            "label": "zhù",
            "hanzi": "住",
            "rawPinyin": "zhu4",
            "meaningVi": "ở, cư trú",
            "isCorrect": false
          },
          {
            "keyBinding": "3",
            "label": "zì",
            "hanzi": "字",
            "rawPinyin": "zi4",
            "meaningVi": "chữ, văn tự",
            "isCorrect": false
          },
          {
            "keyBinding": "4",
            "label": "zǐ",
            "hanzi": "子",
            "rawPinyin": "zi3",
            "meaningVi": "(hậu tố danh từ)",
            "isCorrect": false
          }
        ],
        "explanation": {
          "breakdown": "Nghe phân biệt từ vựng đơn trong đơn.",
          "examples": [
            {
              "hanzi": "重",
              "pinyin": "chóng",
              "vi": "nặng, hệ trọng"
            },
            {
              "hanzi": "住",
              "pinyin": "zhù",
              "vi": "ở, cư trú"
            },
            {
              "hanzi": "字",
              "pinyin": "zì",
              "vi": "chữ, văn tự"
            }
          ]
        }
      },
      {
        "id": "hsk1-u28-family-n02",
        "chapterId": "hsk1-u28-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "中学",
          "pinyin": "zhōng xué",
          "rawPinyin": "zhong1xue2",
          "meaningVi": "trường trung học",
          "hanViet": "Trung Học"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Trung Học · HSK 1: middle school",
          "examples": [
            {
              "hanzi": "中学",
              "pinyin": "zhōng xué",
              "vi": "trường trung học"
            }
          ]
        }
      },
      {
        "id": "hsk1-u28-family-n03",
        "chapterId": "hsk1-u28-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "中学生",
          "pinyin": "zhōng xué shēng",
          "rawPinyin": "zhong1xue2sheng1",
          "meaningVi": "học sinh trung học",
          "hanViet": "Trung Học Sinh"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Trung Học Sinh · HSK 1: middle-school student",
          "examples": [
            {
              "hanzi": "中学生",
              "pinyin": "zhōng xué shēng",
              "vi": "học sinh trung học"
            }
          ]
        }
      },
      {
        "id": "hsk1-u28-family-n04",
        "chapterId": "hsk1-u28-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "重",
          "pinyin": "chóng",
          "rawPinyin": "chong2",
          "meaningVi": "nặng, hệ trọng",
          "hanViet": "Trọng",
          "mnemonic": "Gánh nghìn (千) dặm (里) đường thì vai oằn → 'nặng/trọng' = 重.",
          "strokeHint": "Viết phẩy trên, rồi thân giữa nhiều ngang, cuối là ngang dài đáy. Mẹo: nghìn dặm chồng lên thành nặng."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Trọng · Ghi nhớ: Gánh nghìn (千) dặm (里) đường thì vai oằn → 'nặng/trọng' = 重. · HSK 1: to repeat",
          "examples": [
            {
              "hanzi": "重",
              "pinyin": "chóng",
              "vi": "nặng, hệ trọng"
            }
          ]
        }
      },
      {
        "id": "hsk1-u28-family-n05",
        "chapterId": "hsk1-u28-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "重要",
          "pinyin": "zhòng yào",
          "rawPinyin": "zhong4yao4",
          "meaningVi": "quan trọng",
          "hanViet": "Trọng Yếu"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Trọng Yếu · HSK 1: important",
          "examples": [
            {
              "hanzi": "重要",
              "pinyin": "zhòng yào",
              "vi": "quan trọng"
            }
          ]
        }
      },
      {
        "id": "hsk1-u28-family-n06",
        "chapterId": "hsk1-u28-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "住",
          "pinyin": "zhù",
          "rawPinyin": "zhu4",
          "meaningVi": "ở, cư trú",
          "hanViet": "Trú",
          "mnemonic": "Người (亻) làm chủ (主) một mái nhà → định cư, 'ở' đó = 住.",
          "strokeHint": "Viết 亻 bên trái (phẩy → sổ), rồi 主 bên phải (chấm → ngang → ngang → sổ → ngang). Mẹo: người đứng cạnh ngọn đèn chủ."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Trú · Ghi nhớ: Người (亻) làm chủ (主) một mái nhà → định cư, 'ở' đó = 住. · HSK 1: to live",
          "examples": [
            {
              "hanzi": "住",
              "pinyin": "zhù",
              "vi": "ở, cư trú"
            }
          ]
        }
      },
      {
        "id": "hsk1-u28-family-n07",
        "chapterId": "hsk1-u28-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "准备",
          "pinyin": "zhǔn bèi",
          "rawPinyin": "zhun3bei4",
          "meaningVi": "sự chuẩn bị",
          "hanViet": "Chuẩn Bị"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Chuẩn Bị · HSK 1: preparation",
          "examples": [
            {
              "hanzi": "准备",
              "pinyin": "zhǔn bèi",
              "vi": "sự chuẩn bị"
            }
          ]
        }
      },
      {
        "id": "hsk1-u28-family-n08",
        "chapterId": "hsk1-u28-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "桌子",
          "pinyin": "zhuō zi",
          "rawPinyin": "zhuo1zi5",
          "meaningVi": "bàn",
          "hanViet": "Trác Tử"
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "桌",
              "pinyin": "zhuō"
            },
            {
              "hanzi": "子",
              "pinyin": "zi"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "zhuō",
          "answerRaw": "zhuo1",
          "translationVi": "bàn"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: table",
          "examples": []
        }
      },
      {
        "id": "hsk1-u28-family-n09",
        "chapterId": "hsk1-u28-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "字",
          "pinyin": "zì",
          "rawPinyin": "zi4",
          "meaningVi": "chữ, văn tự",
          "hanViet": "Tự",
          "mnemonic": "Dưới mái nhà (宀) dạy con (子) tập viết → sinh ra 'chữ' = 字."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "字",
              "pinyin": "zì"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "zì",
          "answerRaw": "zi4",
          "translationVi": "chữ, văn tự"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: letter",
          "examples": []
        }
      },
      {
        "id": "hsk1-u28-family-n10",
        "chapterId": "hsk1-u28-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "子",
          "pinyin": "zǐ",
          "rawPinyin": "zi3",
          "meaningVi": "(hậu tố danh từ)",
          "hanViet": "Tử",
          "mnemonic": "Hình em bé quấn tã, một ngang giang tay → 子, ở đây làm đuôi từ."
        },
        "cloze": {
          "parts": [
            {
              "hanzi": "子",
              "pinyin": "zǐ"
            }
          ],
          "blankIndex": 0,
          "answerMarked": "zǐ",
          "answerRaw": "zi3",
          "translationVi": "(hậu tố danh từ)"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: son",
          "examples": []
        }
      },
      {
        "id": "hsk1-u28-family-boss",
        "chapterId": "hsk1-u28-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "中学",
          "pinyin": "zhōng xué",
          "rawPinyin": "zhong1xue2",
          "meaningVi": "trường trung học",
          "hanViet": "Trung Học"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "中学",
              "pinyin": "zhōng xué",
              "vi": "trường trung học"
            },
            {
              "hanzi": "中学生",
              "pinyin": "zhōng xué shēng",
              "vi": "học sinh trung học"
            },
            {
              "hanzi": "重",
              "pinyin": "chóng",
              "vi": "nặng, hệ trọng"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "hsk1-u29-unit-29",
    "phase": 1,
    "track": "hsk",
    "hskLevel": 1,
    "title": "HSK 1 · Đơn 29 · Unit 29",
    "mapLabel": "Đơn 29",
    "theme": "bamboo",
    "description": "2 từ · 在 — ở / đang",
    "warmupNodeIds": [
      "hsk1-u29-unit-29-n01"
    ],
    "bossNodeIds": [
      "hsk1-u29-unit-29-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u29-unit-29-n01",
        "chapterId": "hsk1-u29-unit-29",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "坐下",
          "pinyin": "zuò xia",
          "rawPinyin": "zuo4xia5",
          "meaningVi": "ngồi xuống",
          "hanViet": "Toạ Hạ"
        },
        "explanation": {
          "breakdown": "Hán-Việt: Toạ Hạ · HSK 1: to sit down",
          "examples": [
            {
              "hanzi": "坐下",
              "pinyin": "zuò xia",
              "vi": "ngồi xuống"
            }
          ]
        }
      },
      {
        "id": "hsk1-u29-unit-29-n02",
        "chapterId": "hsk1-u29-unit-29",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "做",
          "pinyin": "zuò",
          "rawPinyin": "zuo4",
          "meaningVi": "làm, chế biến",
          "hanViet": "Tố",
          "mnemonic": "Người (亻) cầm que gõ (攵) lên vật cũ (古) để tạo ra cái mới → 'làm' = 做.",
          "strokeHint": "Viết 亻 bên trái, rồi 古 ở giữa (十 → 口), rồi 攵 bên phải. Mẹo: người + đồ cũ + tay gõ → ra sản phẩm."
        },
        "explanation": {
          "breakdown": "Hán-Việt: Tố · Ghi nhớ: Người (亻) cầm que gõ (攵) lên vật cũ (古) để tạo ra cái mới → 'làm' = 做. · HSK 1: to make; to produce",
          "examples": [
            {
              "hanzi": "做",
              "pinyin": "zuò",
              "vi": "làm, chế biến"
            }
          ]
        }
      },
      {
        "id": "hsk1-u29-unit-29-boss",
        "chapterId": "hsk1-u29-unit-29",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 15000,
        "prompt": {
          "hanzi": "坐下",
          "pinyin": "zuò xia",
          "rawPinyin": "zuo4xia5",
          "meaningVi": "ngồi xuống",
          "hanViet": "Toạ Hạ"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 2 từ trong đơn.",
          "examples": [
            {
              "hanzi": "坐下",
              "pinyin": "zuò xia",
              "vi": "ngồi xuống"
            },
            {
              "hanzi": "做",
              "pinyin": "zuò",
              "vi": "làm, chế biến"
            }
          ]
        }
      }
    ]
  }
] as Chapter[]

export const hsk1Lessons: ChapterLesson[] = [
  {
    "chapterId": "hsk1-u01-numbers",
    "title": "Bài học · HSK 1 Đơn 1",
    "slides": [
      {
        "id": "hsk1-u01-numbers-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u01-numbers-vocab"
        ],
        "body": "· 爱 ài (Ái) — yêu, yêu thương\n· 爱好 ài hào (Ái Hảo) — thích\n· 八 bā (Bát) — tám, số 8\n· 爸 bà (Ba) — bố, ba\n· 爸爸 bà ba — cha\n· 吧 bā (Ba) — trợ từ ngữ khí (nhé, đi)\n· 白 Bái (Bạch) — trắng\n· 白天 bái tiān (Bạch Thiên) — ban ngày\n· 百 Bǎi (Bách) — trăm\n· 班 Bān (Ban) — tổ, lớp\n· 半 bàn (Bán) — nửa, một nửa\n· 半年 bàn nián (Bán Niên) — nửa năm\n· 半天 bàn tiān (Bán Thiên) — nửa ngày\n· 帮 bāng (Bang) — già, cũ\n· 帮忙 bāng máng (Bang Mang) — giúp\n· 包 Bāo (Bao) — túi, cặp\n· 包子 bāo zi (Bao Tử) — bánh bao (bánh hấp có nhân)\n· 杯 bēi (Bôi) — cái chén, cái cốc"
      },
      {
        "id": "hsk1-u01-numbers-s-grammar",
        "title": "Câu với 是 (thì là)",
        "teachesConcepts": [
          "hsk1-u01-numbers-grammar"
        ],
        "body": "A + 是 + B — giới thiệu / nhận diện.\n\n我是学生 (wǒ shì xuésheng) — Tôi là học sinh.",
        "hanzi": "我是学生",
        "pinyin": "wǒ shì xuésheng"
      },
      {
        "id": "hsk1-u01-numbers-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u01-numbers-w-爱",
        "title": "爱",
        "body": "Hán-Việt: Ái\nyêu, yêu thương\n💡 Giơ tay (爫) che chở dưới mái (冖) cho người bạn (友) → 'yêu thương' = 爱.\nNét: Viết 爫 trên (ba nét chụp), rồi 冖 (khăn che), rồi 友 dưới (一-phẩy → 又). Mẹo: tay che trên, bạn được ôm dưới.\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u01-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "爱",
        "pinyin": "ài",
        "hanViet": "Ái",
        "mnemonic": "Giơ tay (爫) che chở dưới mái (冖) cho người bạn (友) → 'yêu thương' = 爱.",
        "strokeHint": "Viết 爫 trên (ba nét chụp), rồi 冖 (khăn che), rồi 友 dưới (一-phẩy → 又). Mẹo: tay che trên, bạn được ôm dưới.",
        "meaningVi": "yêu, yêu thương"
      },
      {
        "id": "hsk1-u01-numbers-w-爱好",
        "title": "爱好",
        "body": "Hán-Việt: Ái Hảo\nthích\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "爱好",
        "pinyin": "ài hào",
        "hanViet": "Ái Hảo",
        "meaningVi": "thích"
      },
      {
        "id": "hsk1-u01-numbers-w-八",
        "title": "八",
        "body": "Hán-Việt: Bát\ntám, số 8\n💡 Một phẩy một mác tách rời hai phía → con số 'tám' = 八.\nNét: Viết phẩy (nghiêng trái) → mác (nghiêng phải). Đúng 2 nét, không chạm nhau. Mẹo: hai nét xoè ra như cánh.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "八",
        "pinyin": "bā",
        "hanViet": "Bát",
        "mnemonic": "Một phẩy một mác tách rời hai phía → con số 'tám' = 八.",
        "strokeHint": "Viết phẩy (nghiêng trái) → mác (nghiêng phải). Đúng 2 nét, không chạm nhau. Mẹo: hai nét xoè ra như cánh.",
        "meaningVi": "tám, số 8"
      }
    ]
  },
  {
    "chapterId": "hsk1-u02-family",
    "title": "Bài học · HSK 1 Đơn 2",
    "slides": [
      {
        "id": "hsk1-u02-family-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u02-family-vocab"
        ],
        "body": "· 杯子 bēi zi (Bôi Tử) — cốc\n· 北 běi (Bắc) — hướng Bắc\n· 北边 běi biān (Bắc Biên) — phía bắc\n· 北京 Běi jīng (Bắc kinh) — Bắc Kinh, thủ đô nước Cộng hòa Nhân dân Trung Hoa\n· 本 běn (Bản) — gốc\n· 本子 běn zi (Bản Tử) — sách\n· 比 Bǐ (Tỉ) — so sánh, so với\n· 别 Bié (Biệt) — khác\n· 别的 bié de (Biệt Đích) — khác\n· 别人 bié ren (Biệt Nhân) — người khác\n· 病 bìng (Bệnh) — bệnh, ốm đau\n· 病人 bìng rén (Bệnh Nhân) — người bệnh\n· 不 bù (Bất) — không (phủ định)\n· 不大 bù dà (Bất Đại) — không quá\n· 不对 bù duì (Bất Đối) — không chính xác\n· 不客气 bù kè qi (Bất Khách Khí) — không có chi\n· 不用 bù yòng (Bất Dụng) — cần\n· 菜 cài (Thái) — rau"
      },
      {
        "id": "hsk1-u02-family-s-grammar",
        "title": "Câu hỏi với 吗",
        "teachesConcepts": [
          "hsk1-u02-family-grammar"
        ],
        "body": "Thêm 吗 cuối câu khẳng định để hỏi có/không.\n\n你好吗 (nǐ hǎo ma) — Bạn khỏe không?",
        "hanzi": "你好吗",
        "pinyin": "nǐ hǎo ma"
      },
      {
        "id": "hsk1-u02-family-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u02-family-w-杯子",
        "title": "杯子",
        "body": "Hán-Việt: Bôi Tử\ncốc\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u02-family-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "杯子",
        "pinyin": "bēi zi",
        "hanViet": "Bôi Tử",
        "meaningVi": "cốc"
      },
      {
        "id": "hsk1-u02-family-w-北",
        "title": "北",
        "body": "Hán-Việt: Bắc\nhướng Bắc\n💡 Hai người (丬 và 匕) đứng quay lưng vào nhau → xưa nhà quay lưng về hướng lạnh = 'Bắc' = 北.\nNét: Viết bên trái trước (ngang → sổ → hất), rồi bên phải (phẩy → sổ-cong-móc). Mẹo: hai người tựa lưng nhau.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "北",
        "pinyin": "běi",
        "hanViet": "Bắc",
        "mnemonic": "Hai người (丬 và 匕) đứng quay lưng vào nhau → xưa nhà quay lưng về hướng lạnh = 'Bắc' = 北.",
        "strokeHint": "Viết bên trái trước (ngang → sổ → hất), rồi bên phải (phẩy → sổ-cong-móc). Mẹo: hai người tựa lưng nhau.",
        "meaningVi": "hướng Bắc"
      },
      {
        "id": "hsk1-u02-family-w-北边",
        "title": "北边",
        "body": "Hán-Việt: Bắc Biên\nphía bắc\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "北边",
        "pinyin": "běi biān",
        "hanViet": "Bắc Biên",
        "meaningVi": "phía bắc"
      }
    ]
  },
  {
    "chapterId": "hsk1-u03-family",
    "title": "Bài học · HSK 1 Đơn 3",
    "slides": [
      {
        "id": "hsk1-u03-family-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u03-family-vocab"
        ],
        "body": "· 茶 chá (Trà) — trà, chè\n· 差 chā (Sai) — kém, thiếu\n· 常 Cháng (Thường) — thường, hay\n· 常常 cháng cháng — thường xuyên\n· 唱 chàng (Xướng) — hát, xướng lên\n· 唱歌 chàng gē (Xướng Ca) — hát một bài hát\n· 车 Chē (Xa) — xe, xe cộ\n· 车票 chē piào (Xa Phiếu) — vé (xe buýt hoặc tàu hỏa)\n· 车上 chē shàng (Xa Thượng) — xe ô tô\n· 车站 chē zhàn (Xa Trạm) — ga tàu\n· 吃 chī (Ngật) — ăn\n· 吃饭 chī fàn (Ngật Phạn) — dùng bữa\n· 出 chū (Xuất) — ra, đi ra\n· 出来 chū lái (Xuất Lai) — đi ra\n· 出去 chū qù (Xuất Khứ) — đi ra ngoài\n· 穿 chuān (Xuyên) — mặc, xỏ vào\n· 床 chuáng (Sàng) — cái giường\n· 次 cì (Thứ) — lần, lượt"
      },
      {
        "id": "hsk1-u03-family-s-grammar",
        "title": "Phủ định 不",
        "teachesConcepts": [
          "hsk1-u03-family-grammar"
        ],
        "body": "不 + động từ / tính từ — không làm / không …\n\n不是 (bú shì) — không phải",
        "hanzi": "不是",
        "pinyin": "bú shì"
      },
      {
        "id": "hsk1-u03-family-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u03-family-w-茶",
        "title": "茶",
        "body": "Hán-Việt: Trà\ntrà, chè\n💡 Lá non (艹) được người (人) hái từ cây (木) → đem pha thành 'trà' = 茶.\nNét: Viết 艹 trên cùng, rồi 人 (phẩy → mác) che, rồi 木 đáy. Mẹo: lá trên, người giữa, gốc cây dưới.\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u03-family-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "茶",
        "pinyin": "chá",
        "hanViet": "Trà",
        "mnemonic": "Lá non (艹) được người (人) hái từ cây (木) → đem pha thành 'trà' = 茶.",
        "strokeHint": "Viết 艹 trên cùng, rồi 人 (phẩy → mác) che, rồi 木 đáy. Mẹo: lá trên, người giữa, gốc cây dưới.",
        "meaningVi": "trà, chè"
      },
      {
        "id": "hsk1-u03-family-w-差",
        "title": "差",
        "body": "Hán-Việt: Sai\nkém, thiếu\n💡 Đầu dê (丷+thân) lệch khỏi cái thước thợ (工) ở đáy → đo ra 'thiếu, sai' = 差.\nNét: Viết 丷 hai chấm trên → các ngang và phẩy buông xuống trái → 工 ở đáy. Mẹo: sừng trên, thân nghiêng, thước dưới.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "差",
        "pinyin": "chā",
        "hanViet": "Sai",
        "mnemonic": "Đầu dê (丷+thân) lệch khỏi cái thước thợ (工) ở đáy → đo ra 'thiếu, sai' = 差.",
        "strokeHint": "Viết 丷 hai chấm trên → các ngang và phẩy buông xuống trái → 工 ở đáy. Mẹo: sừng trên, thân nghiêng, thước dưới.",
        "meaningVi": "kém, thiếu"
      },
      {
        "id": "hsk1-u03-family-w-常",
        "title": "常",
        "body": "Hán-Việt: Thường\nthường, hay\n💡 Tấm khăn (巾) treo dưới mái che - vật dùng 'thường' ngày, quen thuộc → 常.\nNét: Viết ⺌ trên (chấm → phẩy → chấm), rồi 冖 và 口, cuối cùng 巾 dưới đáy. Mẹo: nhỏ trên, mái che giữa, khăn buông dưới.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "常",
        "pinyin": "Cháng",
        "hanViet": "Thường",
        "mnemonic": "Tấm khăn (巾) treo dưới mái che - vật dùng 'thường' ngày, quen thuộc → 常.",
        "strokeHint": "Viết ⺌ trên (chấm → phẩy → chấm), rồi 冖 và 口, cuối cùng 巾 dưới đáy. Mẹo: nhỏ trên, mái che giữa, khăn buông dưới.",
        "meaningVi": "thường, hay"
      }
    ]
  },
  {
    "chapterId": "hsk1-u04-numbers",
    "title": "Bài học · HSK 1 Đơn 4",
    "slides": [
      {
        "id": "hsk1-u04-numbers-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u04-numbers-vocab"
        ],
        "body": "· 从 cóng (Tòng) — từ\n· 错 Cuò (Thác) — sai, nhầm lẫn\n· 打 dá (Đả) — đánh, làm, gọi (điện)\n· 打车 dǎ chē (Đả Xa) — bắt taxi (trong thành phố)\n· 打电话 dǎ diàn huà (Đả Điện Thoại) — gọi điện thoại\n· 打开 dǎ kāi (Đả Khai) — mở\n· 打球 dǎ qiú (Đả Cầu) — chơi bóng\n· 大 dà (Đại) — to, lớn\n· 大学 Dà xué (Đại Học) — Đại học, một trong Tứ thư\n· 大学生 dà xué shēng (Đại Học Sinh) — sinh viên đại học\n· 到 dào (Đáo) — đến, tới\n· 地 de (Địa) — đất, mặt đất; nơi\n· 地点 dì diǎn (Địa Điểm) — nơi\n· 地方 dì fāng (Địa Phương) — khu vực\n· 地上 dì shang (Địa Thượng) — ở trên\n· 地图 dì tú (Địa Đồ) — bản đồ\n· 的 de (Đích) — của\n· 得到 dé dào (Đắc Đáo) — được; đạt được; nhận được"
      },
      {
        "id": "hsk1-u04-numbers-s-grammar",
        "title": "很 + tính từ",
        "teachesConcepts": [
          "hsk1-u04-numbers-grammar"
        ],
        "body": "很 thường đứng trước tính từ, không nhấn “rất” quá mạnh.\n\n很好 (hěn hǎo) — rất tốt / khá tốt",
        "hanzi": "很好",
        "pinyin": "hěn hǎo"
      },
      {
        "id": "hsk1-u04-numbers-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u04-numbers-w-从",
        "title": "从",
        "body": "Hán-Việt: Tòng\ntừ\n💡 Hai người (人 人) nối nhau, người sau đi 'theo' người trước, khởi hành 'từ' một nơi → 从.\nNét: Viết 人 bên trái nhỏ (phẩy → mác ngắn), rồi 人 bên phải (phẩy → mác). Mẹo: hai người xếp hàng, kẻ trước người sau.\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u04-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "从",
        "pinyin": "cóng",
        "hanViet": "Tòng",
        "mnemonic": "Hai người (人 人) nối nhau, người sau đi 'theo' người trước, khởi hành 'từ' một nơi → 从.",
        "strokeHint": "Viết 人 bên trái nhỏ (phẩy → mác ngắn), rồi 人 bên phải (phẩy → mác). Mẹo: hai người xếp hàng, kẻ trước người sau.",
        "meaningVi": "từ"
      },
      {
        "id": "hsk1-u04-numbers-w-错",
        "title": "错",
        "body": "Hán-Việt: Thác\nsai, nhầm lẫn\n💡 Thợ rèn dùng kim loại (钅) theo cách cũ kĩ ngày xưa (昔), làm lệch một chút là 'sai' → 错.\nNét: Viết 钅 bên trái trước (5 nét), rồi 昔 bên phải (廿 trên: ngang → sổ → sổ → ngang, rồi 日 dưới). Mẹo: kim loại bên trái, ngày xưa bên phải.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "错",
        "pinyin": "Cuò",
        "hanViet": "Thác",
        "mnemonic": "Thợ rèn dùng kim loại (钅) theo cách cũ kĩ ngày xưa (昔), làm lệch một chút là 'sai' → 错.",
        "strokeHint": "Viết 钅 bên trái trước (5 nét), rồi 昔 bên phải (廿 trên: ngang → sổ → sổ → ngang, rồi 日 dưới). Mẹo: kim loại bên trái, ngày xưa bên phải.",
        "meaningVi": "sai, nhầm lẫn"
      },
      {
        "id": "hsk1-u04-numbers-w-打",
        "title": "打",
        "body": "Hán-Việt: Đả\nđánh, làm, gọi (điện)\n💡 Tay (扌) cầm búa nện cái đinh (丁) → 'đánh, ra tay làm' = 打.\nNét: Viết 扌 bên trái (ngang → sổ-móc → hất), rồi 丁 bên phải (ngang → sổ-móc). Mẹo: tay trái, đinh phải.",
        "hanzi": "打",
        "pinyin": "dá",
        "hanViet": "Đả",
        "mnemonic": "Tay (扌) cầm búa nện cái đinh (丁) → 'đánh, ra tay làm' = 打.",
        "strokeHint": "Viết 扌 bên trái (ngang → sổ-móc → hất), rồi 丁 bên phải (ngang → sổ-móc). Mẹo: tay trái, đinh phải.",
        "meaningVi": "đánh, làm, gọi (điện)"
      }
    ]
  },
  {
    "chapterId": "hsk1-u05-numbers",
    "title": "Bài học · HSK 1 Đơn 5",
    "slides": [
      {
        "id": "hsk1-u05-numbers-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u05-numbers-vocab"
        ],
        "body": "· 等 děng (Đẳng) — đợi, chờ; hạng, bằng nhau\n· 弟 dì (Đệ) — em trai, em\n· 弟弟 dì di — em trai\n· 第 dì (Đệ) — thứ (đánh số thứ tự)\n· 第二 dì èr (Đệ Nhị) — thứ hai\n· 点 diǎn (Điểm) — giờ\n· 电 diàn (Điện) — điện; điện lực\n· 电话 diàn huà (Điện Thoại) — điện thoại\n· 电脑 diàn nǎo (Điện Não) — máy tính\n· 电视 diàn shì (Điện Thị) — truyền hình\n· 电视机 diàn shì jī (Điện Thị Cơ) — máy thu hình\n· 电影 diàn yǐng (Điện Ảnh) — phim\n· 电影院 diàn yǐng yuàn (Điện Ảnh Viện) — rạp chiếu phim\n· 东 Dōng (Đông) — phía đông\n· 东边 dōng bian (Đông Biên) — hướng đông\n· 东西 dōng xī (Đông Tây) — đông và tây\n· 动 dòng (Động) — chuyển động, làm\n· 动作 dòng zuò (Động Tác) — chuyển động"
      },
      {
        "id": "hsk1-u05-numbers-s-grammar",
        "title": "Số + lượng từ 个",
        "teachesConcepts": [
          "hsk1-u05-numbers-grammar"
        ],
        "body": "Số + 个 + danh từ (người/vật thường gặp).\n\n三个人 (sān ge rén) — ba người",
        "hanzi": "三个人",
        "pinyin": "sān ge rén"
      },
      {
        "id": "hsk1-u05-numbers-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u05-numbers-w-等",
        "title": "等",
        "body": "Hán-Việt: Đẳng\nđợi, chờ; hạng, bằng nhau\n💡 Cầm thẻ tre (竹) ngồi ở công đường (寺) xếp hàng 'đợi, chờ' đến lượt → 等.\nNét: Viết bộ trúc 竹 trên (hai cụm phẩy-ngang-chấm), rồi 寺 dưới (土 trên → 寸 dưới). Mẹo: thẻ tre trên, ngồi chùa chờ dưới.",
        "teachesConcepts": [
          "hsk1-u05-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "等",
        "pinyin": "děng",
        "hanViet": "Đẳng",
        "mnemonic": "Cầm thẻ tre (竹) ngồi ở công đường (寺) xếp hàng 'đợi, chờ' đến lượt → 等.",
        "strokeHint": "Viết bộ trúc 竹 trên (hai cụm phẩy-ngang-chấm), rồi 寺 dưới (土 trên → 寸 dưới). Mẹo: thẻ tre trên, ngồi chùa chờ dưới.",
        "meaningVi": "đợi, chờ; hạng, bằng nhau"
      },
      {
        "id": "hsk1-u05-numbers-w-弟",
        "title": "弟",
        "body": "Hán-Việt: Đệ\nem trai, em\n💡 Sợi dây quấn quanh cây cung (弓) theo thứ tự trên xuống dưới (丷) → người quấn theo sau là 'em' = 弟.\nNét: Viết hai chấm rẽ trên (chấm trái → chấm phải), rồi thân giữa, phần 弓 và nét sổ-móc xuyên cuối. Mẹo: dây cuốn cung từ trên xuống.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "弟",
        "pinyin": "dì",
        "hanViet": "Đệ",
        "mnemonic": "Sợi dây quấn quanh cây cung (弓) theo thứ tự trên xuống dưới (丷) → người quấn theo sau là 'em' = 弟.",
        "strokeHint": "Viết hai chấm rẽ trên (chấm trái → chấm phải), rồi thân giữa, phần 弓 và nét sổ-móc xuyên cuối. Mẹo: dây cuốn cung từ trên xuống.",
        "meaningVi": "em trai, em"
      },
      {
        "id": "hsk1-u05-numbers-w-弟弟",
        "title": "弟弟",
        "body": "em trai\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "弟弟",
        "pinyin": "dì di",
        "meaningVi": "em trai"
      }
    ]
  },
  {
    "chapterId": "hsk1-u06-greetings",
    "title": "Bài học · HSK 1 Đơn 6",
    "slides": [
      {
        "id": "hsk1-u06-greetings-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u06-greetings-vocab"
        ],
        "body": "· 都 Dū (Đô) — đều, tất cả; thủ đô\n· 读 dòu (Độc) — đọc\n· 读书 dú shū (Độc Thư) — đọc sách\n· 对 duì (Đối) — đúng; đối với, đối diện\n· 对不起 duì bu qǐ (Đối Bất Khởi) — Tôi xin lỗi\n· 多 duō (Đa) — nhiều\n· 多少 duō shǎo (Đa Thiểu) — số lượng\n· 饿 è (Ngạ) — đói, đói bụng\n· 儿子 ér zi (Nhi Tử) — con trai\n· 二 èr (Nhị) — hai, số 2\n· 饭 fàn (Phạn) — cơm, bữa cơm\n· 饭店 fàn diàn (Phạn Điếm) — nhà hàng\n· 房间 fáng jiān (Phòng Gian) — phòng\n· 房子 fáng zi (Phòng Tử) — nhà\n· 放 fàng (Phóng) — đặt để; thả; phát ra\n· 放假 fàng jià (Phóng Giá) — nghỉ lễ hoặc kỳ nghỉ\n· 放学 fàng xué (Phóng Học) — tan học\n· 飞 fēi (Phi) — bay"
      },
      {
        "id": "hsk1-u06-greetings-s-grammar",
        "title": "Câu hỏi 呢",
        "teachesConcepts": [
          "hsk1-u06-greetings-grammar"
        ],
        "body": "Hỏi lại / tiếp: …你呢？\n\n我很好，你呢 (wǒ hěn hǎo, nǐ ne) — Tôi khỏe, còn bạn?",
        "hanzi": "我很好，你呢",
        "pinyin": "wǒ hěn hǎo, nǐ ne"
      },
      {
        "id": "hsk1-u06-greetings-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u06-greetings-w-都",
        "title": "都",
        "body": "Hán-Việt: Đô\nđều, tất cả; thủ đô\n💡 Mọi kẻ (者) đều dồn về thành ấp (阝) đông đúc → gom lại 'tất cả, đều' → 都.\nNét: Viết 者 bên trái (土 → 丿 → 日), rồi 阝 bên phải (gập-cong → sổ). Mẹo: người ấy bên trái, thành ấp bên phải.",
        "teachesConcepts": [
          "hsk1-u06-greetings-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "都",
        "pinyin": "Dū",
        "hanViet": "Đô",
        "mnemonic": "Mọi kẻ (者) đều dồn về thành ấp (阝) đông đúc → gom lại 'tất cả, đều' → 都.",
        "strokeHint": "Viết 者 bên trái (土 → 丿 → 日), rồi 阝 bên phải (gập-cong → sổ). Mẹo: người ấy bên trái, thành ấp bên phải.",
        "meaningVi": "đều, tất cả; thủ đô"
      },
      {
        "id": "hsk1-u06-greetings-w-读",
        "title": "读",
        "body": "Hán-Việt: Độc\nđọc\n💡 Cất lời (讠) rao theo chữ như người rao bán (卖) hàng → đọc thành tiếng = 读.\nNét: Viết 讠 bên trái (chấm → ngang-gập-hất), rồi 卖 bên phải (十 → 头 dạng dưới). Mẹo: lời bên trái, chữ rao bên phải.",
        "hanzi": "读",
        "pinyin": "dòu",
        "hanViet": "Độc",
        "mnemonic": "Cất lời (讠) rao theo chữ như người rao bán (卖) hàng → đọc thành tiếng = 读.",
        "strokeHint": "Viết 讠 bên trái (chấm → ngang-gập-hất), rồi 卖 bên phải (十 → 头 dạng dưới). Mẹo: lời bên trái, chữ rao bên phải.",
        "meaningVi": "đọc"
      },
      {
        "id": "hsk1-u06-greetings-w-读书",
        "title": "读书",
        "body": "Hán-Việt: Độc Thư\nđọc sách",
        "hanzi": "读书",
        "pinyin": "dú shū",
        "hanViet": "Độc Thư",
        "meaningVi": "đọc sách"
      }
    ]
  },
  {
    "chapterId": "hsk1-u07-family",
    "title": "Bài học · HSK 1 Đơn 7",
    "slides": [
      {
        "id": "hsk1-u07-family-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u07-family-vocab"
        ],
        "body": "· 飞机 fēi jī (Phi Cơ) — máy bay\n· 非常 fēi cháng (Phi Thường) — rất\n· 分 fēn (Phân) — phút\n· 风 fēng (Phong) — gió\n· 干 gān (Cán) — già, cũ\n· 干净 gān jìng (Cán Tịnh) — sạch\n· 干什么 gàn shén me (Cán Thập Ma) — bạn đang làm gì?\n· 高 Gāo (Cao) — cao\n· 高兴 gāo xìng (Cao Hứng) — vui\n· 告诉 gào sù (Cáo Tố) — khởi kiện\n· 哥 gē (Ca) — anh trai\n· 哥哥 gē ge — anh trai\n· 歌 gē (Ca) — bài hát, ca khúc\n· 个 gě (Cá) — cái, chiếc (lượng từ)\n· 给 gěi (Cấp) — cho, đưa cho\n· 跟 gēn (Cân) — gót chân\n· 工人 gōng rén (Công Nhân) — công nhân\n· 工作 gōng zuò (Công Tác) — làm việc"
      },
      {
        "id": "hsk1-u07-family-s-grammar",
        "title": "这 / 那",
        "teachesConcepts": [
          "hsk1-u07-family-grammar"
        ],
        "body": "这 cái này · 那 cái kia (+ danh từ).\n\n这个 (zhè ge) — cái này",
        "hanzi": "这个",
        "pinyin": "zhè ge"
      },
      {
        "id": "hsk1-u07-family-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u07-family-w-飞机",
        "title": "飞机",
        "body": "Hán-Việt: Phi Cơ\nmáy bay\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u07-family-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "飞机",
        "pinyin": "fēi jī",
        "hanViet": "Phi Cơ",
        "meaningVi": "máy bay"
      },
      {
        "id": "hsk1-u07-family-w-非常",
        "title": "非常",
        "body": "Hán-Việt: Phi Thường\nrất\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "非常",
        "pinyin": "fēi cháng",
        "hanViet": "Phi Thường",
        "meaningVi": "rất"
      },
      {
        "id": "hsk1-u07-family-w-分",
        "title": "分",
        "body": "Hán-Việt: Phân\nphút\n💡 Con dao (刀) bổ xuống, tách (八) vật làm đôi → 'chia/phút' = 分.\nNét: Viết 八 trên (phẩy → mác tẽ ra), rồi 刀 dưới (gập-móc → phẩy). Mẹo: tẽ đôi ở trên, dao chém ở dưới.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "分",
        "pinyin": "fēn",
        "hanViet": "Phân",
        "mnemonic": "Con dao (刀) bổ xuống, tách (八) vật làm đôi → 'chia/phút' = 分.",
        "strokeHint": "Viết 八 trên (phẩy → mác tẽ ra), rồi 刀 dưới (gập-móc → phẩy). Mẹo: tẽ đôi ở trên, dao chém ở dưới.",
        "meaningVi": "phút"
      }
    ]
  },
  {
    "chapterId": "hsk1-u08-place",
    "title": "Bài học · HSK 1 Đơn 8",
    "slides": [
      {
        "id": "hsk1-u08-place-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u08-place-vocab"
        ],
        "body": "· 关 Guān (Quan) — đóng (cửa); liên quan\n· 关上 guān shàng (Quan Thượng) — đóng (cửa)\n· 贵 guì (Quý) — đắt, mắc; quý giá\n· 国 Guó (Quốc) — nước, quốc gia\n· 国家 guó jiā (Quốc Gia) — quốc gia\n· 国外 guó wài (Quốc Ngoại) — ở nước ngoài\n· 过 Guō (Quá) — qua, vượt qua, trải qua\n· 还 Huán (Hoàn) — vẫn, còn\n· 还是 hái shi (Hoàn Thị) — vẫn (như trước)\n· 还有 hái yǒu (Hoàn Hữu) — vẫn còn\n· 孩子 hái zi (Hài Tử) — trẻ em\n· 汉语 Hàn yǔ (Hán Ngữ) — Ngôn ngữ tiếng Trung\n· 汉字 hàn zì (Hán Tự) — chữ Hán\n· 好 hǎo (Hảo) — tốt\n· 好吃 hǎo chī (Hảo Ngật) — ngon\n· 好看 hǎo kàn (Hảo Khán) — ưa nhìn\n· 好听 hǎo tīng (Hảo Thính) — nghe hay\n· 好玩儿 hǎo wán r (Hảo Ngoạn Nhi) — biến thể er hoá của 好玩[hao3 wan2]"
      },
      {
        "id": "hsk1-u08-place-s-grammar",
        "title": "有没有",
        "teachesConcepts": [
          "hsk1-u08-place-grammar"
        ],
        "body": "Có … không? — có/không có.\n\n有没有水 (yǒu méi yǒu shuǐ) — Có nước không?",
        "hanzi": "有没有水",
        "pinyin": "yǒu méi yǒu shuǐ"
      },
      {
        "id": "hsk1-u08-place-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u08-place-w-关",
        "title": "关",
        "body": "Hán-Việt: Quan\nđóng (cửa); liên quan\n💡 Hai cánh (丷) khép lại che cả khoảng trời (天) → 'đóng lại, liên quan' = 关.\nNét: Viết 丷 trên (chấm trái → chấm phải), rồi 天 (ngang → ngang → phẩy → mác). Mẹo: khép hai cánh, che khoảng trời.",
        "teachesConcepts": [
          "hsk1-u08-place-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "关",
        "pinyin": "Guān",
        "hanViet": "Quan",
        "mnemonic": "Hai cánh (丷) khép lại che cả khoảng trời (天) → 'đóng lại, liên quan' = 关.",
        "strokeHint": "Viết 丷 trên (chấm trái → chấm phải), rồi 天 (ngang → ngang → phẩy → mác). Mẹo: khép hai cánh, che khoảng trời.",
        "meaningVi": "đóng (cửa); liên quan"
      },
      {
        "id": "hsk1-u08-place-w-关上",
        "title": "关上",
        "body": "Hán-Việt: Quan Thượng\nđóng (cửa)",
        "hanzi": "关上",
        "pinyin": "guān shàng",
        "hanViet": "Quan Thượng",
        "meaningVi": "đóng (cửa)"
      },
      {
        "id": "hsk1-u08-place-w-贵",
        "title": "贵",
        "body": "Hán-Việt: Quý\nđắt, mắc; quý giá\n💡 Thứ cất kỹ trên cao (phần trên) lại gắn nhiều tiền của (贝) → giá 'đắt, quý' = 贵.\nNét: Viết phần trên (sổ → ngang-gập → ngang → sổ → ngang), rồi 贝 dưới (sổ → gập → hai ngang → phẩy → chấm). Mẹo: đồ quý trên, đống tiền dưới.",
        "hanzi": "贵",
        "pinyin": "guì",
        "hanViet": "Quý",
        "mnemonic": "Thứ cất kỹ trên cao (phần trên) lại gắn nhiều tiền của (贝) → giá 'đắt, quý' = 贵.",
        "strokeHint": "Viết phần trên (sổ → ngang-gập → ngang → sổ → ngang), rồi 贝 dưới (sổ → gập → hai ngang → phẩy → chấm). Mẹo: đồ quý trên, đống tiền dưới.",
        "meaningVi": "đắt, mắc; quý giá"
      }
    ]
  },
  {
    "chapterId": "hsk1-u09-food",
    "title": "Bài học · HSK 1 Đơn 9",
    "slides": [
      {
        "id": "hsk1-u09-food-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u09-food-vocab"
        ],
        "body": "· 号 háo (Hiệu) — số hiệu\n· 喝 hē (Hát) — uống\n· 和 hé (Hoà) — già, cũ\n· 很 hěn (Ngận) — rất\n· 后 Hòu (Hậu) — sau, phía sau\n· 后边 hòu bian (Hậu Biên) — phía sau\n· 后天 hòu tiān (Hậu Thiên) — ngày mốt\n· 花 Huā (Hoa) — hoa\n· 话 huà (Thoại) — lời nói, câu nói\n· 坏 huài (Hoại) — xấu, tệ\n· 回 huí (Hồi) — quay lại, trở về\n· 回答 huí dá (Hồi Đáp) — trả lời\n· 回到 huí dào (Hồi Đáo) — trở về\n· 回家 huí jiā (Hồi Gia) — trở về nhà\n· 回来 huí lai (Hồi Lai) — trở về\n· 回去 huí qu (Hồi Khứ) — trở về\n· 会 huì (Hội) — có thể\n· 火车 huǒ chē (Hoả Xa) — tàu hỏa"
      },
      {
        "id": "hsk1-u09-food-s-grammar",
        "title": "在 — ở / đang",
        "teachesConcepts": [
          "hsk1-u09-food-grammar"
        ],
        "body": "在 + nơi / 在 + V — đang làm.\n\n在学校 (zài xuéxiào) — ở trường",
        "hanzi": "在学校",
        "pinyin": "zài xuéxiào"
      },
      {
        "id": "hsk1-u09-food-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u09-food-w-号",
        "title": "号",
        "body": "Hán-Việt: Hiệu\nsố hiệu\n💡 Mở miệng (口) hô lớn, hơi (丂) ngân dài → 'hô hiệu, đánh số' = 号.\nNét: Viết 口 trên (3 nét), rồi 丂 dưới (ngang → gập-móc kéo ngang dài). Mẹo: miệng hô trên, tiếng ngân dưới.\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u09-food-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "号",
        "pinyin": "háo",
        "hanViet": "Hiệu",
        "mnemonic": "Mở miệng (口) hô lớn, hơi (丂) ngân dài → 'hô hiệu, đánh số' = 号.",
        "strokeHint": "Viết 口 trên (3 nét), rồi 丂 dưới (ngang → gập-móc kéo ngang dài). Mẹo: miệng hô trên, tiếng ngân dưới.",
        "meaningVi": "số hiệu"
      },
      {
        "id": "hsk1-u09-food-w-喝",
        "title": "喝",
        "body": "Hán-Việt: Hát\nuống\n💡 Miệng (口) há ra, ngửa cổ nuốt ực (曷) chất lỏng → 'uống' = 喝.\nNét: Viết 口 bên trái trước (3 nét), rồi 曷 bên phải (日 trên + phần dưới). Mẹo: miệng nhỏ bên trái, ngụm to bên phải.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "喝",
        "pinyin": "hē",
        "hanViet": "Hát",
        "mnemonic": "Miệng (口) há ra, ngửa cổ nuốt ực (曷) chất lỏng → 'uống' = 喝.",
        "strokeHint": "Viết 口 bên trái trước (3 nét), rồi 曷 bên phải (日 trên + phần dưới). Mẹo: miệng nhỏ bên trái, ngụm to bên phải.",
        "meaningVi": "uống"
      },
      {
        "id": "hsk1-u09-food-w-和",
        "title": "和",
        "body": "Hán-Việt: Hoà\ngià, cũ\n💡 Lúa (禾) chia đều cho mỗi miệng (口) ăn → mọi người 'hoà thuận', nối 'và' = 和.\nNét: Viết 禾 bên trái (phẩy → ngang → sổ → phẩy → mác), rồi 口 bên phải. Mẹo: lúa bên trái, miệng bên phải.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "和",
        "pinyin": "hé",
        "hanViet": "Hoà",
        "mnemonic": "Lúa (禾) chia đều cho mỗi miệng (口) ăn → mọi người 'hoà thuận', nối 'và' = 和.",
        "strokeHint": "Viết 禾 bên trái (phẩy → ngang → sổ → phẩy → mác), rồi 口 bên phải. Mẹo: lúa bên trái, miệng bên phải.",
        "meaningVi": "già, cũ"
      }
    ]
  },
  {
    "chapterId": "hsk1-u10-family",
    "title": "Bài học · HSK 1 Đơn 10",
    "slides": [
      {
        "id": "hsk1-u10-family-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u10-family-vocab"
        ],
        "body": "· 机场 jī chǎng (Cơ Trường) — sân bay\n· 机票 jī piào (Cơ Phiếu) — vé máy bay\n· 鸡蛋 jī dàn (Kê Đản) — trứng (gà)\n· 几 jī (Kỷ) — nhỏ\n· 记 jì (Ký) — ghi, nhớ, ghi chép\n· 记得 jì de (Ký Đắc) — nhớ\n· 记住 jì zhu (Ký Trú) — nhớ\n· 家 jiā (Gia) — nhà, gia đình\n· 家里 jiā lǐ (Gia Lý) — nhà\n· 家人 jiā rén (Gia Nhân) — thành viên gia đình\n· 间 jiān (Gian) — gian, phòng\n· 见 jiàn (Kiến) — thấy, gặp\n· 见面 jiàn miàn (Kiến Diện) — gặp mặt\n· 叫 jiào (Khiếu) — gọi, kêu\n· 教 Jiào (Giáo) — dạy, giảng dạy\n· 教学楼 jiào xué lóu (Giáo Học Lâu) — tòa nhà trường học\n· 介绍 jiè shào (Giới Thiệu) — giới thiệu (ai với ai)\n· 姐 jiě (Tỉ) — chị, chị gái"
      },
      {
        "id": "hsk1-u10-family-s-grammar",
        "title": "了 (hoàn thành)",
        "teachesConcepts": [
          "hsk1-u10-family-grammar"
        ],
        "body": "V + 了 — đã / vừa xong (khởi động).\n\n吃了 (chī le) — đã ăn",
        "hanzi": "吃了",
        "pinyin": "chī le"
      },
      {
        "id": "hsk1-u10-family-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u10-family-w-机场",
        "title": "机场",
        "body": "Hán-Việt: Cơ Trường\nsân bay\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u10-family-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "机场",
        "pinyin": "jī chǎng",
        "hanViet": "Cơ Trường",
        "meaningVi": "sân bay"
      },
      {
        "id": "hsk1-u10-family-w-机票",
        "title": "机票",
        "body": "Hán-Việt: Cơ Phiếu\nvé máy bay\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "机票",
        "pinyin": "jī piào",
        "hanViet": "Cơ Phiếu",
        "meaningVi": "vé máy bay"
      },
      {
        "id": "hsk1-u10-family-w-鸡蛋",
        "title": "鸡蛋",
        "body": "Hán-Việt: Kê Đản\ntrứng (gà)\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "鸡蛋",
        "pinyin": "jī dàn",
        "hanViet": "Kê Đản",
        "meaningVi": "trứng (gà)"
      }
    ]
  },
  {
    "chapterId": "hsk1-u11-numbers",
    "title": "Bài học · HSK 1 Đơn 11",
    "slides": [
      {
        "id": "hsk1-u11-numbers-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u11-numbers-vocab"
        ],
        "body": "· 姐姐 jiě jie — chị gái\n· 今年 jīn nián (Kim Niên) — năm nay\n· 今天 jīn tiān (Kim Thiên) — hôm nay\n· 进 jìn (Tiến) — vào, tiến vào\n· 进来 jìn lái (Tiến Lai) — đến\n· 进去 jìn qù (Tiến Khứ) — đi vào\n· 九 jiǔ (Cửu) — chín, số 9\n· 就 jiù (Tựu) — liền, ngay, thì\n· 觉得 jué de (Giác Đắc) — nghĩ rằng ...\n· 开 kāi (Khai) — mở, khai mở\n· 开车 kāi chē (Khai Xa) — lái xe\n· 开会 kāi huì (Khai Hội) — tổ chức cuộc họp\n· 开玩笑 kāi wán xiào (Khai Ngoạn Tiếu) — đùa giỡn; chế nhạo; nói đùa\n· 看 kān (Khán) — nhìn, xem, coi\n· 看病 kàn bìng (Khán Bệnh) — đi khám bệnh\n· 看到 kàn dào (Khán Đáo) — nhìn thấy\n· 看见 kàn jiàn (Khán Kiến) — nhìn thấy\n· 考 kǎo (Khảo) — thi, khảo sát"
      },
      {
        "id": "hsk1-u11-numbers-s-grammar",
        "title": "Câu với 是 (thì là)",
        "teachesConcepts": [
          "hsk1-u11-numbers-grammar"
        ],
        "body": "A + 是 + B — giới thiệu / nhận diện.\n\n我是学生 (wǒ shì xuésheng) — Tôi là học sinh.",
        "hanzi": "我是学生",
        "pinyin": "wǒ shì xuésheng"
      },
      {
        "id": "hsk1-u11-numbers-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u11-numbers-w-姐姐",
        "title": "姐姐",
        "body": "chị gái\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u11-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "姐姐",
        "pinyin": "jiě jie",
        "meaningVi": "chị gái"
      },
      {
        "id": "hsk1-u11-numbers-w-今年",
        "title": "今年",
        "body": "Hán-Việt: Kim Niên\nnăm nay\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "今年",
        "pinyin": "jīn nián",
        "hanViet": "Kim Niên",
        "meaningVi": "năm nay"
      },
      {
        "id": "hsk1-u11-numbers-w-今天",
        "title": "今天",
        "body": "Hán-Việt: Kim Thiên\nhôm nay\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "今天",
        "pinyin": "jīn tiān",
        "hanViet": "Kim Thiên",
        "meaningVi": "hôm nay"
      }
    ]
  },
  {
    "chapterId": "hsk1-u12-family",
    "title": "Bài học · HSK 1 Đơn 12",
    "slides": [
      {
        "id": "hsk1-u12-family-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u12-family-vocab"
        ],
        "body": "· 考试 kǎo shì (Khảo Thí) — dự thi\n· 渴 kě (Khát) — khát nước\n· 课 kè (Khoá) — bài học, tiết học\n· 课本 kè běn (Khoá Bản) — sách giáo khoa\n· 课文 kè wén (Khoá Văn) — bài đọc\n· 口 kǒu (Khẩu) — miệng\n· 块 kuài (Khối) — cục, miếng, đồng\n· 快 kuài (Khoái) — nhanh\n· 来 lái (Lai) — đến, tới\n· 来到 lái dào (Lai Đáo) — đến; tới\n· 老 lǎo (Lão) — già, lớn tuổi\n· 老人 lǎo rén (Lão Nhân) — ông già hoặc bà già\n· 老师 lǎo shī (Lão Sư) — giáo viên\n· 了 le (Liễu) — thông suốt, xong\n· 累 lěi (Luỹ) — chồng chất, tích dồn (lěi)\n· 冷 Lěng (Lãnh) — lạnh, rét\n· 里 lǐ (Lý) — bên trong\n· 里边 lǐ bian (Lý Biên) — bên trong"
      },
      {
        "id": "hsk1-u12-family-s-grammar",
        "title": "Câu hỏi với 吗",
        "teachesConcepts": [
          "hsk1-u12-family-grammar"
        ],
        "body": "Thêm 吗 cuối câu khẳng định để hỏi có/không.\n\n你好吗 (nǐ hǎo ma) — Bạn khỏe không?",
        "hanzi": "你好吗",
        "pinyin": "nǐ hǎo ma"
      },
      {
        "id": "hsk1-u12-family-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u12-family-w-考试",
        "title": "考试",
        "body": "Hán-Việt: Khảo Thí\ndự thi\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u12-family-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "考试",
        "pinyin": "kǎo shì",
        "hanViet": "Khảo Thí",
        "meaningVi": "dự thi"
      },
      {
        "id": "hsk1-u12-family-w-渴",
        "title": "渴",
        "body": "Hán-Việt: Khát\nkhát nước\n💡 Cạn nước (氵), miệng há kêu (曷) đòi uống → 'khát' = 渴.\nNét: Viết 氵 bên trái (3 chấm), rồi 曷 bên phải (日 trên phần dưới). Mẹo: thiếu nước bên trái, miệng kêu khô bên phải.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "渴",
        "pinyin": "kě",
        "hanViet": "Khát",
        "mnemonic": "Cạn nước (氵), miệng há kêu (曷) đòi uống → 'khát' = 渴.",
        "strokeHint": "Viết 氵 bên trái (3 chấm), rồi 曷 bên phải (日 trên phần dưới). Mẹo: thiếu nước bên trái, miệng kêu khô bên phải.",
        "meaningVi": "khát nước"
      },
      {
        "id": "hsk1-u12-family-w-课",
        "title": "课",
        "body": "Hán-Việt: Khoá\nbài học, tiết học\n💡 Thầy dùng lời nói (讠) gặt hái thành quả (果) cho trò → 'bài học' = 课.\nNét: Viết 讠 bên trái (chấm → gập → ngang), rồi 果 bên phải (sổ → ngang-gập → ngang → ngang → sổ → phẩy → mác). Mẹo: lời nói trước, trái quả tri thức sau.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "课",
        "pinyin": "kè",
        "hanViet": "Khoá",
        "mnemonic": "Thầy dùng lời nói (讠) gặt hái thành quả (果) cho trò → 'bài học' = 课.",
        "strokeHint": "Viết 讠 bên trái (chấm → gập → ngang), rồi 果 bên phải (sổ → ngang-gập → ngang → ngang → sổ → phẩy → mác). Mẹo: lời nói trước, trái quả tri thức sau.",
        "meaningVi": "bài học, tiết học"
      }
    ]
  },
  {
    "chapterId": "hsk1-u13-numbers",
    "title": "Bài học · HSK 1 Đơn 13",
    "slides": [
      {
        "id": "hsk1-u13-numbers-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u13-numbers-vocab"
        ],
        "body": "· 两 liǎng (Lưỡng) — hai\n· 零 líng (Linh) — số không\n· 六 liù (Lục) — sáu, số 6\n· 楼 Lóu (Lâu) — toà nhà, lầu, tầng\n· 楼上 lóu shàng (Lâu Thượng) — tầng trên\n· 楼下 lóu xià (Lâu Hạ) — tầng dưới\n· 路 Lù (Lộ) — đường, con đường, lối đi\n· 路口 lù kǒu (Lộ Khẩu) — giao lộ\n· 路上 lù shang (Lộ Thượng) — ở trên\n· 妈 mā (Ma) — mẹ\n· 妈妈 mā ma — mẹ\n· 马路 mǎ lù (Mã Lộ) — đường phố\n· 马上 mǎ shàng (Mã Thượng) — ngay lập tức\n· 吗 má (Mạ) — trợ từ nghi vấn\n· 买 mǎi (Mãi) — mua\n· 慢 màn (Mạn) — chậm, chậm chạp\n· 忙 máng (Mang) — bận, bận rộn\n· 毛 Máo (mao) — họ [Mao2]"
      },
      {
        "id": "hsk1-u13-numbers-s-grammar",
        "title": "Phủ định 不",
        "teachesConcepts": [
          "hsk1-u13-numbers-grammar"
        ],
        "body": "不 + động từ / tính từ — không làm / không …\n\n不是 (bú shì) — không phải",
        "hanzi": "不是",
        "pinyin": "bú shì"
      },
      {
        "id": "hsk1-u13-numbers-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u13-numbers-w-两",
        "title": "两",
        "body": "Hán-Việt: Lưỡng\nhai\n💡 Trong khung xe có HAI người ngồi song song - LƯỠNG: hai (đi với lượng từ: 两份, 两百).\nNét: Ngang trên, sổ trái, ngang-gập-móc, rồi hai chữ 人 nhỏ bên trong.\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u13-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "两",
        "pinyin": "liǎng",
        "hanViet": "Lưỡng",
        "mnemonic": "Trong khung xe có HAI người ngồi song song - LƯỠNG: hai (đi với lượng từ: 两份, 两百).",
        "strokeHint": "Ngang trên, sổ trái, ngang-gập-móc, rồi hai chữ 人 nhỏ bên trong.",
        "meaningVi": "hai"
      },
      {
        "id": "hsk1-u13-numbers-w-零",
        "title": "零",
        "body": "Hán-Việt: Linh\nsố không\n💡 Bộ Vũ 雨 (mưa) rơi từng hạt lẻ tẻ → 'lẻ', 'vụn', và cả số '0'.\nNét: Viết bộ Vũ 雨 trên trước, rồi 令 xuống dưới.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "零",
        "pinyin": "líng",
        "hanViet": "Linh",
        "mnemonic": "Bộ Vũ 雨 (mưa) rơi từng hạt lẻ tẻ → 'lẻ', 'vụn', và cả số '0'.",
        "strokeHint": "Viết bộ Vũ 雨 trên trước, rồi 令 xuống dưới.",
        "meaningVi": "số không"
      },
      {
        "id": "hsk1-u13-numbers-w-六",
        "title": "六",
        "body": "Hán-Việt: Lục\nsáu, số 6\n💡 Cái nắp (亠) đậy trên, hai chân (八) chống dưới → mái nhà nhỏ, con số 'sáu' = 六.\nNét: Viết chấm trên → ngang, rồi phẩy (trái) → chấm (phải). Đúng 4 nét. Mẹo: chấm nóc, ngang mái, hai chân dạng ra.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "六",
        "pinyin": "liù",
        "hanViet": "Lục",
        "mnemonic": "Cái nắp (亠) đậy trên, hai chân (八) chống dưới → mái nhà nhỏ, con số 'sáu' = 六.",
        "strokeHint": "Viết chấm trên → ngang, rồi phẩy (trái) → chấm (phải). Đúng 4 nét. Mẹo: chấm nóc, ngang mái, hai chân dạng ra.",
        "meaningVi": "sáu, số 6"
      }
    ]
  },
  {
    "chapterId": "hsk1-u14-family",
    "title": "Bài học · HSK 1 Đơn 14",
    "slides": [
      {
        "id": "hsk1-u14-family-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u14-family-vocab"
        ],
        "body": "· 没 méi (Một) — không có\n· 没关系 méi guān xi (Một Quan Hệ) — không sao đâu\n· 没什么 méi shén me (Một Thập Ma) — không sao\n· 没事儿 méi shì r (Một Sự Nhi) — có thời gian rảnh\n· 没有 méi yǒu (Một Hữu) — không có\n· 妹 mèi (Muội) — em gái\n· 妹妹 mèi mei — em gái\n· 门 Mén (Môn) — cửa, cổng\n· 门口 mén kǒu (Môn Khẩu) — cửa ra vào\n· 门票 mén piào (Môn Phiếu) — vé (xem kịch, rạp chiếu phim, v.v.)\n· 们 men (Môn) — (đuôi số nhiều)\n· 米饭 mǐ fàn (Mễ Phạn) — đã nấu\n· 面包 miàn bāo (Diện Bao) — bánh mì\n· 面条儿 miàn tiáo r (Diện Điều Nhi) — biến thể er hoá của 麵條\n· 名字 míng zi (Danh Tự) — tên (của người hoặc vật)\n· 明白 míng bai (Minh Bạch) — rõ ràng\n· 明年 míng nián (Minh Niên) — năm sau\n· 明天 míng tiān (Minh Thiên) — ngày mai"
      },
      {
        "id": "hsk1-u14-family-s-grammar",
        "title": "很 + tính từ",
        "teachesConcepts": [
          "hsk1-u14-family-grammar"
        ],
        "body": "很 thường đứng trước tính từ, không nhấn “rất” quá mạnh.\n\n很好 (hěn hǎo) — rất tốt / khá tốt",
        "hanzi": "很好",
        "pinyin": "hěn hǎo"
      },
      {
        "id": "hsk1-u14-family-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u14-family-w-没",
        "title": "没",
        "body": "Hán-Việt: Một\nkhông có\n💡 Cây gậy (殳) rơi chìm mất dưới dòng nước (氵) → 'không còn, không có' = 没.\nNét: Viết 3 chấm nước 氵 bên trái (trên xuống), rồi 殳 bên phải (gập-cong → chấm → ngang-gập → phẩy → mác). Mẹo: thả xuống nước là mất.\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u14-family-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "没",
        "pinyin": "méi",
        "hanViet": "Một",
        "mnemonic": "Cây gậy (殳) rơi chìm mất dưới dòng nước (氵) → 'không còn, không có' = 没.",
        "strokeHint": "Viết 3 chấm nước 氵 bên trái (trên xuống), rồi 殳 bên phải (gập-cong → chấm → ngang-gập → phẩy → mác). Mẹo: thả xuống nước là mất.",
        "meaningVi": "không có"
      },
      {
        "id": "hsk1-u14-family-w-没关系",
        "title": "没关系",
        "body": "Hán-Việt: Một Quan Hệ\nkhông sao đâu\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "没关系",
        "pinyin": "méi guān xi",
        "hanViet": "Một Quan Hệ",
        "meaningVi": "không sao đâu"
      },
      {
        "id": "hsk1-u14-family-w-没什么",
        "title": "没什么",
        "body": "Hán-Việt: Một Thập Ma\nkhông sao\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "没什么",
        "pinyin": "méi shén me",
        "hanViet": "Một Thập Ma",
        "meaningVi": "không sao"
      }
    ]
  },
  {
    "chapterId": "hsk1-u15-numbers",
    "title": "Bài học · HSK 1 Đơn 15",
    "slides": [
      {
        "id": "hsk1-u15-numbers-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u15-numbers-vocab"
        ],
        "body": "· 拿 ná (Nã) — già, cũ\n· 哪 nǎ (Na) — nào, đâu (nghi vấn)\n· 哪儿 nǎ r (Na Nhi) — ở đâu?\n· 哪里 nǎ lǐ (Na Lý) — ở đâu?\n· 哪些 nǎ xiē (Na Ta) — những cái nào?\n· 那 Nā (Na) — kia, đó\n· 那边 nà bian (Na Biên) — đằng kia\n· 那儿 nà r (Na Nhi) — ở đó\n· 那里 nà li (Na Lý) — ở đó; nơi đó\n· 那些 nà xiē (Na Ta) — những cái đó\n· 奶 nǎi (Nãi) — sữa\n· 奶奶 nǎi nai — bà (bà nội)\n· 男 nán (Nam) — nam giới, con trai\n· 男孩儿 nán hái r (Nam Hài Nhi) — biến thể er hoá của 男孩[nan2 hai2]\n· 男朋友 nán péng you (Nam Bằng Hữu) — bạn trai\n· 男人 nán rén (Nam Nhân) — một người đàn ông\n· 男生 nán shēng (Nam Sinh) — nam sinh\n· 南 Nán (Nam) — hướng Nam"
      },
      {
        "id": "hsk1-u15-numbers-s-grammar",
        "title": "Số + lượng từ 个",
        "teachesConcepts": [
          "hsk1-u15-numbers-grammar"
        ],
        "body": "Số + 个 + danh từ (người/vật thường gặp).\n\n三个人 (sān ge rén) — ba người",
        "hanzi": "三个人",
        "pinyin": "sān ge rén"
      },
      {
        "id": "hsk1-u15-numbers-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u15-numbers-w-拿",
        "title": "拿",
        "body": "Hán-Việt: Nã\ngià, cũ\n💡 Hợp (合) các ngón của bàn tay (手) lại với nhau → động tác 'cầm, lấy' = 拿.\nNét: Viết 合 trên trước (人 chụp → 一 → 口), rồi 手 dưới (ngang → ngang → ngang → sổ-móc). Mẹo: khép tay trên, đặt bàn tay dưới.\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u15-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "拿",
        "pinyin": "ná",
        "hanViet": "Nã",
        "mnemonic": "Hợp (合) các ngón của bàn tay (手) lại với nhau → động tác 'cầm, lấy' = 拿.",
        "strokeHint": "Viết 合 trên trước (人 chụp → 一 → 口), rồi 手 dưới (ngang → ngang → ngang → sổ-móc). Mẹo: khép tay trên, đặt bàn tay dưới.",
        "meaningVi": "già, cũ"
      },
      {
        "id": "hsk1-u15-numbers-w-哪",
        "title": "哪",
        "body": "Hán-Việt: Na\nnào, đâu (nghi vấn)\n💡 Thêm cái miệng (口) vào chữ 'kia' (那) để bật ra câu hỏi → 'cái nào, ở đâu' = 哪.\nNét: Viết 口 bên trái trước (3 nét), rồi 那 bên phải (phần 冄 → tai phải 阝). Mẹo: miệng hỏi về cái 'kia'.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "哪",
        "pinyin": "nǎ",
        "hanViet": "Na",
        "mnemonic": "Thêm cái miệng (口) vào chữ 'kia' (那) để bật ra câu hỏi → 'cái nào, ở đâu' = 哪.",
        "strokeHint": "Viết 口 bên trái trước (3 nét), rồi 那 bên phải (phần 冄 → tai phải 阝). Mẹo: miệng hỏi về cái 'kia'.",
        "meaningVi": "nào, đâu (nghi vấn)"
      },
      {
        "id": "hsk1-u15-numbers-w-哪儿",
        "title": "哪儿",
        "body": "Hán-Việt: Na Nhi\nở đâu?",
        "hanzi": "哪儿",
        "pinyin": "nǎ r",
        "hanViet": "Na Nhi",
        "meaningVi": "ở đâu?"
      }
    ]
  },
  {
    "chapterId": "hsk1-u16-family",
    "title": "Bài học · HSK 1 Đơn 16",
    "slides": [
      {
        "id": "hsk1-u16-family-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u16-family-vocab"
        ],
        "body": "· 南边 nán bian (Nam Biên) — phía nam\n· 难 nán (Nan) — khó, gian nan\n· 呢 ne (Ni) — trợ từ ngữ khí (hỏi lại / tiếp diễn)\n· 能 Néng (Năng) — có thể, được\n· 你 nǐ (Nễ) — bạn, ngươi\n· 你们 nǐ men (Nễ Môn) — các bạn (số nhiều)\n· 年 Nián (Niên) — năm\n· 您 nín (Nâm) — ngài (bạn - kính ngữ)\n· 牛奶 niú nǎi (Ngưu Nãi) — sữa bò\n· 女 nǚ (Nữ) — nữ, phụ nữ, con gái\n· 女儿 nǚ ér (Nữ Nhi) — con gái\n· 女孩儿 nǚ hái r (Nữ Hài Nhi) — biến thể er hoá của 女孩[nu:3 hai2]\n· 女朋友 nǚ péng you (Nữ Bằng Hữu) — bạn gái\n· 女人 nǚ rén (Nữ Nhân) — phụ nữ\n· 女生 nǚ shēng (Nữ Sinh) — nữ sinh\n· 旁边 páng biān (Bàng Biên) — bên\n· 跑 páo (Bào) — chạy\n· 朋友 péng you (Bằng Hữu) — bạn"
      },
      {
        "id": "hsk1-u16-family-s-grammar",
        "title": "Câu hỏi 呢",
        "teachesConcepts": [
          "hsk1-u16-family-grammar"
        ],
        "body": "Hỏi lại / tiếp: …你呢？\n\n我很好，你呢 (wǒ hěn hǎo, nǐ ne) — Tôi khỏe, còn bạn?",
        "hanzi": "我很好，你呢",
        "pinyin": "wǒ hěn hǎo, nǐ ne"
      },
      {
        "id": "hsk1-u16-family-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u16-family-w-南边",
        "title": "南边",
        "body": "Hán-Việt: Nam Biên\nphía nam\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u16-family-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "南边",
        "pinyin": "nán bian",
        "hanViet": "Nam Biên",
        "meaningVi": "phía nam"
      },
      {
        "id": "hsk1-u16-family-w-难",
        "title": "难",
        "body": "Hán-Việt: Nan\nkhó, gian nan\n💡 Một bàn tay (又) cố chộp con chim (隹) đang vỗ cánh → bắt được thật 'khó' = 难.\nNét: Viết 又 bên trái (phẩy-gập → mác), rồi 隹 bên phải (phẩy → sổ → bốn ngang chen sổ). Mẹo: tay bên trái chộp con chim bên phải.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "难",
        "pinyin": "nán",
        "hanViet": "Nan",
        "mnemonic": "Một bàn tay (又) cố chộp con chim (隹) đang vỗ cánh → bắt được thật 'khó' = 难.",
        "strokeHint": "Viết 又 bên trái (phẩy-gập → mác), rồi 隹 bên phải (phẩy → sổ → bốn ngang chen sổ). Mẹo: tay bên trái chộp con chim bên phải.",
        "meaningVi": "khó, gian nan"
      },
      {
        "id": "hsk1-u16-family-w-呢",
        "title": "呢",
        "body": "Hán-Việt: Ni\ntrợ từ ngữ khí (hỏi lại / tiếp diễn)\n💡 Miệng (口) buông một tiếng nhẹ tênh như ni cô (尼) → trợ từ hỏi lại cuối câu = 呢.\nNét: Viết 口 bên trái trước (3 nét), rồi 尼 bên phải (尸: phẩy → sổ → ngang-gập-móc; rồi 匕: phẩy → sổ-cong-móc). Mẹo: miệng nói nhẹ, ni cô ngồi bên.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "呢",
        "pinyin": "ne",
        "hanViet": "Ni",
        "mnemonic": "Miệng (口) buông một tiếng nhẹ tênh như ni cô (尼) → trợ từ hỏi lại cuối câu = 呢.",
        "strokeHint": "Viết 口 bên trái trước (3 nét), rồi 尼 bên phải (尸: phẩy → sổ → ngang-gập-móc; rồi 匕: phẩy → sổ-cong-móc). Mẹo: miệng nói nhẹ, ni cô ngồi bên.",
        "meaningVi": "trợ từ ngữ khí (hỏi lại / tiếp diễn)"
      }
    ]
  },
  {
    "chapterId": "hsk1-u17-greetings",
    "title": "Bài học · HSK 1 Đơn 17",
    "slides": [
      {
        "id": "hsk1-u17-greetings-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u17-greetings-vocab"
        ],
        "body": "· 票 piào (Phiếu) — vé, phiếu\n· 七 qī (Thất) — bảy, số 7\n· 起 qǐ (Khởi) — đứng dậy, nổi lên, khởi đầu\n· 起床 qǐ chuáng (Khởi Sàng) — thức dậy\n· 起来 qǐ lai (Khởi Lai) — đứng lên; thức dậy\n· 汽车 qì chē (Khí Xa) — xe hơi\n· 前 qián (Tiền) — phía trước\n· 前边 qián bian (Tiền Biên) — phía trước\n· 前天 qián tiān (Tiền Thiên) — ngày hôm kia\n· 钱 Qián (Tiền) — tiền\n· 钱包 qián bāo (Tiền Bao) — ví\n· 请 qǐng (Thỉnh) — mời, xin (lịch sự)\n· 请假 qǐng jià (Thỉnh Giá) — xin nghỉ phép\n· 请进 qǐng jìn (Thỉnh Tiến) — \"mời vào\"\n· 请问 qǐng wèn (Thỉnh Vấn) — xin lỗi, cho tôi hỏi...?\n· 请坐 qǐng zuò (Thỉnh Toạ) — xin mời ngồi\n· 球 qiú (Cầu) — quả bóng\n· 去 qù (Khứ) — đi, đi đến"
      },
      {
        "id": "hsk1-u17-greetings-s-grammar",
        "title": "这 / 那",
        "teachesConcepts": [
          "hsk1-u17-greetings-grammar"
        ],
        "body": "这 cái này · 那 cái kia (+ danh từ).\n\n这个 (zhè ge) — cái này",
        "hanzi": "这个",
        "pinyin": "zhè ge"
      },
      {
        "id": "hsk1-u17-greetings-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u17-greetings-w-票",
        "title": "票",
        "body": "Hán-Việt: Phiếu\nvé, phiếu\n💡 Phần trên (覀) như tấm bìa, phần dưới 示 'bày ra' để trình → tờ 'vé' đưa cho người soát = 票.\nNét: Viết phần trên 覀 (ngang → sổ → sổ → ngang...) trước, rồi 示 dưới (ngang → ngang → sổ-móc → chấm trái → chấm phải). Mẹo: bìa trên, bàn bày dưới.\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u17-greetings-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "票",
        "pinyin": "piào",
        "hanViet": "Phiếu",
        "mnemonic": "Phần trên (覀) như tấm bìa, phần dưới 示 'bày ra' để trình → tờ 'vé' đưa cho người soát = 票.",
        "strokeHint": "Viết phần trên 覀 (ngang → sổ → sổ → ngang...) trước, rồi 示 dưới (ngang → ngang → sổ-móc → chấm trái → chấm phải). Mẹo: bìa trên, bàn bày dưới.",
        "meaningVi": "vé, phiếu"
      },
      {
        "id": "hsk1-u17-greetings-w-七",
        "title": "七",
        "body": "Hán-Việt: Thất\nbảy, số 7\n💡 Một ngang bị một nét gập-móc cắt chéo lên → con số 'bảy' = 七.\nNét: Viết ngang → sổ-gập-móc (cắt chéo qua ngang rồi hất lên). Đúng 2 nét. Mẹo: gạch ngang, móc câu xiên qua.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "七",
        "pinyin": "qī",
        "hanViet": "Thất",
        "mnemonic": "Một ngang bị một nét gập-móc cắt chéo lên → con số 'bảy' = 七.",
        "strokeHint": "Viết ngang → sổ-gập-móc (cắt chéo qua ngang rồi hất lên). Đúng 2 nét. Mẹo: gạch ngang, móc câu xiên qua.",
        "meaningVi": "bảy, số 7"
      },
      {
        "id": "hsk1-u17-greetings-w-起",
        "title": "起",
        "body": "Hán-Việt: Khởi\nđứng dậy, nổi lên, khởi đầu\n💡 Tự mình (己) cất bước chạy (走) lên → 'đứng dậy, khởi' = 起.\nNét: Viết 走 bao bên trái-dưới trước (土 → phẩy → ngang-mác), rồi 己 bên phải (gập → ngang → sổ-cong-móc). Mẹo: chạy mang theo chính mình → bật dậy.",
        "hanzi": "起",
        "pinyin": "qǐ",
        "hanViet": "Khởi",
        "mnemonic": "Tự mình (己) cất bước chạy (走) lên → 'đứng dậy, khởi' = 起.",
        "strokeHint": "Viết 走 bao bên trái-dưới trước (土 → phẩy → ngang-mác), rồi 己 bên phải (gập → ngang → sổ-cong-móc). Mẹo: chạy mang theo chính mình → bật dậy.",
        "meaningVi": "đứng dậy, nổi lên, khởi đầu"
      }
    ]
  },
  {
    "chapterId": "hsk1-u18-family",
    "title": "Bài học · HSK 1 Đơn 18",
    "slides": [
      {
        "id": "hsk1-u18-family-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u18-family-vocab"
        ],
        "body": "· 去年 qù nián (Khứ Niên) — năm ngoái\n· 热 rè (Nhiệt) — nóng, nhiệt\n· 人 rén (Nhân) — người\n· 认识 rèn shi (Nhận Thức) — biết\n· 认真 rèn zhēn (Nhận Chân) — tận tâm\n· 日 Rì (Nhật) — ngày\n· 日期 rì qī (Nhật Kỳ) — ngày tháng\n· 肉 ròu (Nhục) — thịt\n· 三 Sān (Tam) — ba (số 3)\n· 山 Shān (Sơn) — núi\n· 商场 shāng chǎng (Thương Trường) — trung tâm mua sắm\n· 商店 shāng diàn (Thương Điếm) — cửa hàng\n· 上 shǎng (Thượng) — trên\n· 上班 shàng bān (Thượng Ban) — đi làm\n· 上边 shàng bian (Thượng Biên) — phía trên\n· 上车 shàng chē (Thượng Xa) — lên (xe buýt, tàu, ô tô, v.v.)\n· 上次 shàng cì (Thượng Thứ) — lần trước\n· 上课 shàng kè (Thượng Khoá) — đi học"
      },
      {
        "id": "hsk1-u18-family-s-grammar",
        "title": "有没有",
        "teachesConcepts": [
          "hsk1-u18-family-grammar"
        ],
        "body": "Có … không? — có/không có.\n\n有没有水 (yǒu méi yǒu shuǐ) — Có nước không?",
        "hanzi": "有没有水",
        "pinyin": "yǒu méi yǒu shuǐ"
      },
      {
        "id": "hsk1-u18-family-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u18-family-w-去年",
        "title": "去年",
        "body": "Hán-Việt: Khứ Niên\nnăm ngoái\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u18-family-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "去年",
        "pinyin": "qù nián",
        "hanViet": "Khứ Niên",
        "meaningVi": "năm ngoái"
      },
      {
        "id": "hsk1-u18-family-w-热",
        "title": "热",
        "body": "Hán-Việt: Nhiệt\nnóng, nhiệt\n💡 Tay nắm (执) vật trên lửa (灬) - bị bỏng vì 'nóng' quá → 热.\nNét: Phần trên viết 执 (cầm nắm), rồi bốn chấm lửa (灬) bên dưới, viết từ trái sang phải.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "热",
        "pinyin": "rè",
        "hanViet": "Nhiệt",
        "mnemonic": "Tay nắm (执) vật trên lửa (灬) - bị bỏng vì 'nóng' quá → 热.",
        "strokeHint": "Phần trên viết 执 (cầm nắm), rồi bốn chấm lửa (灬) bên dưới, viết từ trái sang phải.",
        "meaningVi": "nóng, nhiệt"
      },
      {
        "id": "hsk1-u18-family-w-人",
        "title": "人",
        "body": "Hán-Việt: Nhân\nngười\n💡 Một phẩy một mác dựa vào nhau - như hai chân đứng vững → 'người' = 人.\nNét: Viết phẩy (nghiêng trái) trước, rồi mác (nghiêng phải) sau. Đúng 2 nét. Mẹo: chân trái trước, chân phải sau.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "人",
        "pinyin": "rén",
        "hanViet": "Nhân",
        "mnemonic": "Một phẩy một mác dựa vào nhau - như hai chân đứng vững → 'người' = 人.",
        "strokeHint": "Viết phẩy (nghiêng trái) trước, rồi mác (nghiêng phải) sau. Đúng 2 nét. Mẹo: chân trái trước, chân phải sau.",
        "meaningVi": "người"
      }
    ]
  },
  {
    "chapterId": "hsk1-u19-numbers",
    "title": "Bài học · HSK 1 Đơn 19",
    "slides": [
      {
        "id": "hsk1-u19-numbers-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u19-numbers-vocab"
        ],
        "body": "· 上网 shàng wǎng (Thượng Võng) — lên mạng\n· 上午 shàng wǔ (Thượng Ngọ) — buổi sáng\n· 上学 shàng xué (Thượng Học) — đi học\n· 少 shǎo (Thiểu) — ít\n· 身上 shēn shang (Thân Thượng) — ở trên\n· 身体 shēn tǐ (Thân Thể) — cơ thể\n· 什么 shén me (Thập Ma) — gì?\n· 生病 shēng bìng (Sinh Bệnh) — bị ốm\n· 生气 shēng qì (Sinh Khí) — nổi giận\n· 生日 shēng rì (Sinh Nhật) — sinh nhật\n· 十 shí (Thập) — mười\n· 时候 shí hou (Thời Hậu) — thời gian\n· 时间 shí jiān (Thời Gian) — thời gian\n· 事 shì (Sự) — việc, sự việc\n· 试 shì (Thí) — thử, kiểm tra\n· 是 shì (Thị) — là, đúng, phải\n· 是不是 shì bù shì (Thị Bất Thị) — có phải hay không\n· 手 shǒu (Thủ) — tay, bàn tay"
      },
      {
        "id": "hsk1-u19-numbers-s-grammar",
        "title": "在 — ở / đang",
        "teachesConcepts": [
          "hsk1-u19-numbers-grammar"
        ],
        "body": "在 + nơi / 在 + V — đang làm.\n\n在学校 (zài xuéxiào) — ở trường",
        "hanzi": "在学校",
        "pinyin": "zài xuéxiào"
      },
      {
        "id": "hsk1-u19-numbers-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u19-numbers-w-上网",
        "title": "上网",
        "body": "Hán-Việt: Thượng Võng\nlên mạng\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u19-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "上网",
        "pinyin": "shàng wǎng",
        "hanViet": "Thượng Võng",
        "meaningVi": "lên mạng"
      },
      {
        "id": "hsk1-u19-numbers-w-上午",
        "title": "上午",
        "body": "Hán-Việt: Thượng Ngọ\nbuổi sáng\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "上午",
        "pinyin": "shàng wǔ",
        "hanViet": "Thượng Ngọ",
        "meaningVi": "buổi sáng"
      },
      {
        "id": "hsk1-u19-numbers-w-上学",
        "title": "上学",
        "body": "Hán-Việt: Thượng Học\nđi học",
        "hanzi": "上学",
        "pinyin": "shàng xué",
        "hanViet": "Thượng Học",
        "meaningVi": "đi học"
      }
    ]
  },
  {
    "chapterId": "hsk1-u20-numbers",
    "title": "Bài học · HSK 1 Đơn 20",
    "slides": [
      {
        "id": "hsk1-u20-numbers-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u20-numbers-vocab"
        ],
        "body": "· 手机 shǒu jī (Thủ Cơ) — điện thoại di động\n· 书 Shū (Thư) — sách, viết\n· 书包 shū bāo (Thư Bao) — cặp sách\n· 书店 shū diàn (Thư Điếm) — nhà sách\n· 树 shù (Thụ) — cây, cây cối\n· 谁 shéi (Thuỳ) — ai (nghi vấn)\n· 水 Shuǐ (Thuỷ) — nước\n· 水果 shuǐ guǒ (Thuỷ Quả) — trái cây\n· 睡 shuì (Thuỵ) — ngủ\n· 睡觉 shuì jiào (Thuỵ Giác) — đi ngủ\n· 说 shuì (Thuyết) — nói, nói chuyện\n· 说话 shuō huà (Thuyết Thoại) — nói\n· 四 sì (Tứ) — bốn, số 4\n· 送 sòng (Tống) — giao, tặng, tiễn\n· 岁 suì (Tuế) — tuổi, năm tuổi\n· 他 tā (Tha) — anh ấy\n· 他们 tā men (Tha Môn) — họ\n· 她 tā (Tha) — cô ấy (ngôi thứ ba, nữ)"
      },
      {
        "id": "hsk1-u20-numbers-s-grammar",
        "title": "了 (hoàn thành)",
        "teachesConcepts": [
          "hsk1-u20-numbers-grammar"
        ],
        "body": "V + 了 — đã / vừa xong (khởi động).\n\n吃了 (chī le) — đã ăn",
        "hanzi": "吃了",
        "pinyin": "chī le"
      },
      {
        "id": "hsk1-u20-numbers-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u20-numbers-w-手机",
        "title": "手机",
        "body": "Hán-Việt: Thủ Cơ\nđiện thoại di động",
        "teachesConcepts": [
          "hsk1-u20-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "手机",
        "pinyin": "shǒu jī",
        "hanViet": "Thủ Cơ",
        "meaningVi": "điện thoại di động"
      },
      {
        "id": "hsk1-u20-numbers-w-书",
        "title": "书",
        "body": "Hán-Việt: Thư\nsách, viết\n💡 Cây bút (丨) lia một nét cong (乛) thêm chấm → trang 'sách' viết ra = 书.\nNét: Viết ngang-gập-móc, rồi nét sổ xuyên, nét ngang, cuối là chấm. Đúng 4 nét. Mẹo: bút lia, một chấm.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "书",
        "pinyin": "Shū",
        "hanViet": "Thư",
        "mnemonic": "Cây bút (丨) lia một nét cong (乛) thêm chấm → trang 'sách' viết ra = 书.",
        "strokeHint": "Viết ngang-gập-móc, rồi nét sổ xuyên, nét ngang, cuối là chấm. Đúng 4 nét. Mẹo: bút lia, một chấm.",
        "meaningVi": "sách, viết"
      },
      {
        "id": "hsk1-u20-numbers-w-书包",
        "title": "书包",
        "body": "Hán-Việt: Thư Bao\ncặp sách\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "书包",
        "pinyin": "shū bāo",
        "hanViet": "Thư Bao",
        "meaningVi": "cặp sách"
      }
    ]
  },
  {
    "chapterId": "hsk1-u21-food",
    "title": "Bài học · HSK 1 Đơn 21",
    "slides": [
      {
        "id": "hsk1-u21-food-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u21-food-vocab"
        ],
        "body": "· 她们 tā men (Tha Môn) — họ\n· 太 tài (Thái) — quá, rất\n· 天 tiān (Thiên) — trời, bầu trời\n· 天气 tiān qì (Thiên Khí) — thời tiết\n· 听 yǐn (Thính) — nghe\n· 听到 tīng dào (Thính Đáo) — nghe thấy\n· 听见 tīng jiàn (Thính Kiến) — nghe thấy\n· 听写 tīng xiě (Thính Tả) — viết chính tả\n· 同学 tóng xué (Đồng Học) — học cùng trường\n· 图书馆 tú shū guǎn (Đồ Thư Quán) — thư viện\n· 外 wài (Ngoại) — ngoài, bên ngoài\n· 外边 wài bian (Ngoại Biên) — bên ngoài\n· 外国 wài guó (Ngoại Quốc) — nước ngoài\n· 外语 wài yǔ (Ngoại Ngữ) — ngôn ngữ nước ngoài\n· 玩儿 wán r (Ngoạn Nhi) — chơi\n· 晚 wǎn (Vãn) — muộn, tối\n· 晚饭 wǎn fàn (Vãn Phạn) — bữa tối\n· 晚上 wǎn shang (Vãn Thượng) — buổi tối"
      },
      {
        "id": "hsk1-u21-food-s-grammar",
        "title": "Câu với 是 (thì là)",
        "teachesConcepts": [
          "hsk1-u21-food-grammar"
        ],
        "body": "A + 是 + B — giới thiệu / nhận diện.\n\n我是学生 (wǒ shì xuésheng) — Tôi là học sinh.",
        "hanzi": "我是学生",
        "pinyin": "wǒ shì xuésheng"
      },
      {
        "id": "hsk1-u21-food-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u21-food-w-她们",
        "title": "她们",
        "body": "Hán-Việt: Tha Môn\nhọ\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u21-food-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "她们",
        "pinyin": "tā men",
        "hanViet": "Tha Môn",
        "meaningVi": "họ"
      },
      {
        "id": "hsk1-u21-food-w-太",
        "title": "太",
        "body": "Hán-Việt: Thái\nquá, rất\n💡 Chữ 大 (to) thêm một chấm (丶) → to đến mức 'quá' = 太.\nNét: Viết 大 trước (ngang → phẩy → mác), rồi thêm chấm (丶) dưới phần phẩy-mác. Mẹo: to rồi, chấm thêm cho quá to.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "太",
        "pinyin": "tài",
        "hanViet": "Thái",
        "mnemonic": "Chữ 大 (to) thêm một chấm (丶) → to đến mức 'quá' = 太.",
        "strokeHint": "Viết 大 trước (ngang → phẩy → mác), rồi thêm chấm (丶) dưới phần phẩy-mác. Mẹo: to rồi, chấm thêm cho quá to.",
        "meaningVi": "quá, rất"
      },
      {
        "id": "hsk1-u21-food-w-天",
        "title": "天",
        "body": "Hán-Việt: Thiên\ntrời, bầu trời\n💡 Người to lớn (大) đội thêm một vạch (一) trên đầu - cái gì cao hơn cả người? 'Bầu trời' = 天.\nNét: Hai ngang trước (ngang ngắn trên → ngang dài dưới), rồi phẩy → mác như chữ 大. Mẹo: trời có hai tầng vạch, người đứng dưới.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "天",
        "pinyin": "tiān",
        "hanViet": "Thiên",
        "mnemonic": "Người to lớn (大) đội thêm một vạch (一) trên đầu - cái gì cao hơn cả người? 'Bầu trời' = 天.",
        "strokeHint": "Hai ngang trước (ngang ngắn trên → ngang dài dưới), rồi phẩy → mác như chữ 大. Mẹo: trời có hai tầng vạch, người đứng dưới.",
        "meaningVi": "trời, bầu trời"
      }
    ]
  },
  {
    "chapterId": "hsk1-u22-numbers",
    "title": "Bài học · HSK 1 Đơn 22",
    "slides": [
      {
        "id": "hsk1-u22-numbers-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u22-numbers-vocab"
        ],
        "body": "· 网上 wǎng shàng (Võng Thượng) — trực tuyến\n· 网友 wǎng yǒu (Võng Hữu) — bạn online\n· 忘 wàng (Vong) — quên\n· 忘记 wàng jì (Vong Ký) — quên\n· 问 wèn (Vấn) — hỏi, hỏi han\n· 我 wǒ (Ngã) — tôi\n· 我们 wǒ men (Ngã Môn) — chúng tôi\n· 五 wǔ (Ngũ) — năm, số 5\n· 午饭 wǔ fàn (Ngọ Phạn) — bữa trưa\n· 洗 xǐ (Tẩy) — rửa, giặt, tắm rửa\n· 洗手间 xǐ shǒu jiān (Tẩy Thủ Gian) — nhà vệ sinh\n· 喜欢 xǐ huan (Hỉ Hoan) — thích\n· 西 Xī (Tây) — phía tây\n· 西边 xī biān (Tây Biên) — phía tây\n· 下 xià (Hạ) — dưới, xuống\n· 下班 xià bān (Hạ Ban) — tan làm\n· 下边 xià bian (Hạ Biên) — ở dưới\n· 下车 xià chē (Hạ Xa) — xuống (xe buýt, tàu, ô tô,...)"
      },
      {
        "id": "hsk1-u22-numbers-s-grammar",
        "title": "Câu hỏi với 吗",
        "teachesConcepts": [
          "hsk1-u22-numbers-grammar"
        ],
        "body": "Thêm 吗 cuối câu khẳng định để hỏi có/không.\n\n你好吗 (nǐ hǎo ma) — Bạn khỏe không?",
        "hanzi": "你好吗",
        "pinyin": "nǐ hǎo ma"
      },
      {
        "id": "hsk1-u22-numbers-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u22-numbers-w-网上",
        "title": "网上",
        "body": "Hán-Việt: Võng Thượng\ntrực tuyến\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u22-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "网上",
        "pinyin": "wǎng shàng",
        "hanViet": "Võng Thượng",
        "meaningVi": "trực tuyến"
      },
      {
        "id": "hsk1-u22-numbers-w-网友",
        "title": "网友",
        "body": "Hán-Việt: Võng Hữu\nbạn online\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "网友",
        "pinyin": "wǎng yǒu",
        "hanViet": "Võng Hữu",
        "meaningVi": "bạn online"
      },
      {
        "id": "hsk1-u22-numbers-w-忘",
        "title": "忘",
        "body": "Hán-Việt: Vong\nquên\n💡 Điều mất (亡) khỏi trái tim (心) → 'quên' = 忘.\nNét: Viết 亡 trên trước (chấm → ngang → nét gập), rồi 心 dưới (nét móc → ba chấm). Mẹo: mất trên, lòng dưới.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "忘",
        "pinyin": "wàng",
        "hanViet": "Vong",
        "mnemonic": "Điều mất (亡) khỏi trái tim (心) → 'quên' = 忘.",
        "strokeHint": "Viết 亡 trên trước (chấm → ngang → nét gập), rồi 心 dưới (nét móc → ba chấm). Mẹo: mất trên, lòng dưới.",
        "meaningVi": "quên"
      }
    ]
  },
  {
    "chapterId": "hsk1-u23-food",
    "title": "Bài học · HSK 1 Đơn 23",
    "slides": [
      {
        "id": "hsk1-u23-food-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u23-food-vocab"
        ],
        "body": "· 下次 xià cì (Hạ Thứ) — lần tới\n· 下课 xià kè (Hạ Khoá) — tan học\n· 下午 xià wǔ (Hạ Ngọ) — buổi chiều\n· 下雨 xià yǔ (Hạ Vũ) — trời mưa\n· 先 xiān (Tiên) — trước, đầu tiên\n· 先生 xiān sheng (Tiên Sinh) — giáo viên\n· 现在 xiàn zài (Hiện Tại) — bây giờ\n· 想 xiǎng (Tưởng) — muốn, nghĩ, nhớ\n· 小 xiǎo (Tiểu) — nhỏ\n· 小孩儿 xiǎo hái r (Tiểu Hài Nhi) — biến thể er hoá của 小孩[xiao3 hai2]\n· 小姐 xiǎo jie (Tiểu Tỉ) — cô gái\n· 小朋友 xiǎo péng yǒu (Tiểu Bằng Hữu) — trẻ em\n· 小时 xiǎo shí (Tiểu Thời) — giờ\n· 小学 xiǎo xué (Tiểu Học) — trường tiểu học\n· 小学生 xiǎo xué shēng (Tiểu Học Sinh) — học sinh tiểu học\n· 笑 xiào (Tiếu) — già, cũ\n· 写 xiě (Tả) — viết\n· 谢谢 xiè xie — cảm ơn"
      },
      {
        "id": "hsk1-u23-food-s-grammar",
        "title": "Phủ định 不",
        "teachesConcepts": [
          "hsk1-u23-food-grammar"
        ],
        "body": "不 + động từ / tính từ — không làm / không …\n\n不是 (bú shì) — không phải",
        "hanzi": "不是",
        "pinyin": "bú shì"
      },
      {
        "id": "hsk1-u23-food-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u23-food-w-下次",
        "title": "下次",
        "body": "Hán-Việt: Hạ Thứ\nlần tới\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u23-food-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "下次",
        "pinyin": "xià cì",
        "hanViet": "Hạ Thứ",
        "meaningVi": "lần tới"
      },
      {
        "id": "hsk1-u23-food-w-下课",
        "title": "下课",
        "body": "Hán-Việt: Hạ Khoá\ntan học\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "下课",
        "pinyin": "xià kè",
        "hanViet": "Hạ Khoá",
        "meaningVi": "tan học"
      },
      {
        "id": "hsk1-u23-food-w-下午",
        "title": "下午",
        "body": "Hán-Việt: Hạ Ngọ\nbuổi chiều\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "下午",
        "pinyin": "xià wǔ",
        "hanViet": "Hạ Ngọ",
        "meaningVi": "buổi chiều"
      }
    ]
  },
  {
    "chapterId": "hsk1-u24-numbers",
    "title": "Bài học · HSK 1 Đơn 24",
    "slides": [
      {
        "id": "hsk1-u24-numbers-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u24-numbers-vocab"
        ],
        "body": "· 新 Xīn (Tân) — mới, mới mẻ\n· 新年 xīn nián (Tân Niên) — mới\n· 星期 xīng qī (Tinh Kỳ) — tuần\n· 星期日 Xīng qī rì (Tinh Kỳ Nhật) — chủ nhật\n· 星期天 Xīng qī tiān (Tinh Kỳ Thiên) — Chủ Nhật\n· 行 háng (Hành) — đi, được; thực hành\n· 休息 xiū xi (Hưu Tức) — nghỉ\n· 学 xué (Học) — học\n· 学生 xué sheng (Học Sinh) — học sinh\n· 学习 xué xí (Học Tập) — học\n· 学校 xué xiào (Học Hiệu) — trường học\n· 学院 xué yuàn (Học Viện) — trường cao đẳng\n· 要 yāo (Yếu) — cần, muốn\n· 也 Yě (Dã) — cũng\n· 页 xié — đầu\n· 爷爷 yé ye — ông nội\n· 一 yī (Nhất) — một, số một\n· 一半 yī bàn (Nhất Bán) — một nửa"
      },
      {
        "id": "hsk1-u24-numbers-s-grammar",
        "title": "很 + tính từ",
        "teachesConcepts": [
          "hsk1-u24-numbers-grammar"
        ],
        "body": "很 thường đứng trước tính từ, không nhấn “rất” quá mạnh.\n\n很好 (hěn hǎo) — rất tốt / khá tốt",
        "hanzi": "很好",
        "pinyin": "hěn hǎo"
      },
      {
        "id": "hsk1-u24-numbers-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u24-numbers-w-新",
        "title": "新",
        "body": "Hán-Việt: Tân\nmới, mới mẻ\n💡 Lấy rìu (斤) đốn cây đứng (立 + 木) lấy gỗ tươi → đồ vừa làm còn 'mới' = 新.\nNét: Viết phần trái 立 trên 木 (gồm 亲) trước, rồi 斤 bên phải. Mẹo: cây mới đốn bên trái, rìu bên phải.\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u24-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "新",
        "pinyin": "Xīn",
        "hanViet": "Tân",
        "mnemonic": "Lấy rìu (斤) đốn cây đứng (立 + 木) lấy gỗ tươi → đồ vừa làm còn 'mới' = 新.",
        "strokeHint": "Viết phần trái 立 trên 木 (gồm 亲) trước, rồi 斤 bên phải. Mẹo: cây mới đốn bên trái, rìu bên phải.",
        "meaningVi": "mới, mới mẻ"
      },
      {
        "id": "hsk1-u24-numbers-w-新年",
        "title": "新年",
        "body": "Hán-Việt: Tân Niên\nmới\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "新年",
        "pinyin": "xīn nián",
        "hanViet": "Tân Niên",
        "meaningVi": "mới"
      },
      {
        "id": "hsk1-u24-numbers-w-星期",
        "title": "星期",
        "body": "Hán-Việt: Tinh Kỳ\ntuần\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "星期",
        "pinyin": "xīng qī",
        "hanViet": "Tinh Kỳ",
        "meaningVi": "tuần"
      }
    ]
  },
  {
    "chapterId": "hsk1-u25-numbers",
    "title": "Bài học · HSK 1 Đơn 25",
    "slides": [
      {
        "id": "hsk1-u25-numbers-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u25-numbers-vocab"
        ],
        "body": "· 一边 yī biān (Nhất Biên) — một bên\n· 一点儿 yī diǎn r (Nhất Điểm Nhi) — biến thể er hoá của 一點\n· 一会儿 yī huì r (Nhất Hội Nhi) — một lúc\n· 一块儿 yī kuài r (Nhất Khối Nhi) — biến thể er hoá của 一塊\n· 一起 yī qǐ (Nhất Khởi) — ở cùng một nơi\n· 一下儿 yī xià r (Nhất Hạ Nhi) — biến thể er hoá của 一下[yi1 xia4]\n· 一些 yī xiē (Nhất Ta) — một số\n· 一样 yī yàng (Nhất Dạng) — giống\n· 衣服 yī fu (Y Phục) — quần áo\n· 医生 yī shēng (Y Sinh) — bác sĩ\n· 医院 yī yuàn (Y Viện) — bệnh viện\n· 用 yòng (Dụng) — dùng\n· 有 yǒu (Hữu) — có, sở hữu\n· 有的 yǒu de (Hữu Đích) — một số (người...)\n· 有名 yǒu míng (Hữu Danh) — nổi tiếng\n· 有时 yǒu shí (Hữu Thời) — đôi khi\n· 有时候 yǒu shí hou (Hữu Thời Hậu) — đôi khi\n· 有些 yǒu xiē (Hữu Ta) — một số"
      },
      {
        "id": "hsk1-u25-numbers-s-grammar",
        "title": "Số + lượng từ 个",
        "teachesConcepts": [
          "hsk1-u25-numbers-grammar"
        ],
        "body": "Số + 个 + danh từ (người/vật thường gặp).\n\n三个人 (sān ge rén) — ba người",
        "hanzi": "三个人",
        "pinyin": "sān ge rén"
      },
      {
        "id": "hsk1-u25-numbers-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u25-numbers-w-一边",
        "title": "一边",
        "body": "Hán-Việt: Nhất Biên\nmột bên\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u25-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "一边",
        "pinyin": "yī biān",
        "hanViet": "Nhất Biên",
        "meaningVi": "một bên"
      },
      {
        "id": "hsk1-u25-numbers-w-一点儿",
        "title": "一点儿",
        "body": "Hán-Việt: Nhất Điểm Nhi\nbiến thể er hoá của 一點\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "一点儿",
        "pinyin": "yī diǎn r",
        "hanViet": "Nhất Điểm Nhi",
        "meaningVi": "biến thể er hoá của 一點"
      },
      {
        "id": "hsk1-u25-numbers-w-一会儿",
        "title": "一会儿",
        "body": "Hán-Việt: Nhất Hội Nhi\nmột lúc\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "一会儿",
        "pinyin": "yī huì r",
        "hanViet": "Nhất Hội Nhi",
        "meaningVi": "một lúc"
      }
    ]
  },
  {
    "chapterId": "hsk1-u26-greetings",
    "title": "Bài học · HSK 1 Đơn 26",
    "slides": [
      {
        "id": "hsk1-u26-greetings-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u26-greetings-vocab"
        ],
        "body": "· 有一些 yǒu yī xiē (Hữu Nhất Ta) — một chút\n· 有用 yǒu yòng (Hữu Dụng) — hữu ích\n· 右 yòu (Hữu) — bên phải, phía phải\n· 右边 yòu bian (Hữu Biên) — bên phải\n· 雨 yǔ (Vũ) — mưa\n· 元 Yuán (Nguyên) — đồng tiền; khởi đầu, gốc\n· 远 yuǎn (Viễn) — xa, xa xôi\n· 月 yuè (Nguyệt) — trăng\n· 再 zài (Tái) — lại, lần nữa\n· 再见 zài jiàn (Tái Kiến) — tạm biệt\n· 在 zài (Tại) — ở, tại; đang\n· 在家 zài jiā (Tại Gia) — ở nhà\n· 早 zǎo (Tảo) — sớm, buổi sáng\n· 早饭 zǎo fàn (Tảo Phạn) — bữa sáng\n· 早上 zǎo shang (Tảo Thượng) — buổi sáng sớm\n· 怎么 zěn me (Chẩm Ma) — như thế nào?\n· 站 zhàn (Trạm) — đứng; trạm, bến\n· 找 zhǎo (Trảo) — tìm, tìm kiếm"
      },
      {
        "id": "hsk1-u26-greetings-s-grammar",
        "title": "Câu hỏi 呢",
        "teachesConcepts": [
          "hsk1-u26-greetings-grammar"
        ],
        "body": "Hỏi lại / tiếp: …你呢？\n\n我很好，你呢 (wǒ hěn hǎo, nǐ ne) — Tôi khỏe, còn bạn?",
        "hanzi": "我很好，你呢",
        "pinyin": "wǒ hěn hǎo, nǐ ne"
      },
      {
        "id": "hsk1-u26-greetings-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u26-greetings-w-有一些",
        "title": "有一些",
        "body": "Hán-Việt: Hữu Nhất Ta\nmột chút\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u26-greetings-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "有一些",
        "pinyin": "yǒu yī xiē",
        "hanViet": "Hữu Nhất Ta",
        "meaningVi": "một chút"
      },
      {
        "id": "hsk1-u26-greetings-w-有用",
        "title": "有用",
        "body": "Hán-Việt: Hữu Dụng\nhữu ích\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "有用",
        "pinyin": "yǒu yòng",
        "hanViet": "Hữu Dụng",
        "meaningVi": "hữu ích"
      },
      {
        "id": "hsk1-u26-greetings-w-右",
        "title": "右",
        "body": "Hán-Việt: Hữu\nbên phải, phía phải\n💡 Tay (𠂇) phải đưa thức ăn lên miệng (口) → quen dùng tay 'phải' = 右.\nNét: Viết ngang → phẩy (tay) trước, rồi 口 dưới. Mẹo: tay đưa lên, miệng đón dưới.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "右",
        "pinyin": "yòu",
        "hanViet": "Hữu",
        "mnemonic": "Tay (𠂇) phải đưa thức ăn lên miệng (口) → quen dùng tay 'phải' = 右.",
        "strokeHint": "Viết ngang → phẩy (tay) trước, rồi 口 dưới. Mẹo: tay đưa lên, miệng đón dưới.",
        "meaningVi": "bên phải, phía phải"
      }
    ]
  },
  {
    "chapterId": "hsk1-u27-time",
    "title": "Bài học · HSK 1 Đơn 27",
    "slides": [
      {
        "id": "hsk1-u27-time-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u27-time-vocab"
        ],
        "body": "· 找到 zhǎo dào (Trảo Đáo) — tìm thấy\n· 这 zhè (Giá) — này, cái này\n· 这边 zhè biān (Giá Biên) — bên này\n· 这儿 zhè r (Giá Nhi) — ở đây\n· 这里 zhè lǐ (Giá Lý) — biến thể của 這裡\n· 这些 zhè xiē (Giá Ta) — những... này\n· 着 zhāo (Trước) — dính, chạm tới\n· 真 zhēn (Chân) — thật, chân thật\n· 真的 zhēn de (Chân Đích) — thực sự\n· 正 zhēng (Chính) — ngay thẳng, chính, đúng\n· 正在 zhèng zài (Chính Tại) — đang ở (thời điểm đó)\n· 知道 zhī dào (Tri Đạo) — biết\n· 知识 zhī shi (Tri Thức) — kiến thức\n· 中 Zhōng (Trung) — giữa, trung tâm\n· 中国 Zhōng guó (Trung Quốc) — Trung Quốc\n· 中间 zhōng jiān (Trung Gian) — ở giữa\n· 中文 Zhōng wén (Trung Văn) — ngôn ngữ Trung Quốc\n· 中午 zhōng wǔ (Trung Ngọ) — buổi trưa"
      },
      {
        "id": "hsk1-u27-time-s-grammar",
        "title": "这 / 那",
        "teachesConcepts": [
          "hsk1-u27-time-grammar"
        ],
        "body": "这 cái này · 那 cái kia (+ danh từ).\n\n这个 (zhè ge) — cái này",
        "hanzi": "这个",
        "pinyin": "zhè ge"
      },
      {
        "id": "hsk1-u27-time-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u27-time-w-找到",
        "title": "找到",
        "body": "Hán-Việt: Trảo Đáo\ntìm thấy\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u27-time-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "找到",
        "pinyin": "zhǎo dào",
        "hanViet": "Trảo Đáo",
        "meaningVi": "tìm thấy"
      },
      {
        "id": "hsk1-u27-time-w-这",
        "title": "这",
        "body": "Hán-Việt: Giá\nnày, cái này\n💡 Bước chân (辶) dừng ngay chỗ có chữ (文) → chỉ vào 'cái này' đây → 这.\nNét: Viết 文 trước (chấm → ngang → phẩy → mác), rồi bộ 辶 bao dưới-trái (chấm → gập → mác kéo ngang). Mẹo: viết chữ trước, đường đi bọc sau.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "这",
        "pinyin": "zhè",
        "hanViet": "Giá",
        "mnemonic": "Bước chân (辶) dừng ngay chỗ có chữ (文) → chỉ vào 'cái này' đây → 这.",
        "strokeHint": "Viết 文 trước (chấm → ngang → phẩy → mác), rồi bộ 辶 bao dưới-trái (chấm → gập → mác kéo ngang). Mẹo: viết chữ trước, đường đi bọc sau.",
        "meaningVi": "này, cái này"
      },
      {
        "id": "hsk1-u27-time-w-这边",
        "title": "这边",
        "body": "Hán-Việt: Giá Biên\nbên này\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "这边",
        "pinyin": "zhè biān",
        "hanViet": "Giá Biên",
        "meaningVi": "bên này"
      }
    ]
  },
  {
    "chapterId": "hsk1-u28-family",
    "title": "Bài học · HSK 1 Đơn 28",
    "slides": [
      {
        "id": "hsk1-u28-family-s-vocab",
        "title": "Từ mới (18)",
        "teachesConcepts": [
          "hsk1-u28-family-vocab"
        ],
        "body": "· 中学 zhōng xué (Trung Học) — trường trung học\n· 中学生 zhōng xué shēng (Trung Học Sinh) — học sinh trung học\n· 重 chóng (Trọng) — nặng, hệ trọng\n· 重要 zhòng yào (Trọng Yếu) — quan trọng\n· 住 zhù (Trú) — ở, cư trú\n· 准备 zhǔn bèi (Chuẩn Bị) — sự chuẩn bị\n· 桌子 zhuō zi (Trác Tử) — bàn\n· 字 zì (Tự) — chữ, văn tự\n· 子 zǐ (Tử) — (hậu tố danh từ)\n· 走 zǒu (Tẩu) — đi, đi bộ, bước đi\n· 走路 zǒu lù (Tẩu Lộ) — đi bộ\n· 最 zuì (Tối) — nhất, cực nhất\n· 最好 zuì hǎo (Tối Hảo) — tốt nhất\n· 最后 zuì hòu (Tối Hậu) — cuối cùng\n· 昨天 zuó tiān (Tạc Thiên) — hôm qua\n· 左 Zuǒ (Tả) — bên trái\n· 左边 zuǒ bian (Tả Biên) — bên trái\n· 坐 Zuò (Toạ) — ngồi"
      },
      {
        "id": "hsk1-u28-family-s-grammar",
        "title": "有没有",
        "teachesConcepts": [
          "hsk1-u28-family-grammar"
        ],
        "body": "Có … không? — có/không có.\n\n有没有水 (yǒu méi yǒu shuǐ) — Có nước không?",
        "hanzi": "有没有水",
        "pinyin": "yǒu méi yǒu shuǐ"
      },
      {
        "id": "hsk1-u28-family-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u28-family-w-中学",
        "title": "中学",
        "body": "Hán-Việt: Trung Học\ntrường trung học\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u28-family-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "中学",
        "pinyin": "zhōng xué",
        "hanViet": "Trung Học",
        "meaningVi": "trường trung học"
      },
      {
        "id": "hsk1-u28-family-w-中学生",
        "title": "中学生",
        "body": "Hán-Việt: Trung Học Sinh\nhọc sinh trung học\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "中学生",
        "pinyin": "zhōng xué shēng",
        "hanViet": "Trung Học Sinh",
        "meaningVi": "học sinh trung học"
      },
      {
        "id": "hsk1-u28-family-w-重",
        "title": "重",
        "body": "Hán-Việt: Trọng\nnặng, hệ trọng\n💡 Gánh nghìn (千) dặm (里) đường thì vai oằn → 'nặng/trọng' = 重.\nNét: Viết phẩy trên, rồi thân giữa nhiều ngang, cuối là ngang dài đáy. Mẹo: nghìn dặm chồng lên thành nặng.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "重",
        "pinyin": "chóng",
        "hanViet": "Trọng",
        "mnemonic": "Gánh nghìn (千) dặm (里) đường thì vai oằn → 'nặng/trọng' = 重.",
        "strokeHint": "Viết phẩy trên, rồi thân giữa nhiều ngang, cuối là ngang dài đáy. Mẹo: nghìn dặm chồng lên thành nặng.",
        "meaningVi": "nặng, hệ trọng"
      }
    ]
  },
  {
    "chapterId": "hsk1-u29-unit-29",
    "title": "Bài học · HSK 1 Đơn 29",
    "slides": [
      {
        "id": "hsk1-u29-unit-29-s-vocab",
        "title": "Từ mới (2)",
        "teachesConcepts": [
          "hsk1-u29-unit-29-vocab"
        ],
        "body": "· 坐下 zuò xia (Toạ Hạ) — ngồi xuống\n· 做 zuò (Tố) — làm, chế biến"
      },
      {
        "id": "hsk1-u29-unit-29-s-grammar",
        "title": "在 — ở / đang",
        "teachesConcepts": [
          "hsk1-u29-unit-29-grammar"
        ],
        "body": "在 + nơi / 在 + V — đang làm.\n\n在学校 (zài xuéxiào) — ở trường",
        "hanzi": "在学校",
        "pinyin": "zài xuéxiào"
      },
      {
        "id": "hsk1-u29-unit-29-s-strokes",
        "title": "Nét & cấu trúc (ôn)",
        "teachesConcepts": [
          "stroke-basics",
          "char-structure"
        ],
        "body": "Ôn nhập môn: nhận bộ trong từ mới, thứ tự nét trên→dưới trái→phải."
      },
      {
        "id": "hsk1-u29-unit-29-w-坐下",
        "title": "坐下",
        "body": "Hán-Việt: Toạ Hạ\nngồi xuống\n⚠ Lap duyệt (agent-draft).",
        "teachesConcepts": [
          "hsk1-u29-unit-29-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "坐下",
        "pinyin": "zuò xia",
        "hanViet": "Toạ Hạ",
        "meaningVi": "ngồi xuống"
      },
      {
        "id": "hsk1-u29-unit-29-w-做",
        "title": "做",
        "body": "Hán-Việt: Tố\nlàm, chế biến\n💡 Người (亻) cầm que gõ (攵) lên vật cũ (古) để tạo ra cái mới → 'làm' = 做.\nNét: Viết 亻 bên trái, rồi 古 ở giữa (十 → 口), rồi 攵 bên phải. Mẹo: người + đồ cũ + tay gõ → ra sản phẩm.\n⚠ Lap duyệt (agent-draft).",
        "hanzi": "做",
        "pinyin": "zuò",
        "hanViet": "Tố",
        "mnemonic": "Người (亻) cầm que gõ (攵) lên vật cũ (古) để tạo ra cái mới → 'làm' = 做.",
        "strokeHint": "Viết 亻 bên trái, rồi 古 ở giữa (十 → 口), rồi 攵 bên phải. Mẹo: người + đồ cũ + tay gõ → ra sản phẩm.",
        "meaningVi": "làm, chế biến"
      }
    ]
  }
] as ChapterLesson[]

export const hsk1NodeOrder: Record<string, string[]> = {
  "hsk1-u01-numbers": [
    "hsk1-u01-numbers-n00",
    "hsk1-u01-numbers-n02",
    "hsk1-u01-numbers-n03",
    "hsk1-u01-numbers-n04",
    "hsk1-u01-numbers-n05",
    "hsk1-u01-numbers-n06",
    "hsk1-u01-numbers-n07",
    "hsk1-u01-numbers-n08",
    "hsk1-u01-numbers-n09",
    "hsk1-u01-numbers-n10",
    "hsk1-u01-numbers-boss"
  ],
  "hsk1-u02-family": [
    "hsk1-u02-family-n00",
    "hsk1-u02-family-n02",
    "hsk1-u02-family-n03",
    "hsk1-u02-family-n04",
    "hsk1-u02-family-n05",
    "hsk1-u02-family-n06",
    "hsk1-u02-family-n07",
    "hsk1-u02-family-n08",
    "hsk1-u02-family-n09",
    "hsk1-u02-family-n10",
    "hsk1-u02-family-boss"
  ],
  "hsk1-u03-family": [
    "hsk1-u03-family-n00",
    "hsk1-u03-family-n02",
    "hsk1-u03-family-n03",
    "hsk1-u03-family-n04",
    "hsk1-u03-family-n05",
    "hsk1-u03-family-n06",
    "hsk1-u03-family-n07",
    "hsk1-u03-family-n08",
    "hsk1-u03-family-n09",
    "hsk1-u03-family-n10",
    "hsk1-u03-family-boss"
  ],
  "hsk1-u04-numbers": [
    "hsk1-u04-numbers-n00",
    "hsk1-u04-numbers-n02",
    "hsk1-u04-numbers-n03",
    "hsk1-u04-numbers-n04",
    "hsk1-u04-numbers-n05",
    "hsk1-u04-numbers-n06",
    "hsk1-u04-numbers-n07",
    "hsk1-u04-numbers-n08",
    "hsk1-u04-numbers-n09",
    "hsk1-u04-numbers-n10",
    "hsk1-u04-numbers-boss"
  ],
  "hsk1-u05-numbers": [
    "hsk1-u05-numbers-n00",
    "hsk1-u05-numbers-n02",
    "hsk1-u05-numbers-n03",
    "hsk1-u05-numbers-n04",
    "hsk1-u05-numbers-n05",
    "hsk1-u05-numbers-n06",
    "hsk1-u05-numbers-n07",
    "hsk1-u05-numbers-n08",
    "hsk1-u05-numbers-n09",
    "hsk1-u05-numbers-n10",
    "hsk1-u05-numbers-boss"
  ],
  "hsk1-u06-greetings": [
    "hsk1-u06-greetings-n00",
    "hsk1-u06-greetings-n02",
    "hsk1-u06-greetings-n03",
    "hsk1-u06-greetings-n04",
    "hsk1-u06-greetings-n05",
    "hsk1-u06-greetings-n06",
    "hsk1-u06-greetings-n07",
    "hsk1-u06-greetings-n08",
    "hsk1-u06-greetings-n09",
    "hsk1-u06-greetings-n10",
    "hsk1-u06-greetings-boss"
  ],
  "hsk1-u07-family": [
    "hsk1-u07-family-n00",
    "hsk1-u07-family-n02",
    "hsk1-u07-family-n03",
    "hsk1-u07-family-n04",
    "hsk1-u07-family-n05",
    "hsk1-u07-family-n06",
    "hsk1-u07-family-n07",
    "hsk1-u07-family-n08",
    "hsk1-u07-family-n09",
    "hsk1-u07-family-n10",
    "hsk1-u07-family-boss"
  ],
  "hsk1-u08-place": [
    "hsk1-u08-place-n00",
    "hsk1-u08-place-n02",
    "hsk1-u08-place-n03",
    "hsk1-u08-place-n04",
    "hsk1-u08-place-n05",
    "hsk1-u08-place-n06",
    "hsk1-u08-place-n07",
    "hsk1-u08-place-n08",
    "hsk1-u08-place-n09",
    "hsk1-u08-place-n10",
    "hsk1-u08-place-boss"
  ],
  "hsk1-u09-food": [
    "hsk1-u09-food-n00",
    "hsk1-u09-food-n02",
    "hsk1-u09-food-n03",
    "hsk1-u09-food-n04",
    "hsk1-u09-food-n05",
    "hsk1-u09-food-n06",
    "hsk1-u09-food-n07",
    "hsk1-u09-food-n08",
    "hsk1-u09-food-n09",
    "hsk1-u09-food-n10",
    "hsk1-u09-food-boss"
  ],
  "hsk1-u10-family": [
    "hsk1-u10-family-n00",
    "hsk1-u10-family-n02",
    "hsk1-u10-family-n03",
    "hsk1-u10-family-n04",
    "hsk1-u10-family-n05",
    "hsk1-u10-family-n06",
    "hsk1-u10-family-n07",
    "hsk1-u10-family-n08",
    "hsk1-u10-family-n09",
    "hsk1-u10-family-n10",
    "hsk1-u10-family-boss"
  ],
  "hsk1-u11-numbers": [
    "hsk1-u11-numbers-n00",
    "hsk1-u11-numbers-n02",
    "hsk1-u11-numbers-n03",
    "hsk1-u11-numbers-n04",
    "hsk1-u11-numbers-n05",
    "hsk1-u11-numbers-n06",
    "hsk1-u11-numbers-n07",
    "hsk1-u11-numbers-n08",
    "hsk1-u11-numbers-n09",
    "hsk1-u11-numbers-n10",
    "hsk1-u11-numbers-boss"
  ],
  "hsk1-u12-family": [
    "hsk1-u12-family-n00",
    "hsk1-u12-family-n02",
    "hsk1-u12-family-n03",
    "hsk1-u12-family-n04",
    "hsk1-u12-family-n05",
    "hsk1-u12-family-n06",
    "hsk1-u12-family-n07",
    "hsk1-u12-family-n08",
    "hsk1-u12-family-n09",
    "hsk1-u12-family-n10",
    "hsk1-u12-family-boss"
  ],
  "hsk1-u13-numbers": [
    "hsk1-u13-numbers-n00",
    "hsk1-u13-numbers-n02",
    "hsk1-u13-numbers-n03",
    "hsk1-u13-numbers-n04",
    "hsk1-u13-numbers-n05",
    "hsk1-u13-numbers-n06",
    "hsk1-u13-numbers-n07",
    "hsk1-u13-numbers-n08",
    "hsk1-u13-numbers-n09",
    "hsk1-u13-numbers-n10",
    "hsk1-u13-numbers-boss"
  ],
  "hsk1-u14-family": [
    "hsk1-u14-family-n00",
    "hsk1-u14-family-n02",
    "hsk1-u14-family-n03",
    "hsk1-u14-family-n04",
    "hsk1-u14-family-n05",
    "hsk1-u14-family-n06",
    "hsk1-u14-family-n07",
    "hsk1-u14-family-n08",
    "hsk1-u14-family-n09",
    "hsk1-u14-family-n10",
    "hsk1-u14-family-boss"
  ],
  "hsk1-u15-numbers": [
    "hsk1-u15-numbers-n00",
    "hsk1-u15-numbers-n02",
    "hsk1-u15-numbers-n03",
    "hsk1-u15-numbers-n04",
    "hsk1-u15-numbers-n05",
    "hsk1-u15-numbers-n06",
    "hsk1-u15-numbers-n07",
    "hsk1-u15-numbers-n08",
    "hsk1-u15-numbers-n09",
    "hsk1-u15-numbers-n10",
    "hsk1-u15-numbers-boss"
  ],
  "hsk1-u16-family": [
    "hsk1-u16-family-n00",
    "hsk1-u16-family-n02",
    "hsk1-u16-family-n03",
    "hsk1-u16-family-n04",
    "hsk1-u16-family-n05",
    "hsk1-u16-family-n06",
    "hsk1-u16-family-n07",
    "hsk1-u16-family-n08",
    "hsk1-u16-family-n09",
    "hsk1-u16-family-n10",
    "hsk1-u16-family-boss"
  ],
  "hsk1-u17-greetings": [
    "hsk1-u17-greetings-n00",
    "hsk1-u17-greetings-n02",
    "hsk1-u17-greetings-n03",
    "hsk1-u17-greetings-n04",
    "hsk1-u17-greetings-n05",
    "hsk1-u17-greetings-n06",
    "hsk1-u17-greetings-n07",
    "hsk1-u17-greetings-n08",
    "hsk1-u17-greetings-n09",
    "hsk1-u17-greetings-n10",
    "hsk1-u17-greetings-boss"
  ],
  "hsk1-u18-family": [
    "hsk1-u18-family-n00",
    "hsk1-u18-family-n02",
    "hsk1-u18-family-n03",
    "hsk1-u18-family-n04",
    "hsk1-u18-family-n05",
    "hsk1-u18-family-n06",
    "hsk1-u18-family-n07",
    "hsk1-u18-family-n08",
    "hsk1-u18-family-n09",
    "hsk1-u18-family-n10",
    "hsk1-u18-family-boss"
  ],
  "hsk1-u19-numbers": [
    "hsk1-u19-numbers-n00",
    "hsk1-u19-numbers-n02",
    "hsk1-u19-numbers-n03",
    "hsk1-u19-numbers-n04",
    "hsk1-u19-numbers-n05",
    "hsk1-u19-numbers-n06",
    "hsk1-u19-numbers-n07",
    "hsk1-u19-numbers-n08",
    "hsk1-u19-numbers-n09",
    "hsk1-u19-numbers-n10",
    "hsk1-u19-numbers-boss"
  ],
  "hsk1-u20-numbers": [
    "hsk1-u20-numbers-n00",
    "hsk1-u20-numbers-n02",
    "hsk1-u20-numbers-n03",
    "hsk1-u20-numbers-n04",
    "hsk1-u20-numbers-n05",
    "hsk1-u20-numbers-n06",
    "hsk1-u20-numbers-n07",
    "hsk1-u20-numbers-n08",
    "hsk1-u20-numbers-n09",
    "hsk1-u20-numbers-n10",
    "hsk1-u20-numbers-boss"
  ],
  "hsk1-u21-food": [
    "hsk1-u21-food-n00",
    "hsk1-u21-food-n02",
    "hsk1-u21-food-n03",
    "hsk1-u21-food-n04",
    "hsk1-u21-food-n05",
    "hsk1-u21-food-n06",
    "hsk1-u21-food-n07",
    "hsk1-u21-food-n08",
    "hsk1-u21-food-n09",
    "hsk1-u21-food-n10",
    "hsk1-u21-food-boss"
  ],
  "hsk1-u22-numbers": [
    "hsk1-u22-numbers-n00",
    "hsk1-u22-numbers-n02",
    "hsk1-u22-numbers-n03",
    "hsk1-u22-numbers-n04",
    "hsk1-u22-numbers-n05",
    "hsk1-u22-numbers-n06",
    "hsk1-u22-numbers-n07",
    "hsk1-u22-numbers-n08",
    "hsk1-u22-numbers-n09",
    "hsk1-u22-numbers-n10",
    "hsk1-u22-numbers-boss"
  ],
  "hsk1-u23-food": [
    "hsk1-u23-food-n00",
    "hsk1-u23-food-n02",
    "hsk1-u23-food-n03",
    "hsk1-u23-food-n04",
    "hsk1-u23-food-n05",
    "hsk1-u23-food-n06",
    "hsk1-u23-food-n07",
    "hsk1-u23-food-n08",
    "hsk1-u23-food-n09",
    "hsk1-u23-food-n10",
    "hsk1-u23-food-boss"
  ],
  "hsk1-u24-numbers": [
    "hsk1-u24-numbers-n00",
    "hsk1-u24-numbers-n02",
    "hsk1-u24-numbers-n03",
    "hsk1-u24-numbers-n04",
    "hsk1-u24-numbers-n05",
    "hsk1-u24-numbers-n06",
    "hsk1-u24-numbers-n07",
    "hsk1-u24-numbers-n08",
    "hsk1-u24-numbers-n09",
    "hsk1-u24-numbers-n10",
    "hsk1-u24-numbers-boss"
  ],
  "hsk1-u25-numbers": [
    "hsk1-u25-numbers-n00",
    "hsk1-u25-numbers-n02",
    "hsk1-u25-numbers-n03",
    "hsk1-u25-numbers-n04",
    "hsk1-u25-numbers-n05",
    "hsk1-u25-numbers-n06",
    "hsk1-u25-numbers-n07",
    "hsk1-u25-numbers-n08",
    "hsk1-u25-numbers-n09",
    "hsk1-u25-numbers-n10",
    "hsk1-u25-numbers-boss"
  ],
  "hsk1-u26-greetings": [
    "hsk1-u26-greetings-n00",
    "hsk1-u26-greetings-n02",
    "hsk1-u26-greetings-n03",
    "hsk1-u26-greetings-n04",
    "hsk1-u26-greetings-n05",
    "hsk1-u26-greetings-n06",
    "hsk1-u26-greetings-n07",
    "hsk1-u26-greetings-n08",
    "hsk1-u26-greetings-n09",
    "hsk1-u26-greetings-n10",
    "hsk1-u26-greetings-boss"
  ],
  "hsk1-u27-time": [
    "hsk1-u27-time-n00",
    "hsk1-u27-time-n02",
    "hsk1-u27-time-n03",
    "hsk1-u27-time-n04",
    "hsk1-u27-time-n05",
    "hsk1-u27-time-n06",
    "hsk1-u27-time-n07",
    "hsk1-u27-time-n08",
    "hsk1-u27-time-n09",
    "hsk1-u27-time-n10",
    "hsk1-u27-time-boss"
  ],
  "hsk1-u28-family": [
    "hsk1-u28-family-n00",
    "hsk1-u28-family-n02",
    "hsk1-u28-family-n03",
    "hsk1-u28-family-n04",
    "hsk1-u28-family-n05",
    "hsk1-u28-family-n06",
    "hsk1-u28-family-n07",
    "hsk1-u28-family-n08",
    "hsk1-u28-family-n09",
    "hsk1-u28-family-n10",
    "hsk1-u28-family-boss"
  ],
  "hsk1-u29-unit-29": [
    "hsk1-u29-unit-29-n01",
    "hsk1-u29-unit-29-n02",
    "hsk1-u29-unit-29-boss"
  ]
}

export const hsk1NodeRequires: Record<string, string[]> = {
  "hsk1-u01-numbers-n00": [
    "hsk1-u01-numbers-vocab",
    "hsk1-u01-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u01-numbers-n02": [
    "hsk1-u01-numbers-vocab",
    "hsk1-u01-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u01-numbers-n03": [
    "hsk1-u01-numbers-vocab",
    "hsk1-u01-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u01-numbers-n04": [
    "hsk1-u01-numbers-vocab",
    "hsk1-u01-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u01-numbers-n05": [
    "hsk1-u01-numbers-vocab",
    "hsk1-u01-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u01-numbers-n06": [
    "hsk1-u01-numbers-vocab",
    "hsk1-u01-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u01-numbers-n07": [
    "hsk1-u01-numbers-vocab",
    "hsk1-u01-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u01-numbers-n08": [
    "hsk1-u01-numbers-vocab",
    "hsk1-u01-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u01-numbers-n09": [
    "hsk1-u01-numbers-vocab",
    "hsk1-u01-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u01-numbers-n10": [
    "hsk1-u01-numbers-vocab",
    "hsk1-u01-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u01-numbers-boss": [
    "hsk1-u01-numbers-vocab",
    "hsk1-u01-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u02-family-n00": [
    "hsk1-u02-family-vocab",
    "hsk1-u02-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u02-family-n02": [
    "hsk1-u02-family-vocab",
    "hsk1-u02-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u02-family-n03": [
    "hsk1-u02-family-vocab",
    "hsk1-u02-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u02-family-n04": [
    "hsk1-u02-family-vocab",
    "hsk1-u02-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u02-family-n05": [
    "hsk1-u02-family-vocab",
    "hsk1-u02-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u02-family-n06": [
    "hsk1-u02-family-vocab",
    "hsk1-u02-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u02-family-n07": [
    "hsk1-u02-family-vocab",
    "hsk1-u02-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u02-family-n08": [
    "hsk1-u02-family-vocab",
    "hsk1-u02-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u02-family-n09": [
    "hsk1-u02-family-vocab",
    "hsk1-u02-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u02-family-n10": [
    "hsk1-u02-family-vocab",
    "hsk1-u02-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u02-family-boss": [
    "hsk1-u02-family-vocab",
    "hsk1-u02-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u03-family-n00": [
    "hsk1-u03-family-vocab",
    "hsk1-u03-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u03-family-n02": [
    "hsk1-u03-family-vocab",
    "hsk1-u03-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u03-family-n03": [
    "hsk1-u03-family-vocab",
    "hsk1-u03-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u03-family-n04": [
    "hsk1-u03-family-vocab",
    "hsk1-u03-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u03-family-n05": [
    "hsk1-u03-family-vocab",
    "hsk1-u03-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u03-family-n06": [
    "hsk1-u03-family-vocab",
    "hsk1-u03-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u03-family-n07": [
    "hsk1-u03-family-vocab",
    "hsk1-u03-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u03-family-n08": [
    "hsk1-u03-family-vocab",
    "hsk1-u03-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u03-family-n09": [
    "hsk1-u03-family-vocab",
    "hsk1-u03-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u03-family-n10": [
    "hsk1-u03-family-vocab",
    "hsk1-u03-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u03-family-boss": [
    "hsk1-u03-family-vocab",
    "hsk1-u03-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u04-numbers-n00": [
    "hsk1-u04-numbers-vocab",
    "hsk1-u04-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u04-numbers-n02": [
    "hsk1-u04-numbers-vocab",
    "hsk1-u04-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u04-numbers-n03": [
    "hsk1-u04-numbers-vocab",
    "hsk1-u04-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u04-numbers-n04": [
    "hsk1-u04-numbers-vocab",
    "hsk1-u04-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u04-numbers-n05": [
    "hsk1-u04-numbers-vocab",
    "hsk1-u04-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u04-numbers-n06": [
    "hsk1-u04-numbers-vocab",
    "hsk1-u04-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u04-numbers-n07": [
    "hsk1-u04-numbers-vocab",
    "hsk1-u04-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u04-numbers-n08": [
    "hsk1-u04-numbers-vocab",
    "hsk1-u04-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u04-numbers-n09": [
    "hsk1-u04-numbers-vocab",
    "hsk1-u04-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u04-numbers-n10": [
    "hsk1-u04-numbers-vocab",
    "hsk1-u04-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u04-numbers-boss": [
    "hsk1-u04-numbers-vocab",
    "hsk1-u04-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u05-numbers-n00": [
    "hsk1-u05-numbers-vocab",
    "hsk1-u05-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u05-numbers-n02": [
    "hsk1-u05-numbers-vocab",
    "hsk1-u05-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u05-numbers-n03": [
    "hsk1-u05-numbers-vocab",
    "hsk1-u05-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u05-numbers-n04": [
    "hsk1-u05-numbers-vocab",
    "hsk1-u05-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u05-numbers-n05": [
    "hsk1-u05-numbers-vocab",
    "hsk1-u05-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u05-numbers-n06": [
    "hsk1-u05-numbers-vocab",
    "hsk1-u05-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u05-numbers-n07": [
    "hsk1-u05-numbers-vocab",
    "hsk1-u05-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u05-numbers-n08": [
    "hsk1-u05-numbers-vocab",
    "hsk1-u05-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u05-numbers-n09": [
    "hsk1-u05-numbers-vocab",
    "hsk1-u05-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u05-numbers-n10": [
    "hsk1-u05-numbers-vocab",
    "hsk1-u05-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u05-numbers-boss": [
    "hsk1-u05-numbers-vocab",
    "hsk1-u05-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u06-greetings-n00": [
    "hsk1-u06-greetings-vocab",
    "hsk1-u06-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u06-greetings-n02": [
    "hsk1-u06-greetings-vocab",
    "hsk1-u06-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u06-greetings-n03": [
    "hsk1-u06-greetings-vocab",
    "hsk1-u06-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u06-greetings-n04": [
    "hsk1-u06-greetings-vocab",
    "hsk1-u06-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u06-greetings-n05": [
    "hsk1-u06-greetings-vocab",
    "hsk1-u06-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u06-greetings-n06": [
    "hsk1-u06-greetings-vocab",
    "hsk1-u06-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u06-greetings-n07": [
    "hsk1-u06-greetings-vocab",
    "hsk1-u06-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u06-greetings-n08": [
    "hsk1-u06-greetings-vocab",
    "hsk1-u06-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u06-greetings-n09": [
    "hsk1-u06-greetings-vocab",
    "hsk1-u06-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u06-greetings-n10": [
    "hsk1-u06-greetings-vocab",
    "hsk1-u06-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u06-greetings-boss": [
    "hsk1-u06-greetings-vocab",
    "hsk1-u06-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u07-family-n00": [
    "hsk1-u07-family-vocab",
    "hsk1-u07-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u07-family-n02": [
    "hsk1-u07-family-vocab",
    "hsk1-u07-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u07-family-n03": [
    "hsk1-u07-family-vocab",
    "hsk1-u07-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u07-family-n04": [
    "hsk1-u07-family-vocab",
    "hsk1-u07-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u07-family-n05": [
    "hsk1-u07-family-vocab",
    "hsk1-u07-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u07-family-n06": [
    "hsk1-u07-family-vocab",
    "hsk1-u07-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u07-family-n07": [
    "hsk1-u07-family-vocab",
    "hsk1-u07-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u07-family-n08": [
    "hsk1-u07-family-vocab",
    "hsk1-u07-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u07-family-n09": [
    "hsk1-u07-family-vocab",
    "hsk1-u07-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u07-family-n10": [
    "hsk1-u07-family-vocab",
    "hsk1-u07-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u07-family-boss": [
    "hsk1-u07-family-vocab",
    "hsk1-u07-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u08-place-n00": [
    "hsk1-u08-place-vocab",
    "hsk1-u08-place-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u08-place-n02": [
    "hsk1-u08-place-vocab",
    "hsk1-u08-place-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u08-place-n03": [
    "hsk1-u08-place-vocab",
    "hsk1-u08-place-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u08-place-n04": [
    "hsk1-u08-place-vocab",
    "hsk1-u08-place-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u08-place-n05": [
    "hsk1-u08-place-vocab",
    "hsk1-u08-place-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u08-place-n06": [
    "hsk1-u08-place-vocab",
    "hsk1-u08-place-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u08-place-n07": [
    "hsk1-u08-place-vocab",
    "hsk1-u08-place-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u08-place-n08": [
    "hsk1-u08-place-vocab",
    "hsk1-u08-place-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u08-place-n09": [
    "hsk1-u08-place-vocab",
    "hsk1-u08-place-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u08-place-n10": [
    "hsk1-u08-place-vocab",
    "hsk1-u08-place-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u08-place-boss": [
    "hsk1-u08-place-vocab",
    "hsk1-u08-place-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u09-food-n00": [
    "hsk1-u09-food-vocab",
    "hsk1-u09-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u09-food-n02": [
    "hsk1-u09-food-vocab",
    "hsk1-u09-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u09-food-n03": [
    "hsk1-u09-food-vocab",
    "hsk1-u09-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u09-food-n04": [
    "hsk1-u09-food-vocab",
    "hsk1-u09-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u09-food-n05": [
    "hsk1-u09-food-vocab",
    "hsk1-u09-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u09-food-n06": [
    "hsk1-u09-food-vocab",
    "hsk1-u09-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u09-food-n07": [
    "hsk1-u09-food-vocab",
    "hsk1-u09-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u09-food-n08": [
    "hsk1-u09-food-vocab",
    "hsk1-u09-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u09-food-n09": [
    "hsk1-u09-food-vocab",
    "hsk1-u09-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u09-food-n10": [
    "hsk1-u09-food-vocab",
    "hsk1-u09-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u09-food-boss": [
    "hsk1-u09-food-vocab",
    "hsk1-u09-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u10-family-n00": [
    "hsk1-u10-family-vocab",
    "hsk1-u10-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u10-family-n02": [
    "hsk1-u10-family-vocab",
    "hsk1-u10-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u10-family-n03": [
    "hsk1-u10-family-vocab",
    "hsk1-u10-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u10-family-n04": [
    "hsk1-u10-family-vocab",
    "hsk1-u10-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u10-family-n05": [
    "hsk1-u10-family-vocab",
    "hsk1-u10-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u10-family-n06": [
    "hsk1-u10-family-vocab",
    "hsk1-u10-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u10-family-n07": [
    "hsk1-u10-family-vocab",
    "hsk1-u10-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u10-family-n08": [
    "hsk1-u10-family-vocab",
    "hsk1-u10-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u10-family-n09": [
    "hsk1-u10-family-vocab",
    "hsk1-u10-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u10-family-n10": [
    "hsk1-u10-family-vocab",
    "hsk1-u10-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u10-family-boss": [
    "hsk1-u10-family-vocab",
    "hsk1-u10-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u11-numbers-n00": [
    "hsk1-u11-numbers-vocab",
    "hsk1-u11-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u11-numbers-n02": [
    "hsk1-u11-numbers-vocab",
    "hsk1-u11-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u11-numbers-n03": [
    "hsk1-u11-numbers-vocab",
    "hsk1-u11-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u11-numbers-n04": [
    "hsk1-u11-numbers-vocab",
    "hsk1-u11-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u11-numbers-n05": [
    "hsk1-u11-numbers-vocab",
    "hsk1-u11-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u11-numbers-n06": [
    "hsk1-u11-numbers-vocab",
    "hsk1-u11-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u11-numbers-n07": [
    "hsk1-u11-numbers-vocab",
    "hsk1-u11-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u11-numbers-n08": [
    "hsk1-u11-numbers-vocab",
    "hsk1-u11-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u11-numbers-n09": [
    "hsk1-u11-numbers-vocab",
    "hsk1-u11-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u11-numbers-n10": [
    "hsk1-u11-numbers-vocab",
    "hsk1-u11-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u11-numbers-boss": [
    "hsk1-u11-numbers-vocab",
    "hsk1-u11-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u12-family-n00": [
    "hsk1-u12-family-vocab",
    "hsk1-u12-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u12-family-n02": [
    "hsk1-u12-family-vocab",
    "hsk1-u12-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u12-family-n03": [
    "hsk1-u12-family-vocab",
    "hsk1-u12-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u12-family-n04": [
    "hsk1-u12-family-vocab",
    "hsk1-u12-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u12-family-n05": [
    "hsk1-u12-family-vocab",
    "hsk1-u12-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u12-family-n06": [
    "hsk1-u12-family-vocab",
    "hsk1-u12-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u12-family-n07": [
    "hsk1-u12-family-vocab",
    "hsk1-u12-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u12-family-n08": [
    "hsk1-u12-family-vocab",
    "hsk1-u12-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u12-family-n09": [
    "hsk1-u12-family-vocab",
    "hsk1-u12-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u12-family-n10": [
    "hsk1-u12-family-vocab",
    "hsk1-u12-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u12-family-boss": [
    "hsk1-u12-family-vocab",
    "hsk1-u12-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u13-numbers-n00": [
    "hsk1-u13-numbers-vocab",
    "hsk1-u13-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u13-numbers-n02": [
    "hsk1-u13-numbers-vocab",
    "hsk1-u13-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u13-numbers-n03": [
    "hsk1-u13-numbers-vocab",
    "hsk1-u13-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u13-numbers-n04": [
    "hsk1-u13-numbers-vocab",
    "hsk1-u13-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u13-numbers-n05": [
    "hsk1-u13-numbers-vocab",
    "hsk1-u13-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u13-numbers-n06": [
    "hsk1-u13-numbers-vocab",
    "hsk1-u13-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u13-numbers-n07": [
    "hsk1-u13-numbers-vocab",
    "hsk1-u13-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u13-numbers-n08": [
    "hsk1-u13-numbers-vocab",
    "hsk1-u13-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u13-numbers-n09": [
    "hsk1-u13-numbers-vocab",
    "hsk1-u13-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u13-numbers-n10": [
    "hsk1-u13-numbers-vocab",
    "hsk1-u13-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u13-numbers-boss": [
    "hsk1-u13-numbers-vocab",
    "hsk1-u13-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u14-family-n00": [
    "hsk1-u14-family-vocab",
    "hsk1-u14-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u14-family-n02": [
    "hsk1-u14-family-vocab",
    "hsk1-u14-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u14-family-n03": [
    "hsk1-u14-family-vocab",
    "hsk1-u14-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u14-family-n04": [
    "hsk1-u14-family-vocab",
    "hsk1-u14-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u14-family-n05": [
    "hsk1-u14-family-vocab",
    "hsk1-u14-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u14-family-n06": [
    "hsk1-u14-family-vocab",
    "hsk1-u14-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u14-family-n07": [
    "hsk1-u14-family-vocab",
    "hsk1-u14-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u14-family-n08": [
    "hsk1-u14-family-vocab",
    "hsk1-u14-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u14-family-n09": [
    "hsk1-u14-family-vocab",
    "hsk1-u14-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u14-family-n10": [
    "hsk1-u14-family-vocab",
    "hsk1-u14-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u14-family-boss": [
    "hsk1-u14-family-vocab",
    "hsk1-u14-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u15-numbers-n00": [
    "hsk1-u15-numbers-vocab",
    "hsk1-u15-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u15-numbers-n02": [
    "hsk1-u15-numbers-vocab",
    "hsk1-u15-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u15-numbers-n03": [
    "hsk1-u15-numbers-vocab",
    "hsk1-u15-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u15-numbers-n04": [
    "hsk1-u15-numbers-vocab",
    "hsk1-u15-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u15-numbers-n05": [
    "hsk1-u15-numbers-vocab",
    "hsk1-u15-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u15-numbers-n06": [
    "hsk1-u15-numbers-vocab",
    "hsk1-u15-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u15-numbers-n07": [
    "hsk1-u15-numbers-vocab",
    "hsk1-u15-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u15-numbers-n08": [
    "hsk1-u15-numbers-vocab",
    "hsk1-u15-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u15-numbers-n09": [
    "hsk1-u15-numbers-vocab",
    "hsk1-u15-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u15-numbers-n10": [
    "hsk1-u15-numbers-vocab",
    "hsk1-u15-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u15-numbers-boss": [
    "hsk1-u15-numbers-vocab",
    "hsk1-u15-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u16-family-n00": [
    "hsk1-u16-family-vocab",
    "hsk1-u16-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u16-family-n02": [
    "hsk1-u16-family-vocab",
    "hsk1-u16-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u16-family-n03": [
    "hsk1-u16-family-vocab",
    "hsk1-u16-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u16-family-n04": [
    "hsk1-u16-family-vocab",
    "hsk1-u16-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u16-family-n05": [
    "hsk1-u16-family-vocab",
    "hsk1-u16-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u16-family-n06": [
    "hsk1-u16-family-vocab",
    "hsk1-u16-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u16-family-n07": [
    "hsk1-u16-family-vocab",
    "hsk1-u16-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u16-family-n08": [
    "hsk1-u16-family-vocab",
    "hsk1-u16-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u16-family-n09": [
    "hsk1-u16-family-vocab",
    "hsk1-u16-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u16-family-n10": [
    "hsk1-u16-family-vocab",
    "hsk1-u16-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u16-family-boss": [
    "hsk1-u16-family-vocab",
    "hsk1-u16-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u17-greetings-n00": [
    "hsk1-u17-greetings-vocab",
    "hsk1-u17-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u17-greetings-n02": [
    "hsk1-u17-greetings-vocab",
    "hsk1-u17-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u17-greetings-n03": [
    "hsk1-u17-greetings-vocab",
    "hsk1-u17-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u17-greetings-n04": [
    "hsk1-u17-greetings-vocab",
    "hsk1-u17-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u17-greetings-n05": [
    "hsk1-u17-greetings-vocab",
    "hsk1-u17-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u17-greetings-n06": [
    "hsk1-u17-greetings-vocab",
    "hsk1-u17-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u17-greetings-n07": [
    "hsk1-u17-greetings-vocab",
    "hsk1-u17-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u17-greetings-n08": [
    "hsk1-u17-greetings-vocab",
    "hsk1-u17-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u17-greetings-n09": [
    "hsk1-u17-greetings-vocab",
    "hsk1-u17-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u17-greetings-n10": [
    "hsk1-u17-greetings-vocab",
    "hsk1-u17-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u17-greetings-boss": [
    "hsk1-u17-greetings-vocab",
    "hsk1-u17-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u18-family-n00": [
    "hsk1-u18-family-vocab",
    "hsk1-u18-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u18-family-n02": [
    "hsk1-u18-family-vocab",
    "hsk1-u18-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u18-family-n03": [
    "hsk1-u18-family-vocab",
    "hsk1-u18-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u18-family-n04": [
    "hsk1-u18-family-vocab",
    "hsk1-u18-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u18-family-n05": [
    "hsk1-u18-family-vocab",
    "hsk1-u18-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u18-family-n06": [
    "hsk1-u18-family-vocab",
    "hsk1-u18-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u18-family-n07": [
    "hsk1-u18-family-vocab",
    "hsk1-u18-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u18-family-n08": [
    "hsk1-u18-family-vocab",
    "hsk1-u18-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u18-family-n09": [
    "hsk1-u18-family-vocab",
    "hsk1-u18-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u18-family-n10": [
    "hsk1-u18-family-vocab",
    "hsk1-u18-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u18-family-boss": [
    "hsk1-u18-family-vocab",
    "hsk1-u18-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u19-numbers-n00": [
    "hsk1-u19-numbers-vocab",
    "hsk1-u19-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u19-numbers-n02": [
    "hsk1-u19-numbers-vocab",
    "hsk1-u19-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u19-numbers-n03": [
    "hsk1-u19-numbers-vocab",
    "hsk1-u19-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u19-numbers-n04": [
    "hsk1-u19-numbers-vocab",
    "hsk1-u19-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u19-numbers-n05": [
    "hsk1-u19-numbers-vocab",
    "hsk1-u19-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u19-numbers-n06": [
    "hsk1-u19-numbers-vocab",
    "hsk1-u19-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u19-numbers-n07": [
    "hsk1-u19-numbers-vocab",
    "hsk1-u19-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u19-numbers-n08": [
    "hsk1-u19-numbers-vocab",
    "hsk1-u19-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u19-numbers-n09": [
    "hsk1-u19-numbers-vocab",
    "hsk1-u19-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u19-numbers-n10": [
    "hsk1-u19-numbers-vocab",
    "hsk1-u19-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u19-numbers-boss": [
    "hsk1-u19-numbers-vocab",
    "hsk1-u19-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u20-numbers-n00": [
    "hsk1-u20-numbers-vocab",
    "hsk1-u20-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u20-numbers-n02": [
    "hsk1-u20-numbers-vocab",
    "hsk1-u20-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u20-numbers-n03": [
    "hsk1-u20-numbers-vocab",
    "hsk1-u20-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u20-numbers-n04": [
    "hsk1-u20-numbers-vocab",
    "hsk1-u20-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u20-numbers-n05": [
    "hsk1-u20-numbers-vocab",
    "hsk1-u20-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u20-numbers-n06": [
    "hsk1-u20-numbers-vocab",
    "hsk1-u20-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u20-numbers-n07": [
    "hsk1-u20-numbers-vocab",
    "hsk1-u20-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u20-numbers-n08": [
    "hsk1-u20-numbers-vocab",
    "hsk1-u20-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u20-numbers-n09": [
    "hsk1-u20-numbers-vocab",
    "hsk1-u20-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u20-numbers-n10": [
    "hsk1-u20-numbers-vocab",
    "hsk1-u20-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u20-numbers-boss": [
    "hsk1-u20-numbers-vocab",
    "hsk1-u20-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u21-food-n00": [
    "hsk1-u21-food-vocab",
    "hsk1-u21-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u21-food-n02": [
    "hsk1-u21-food-vocab",
    "hsk1-u21-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u21-food-n03": [
    "hsk1-u21-food-vocab",
    "hsk1-u21-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u21-food-n04": [
    "hsk1-u21-food-vocab",
    "hsk1-u21-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u21-food-n05": [
    "hsk1-u21-food-vocab",
    "hsk1-u21-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u21-food-n06": [
    "hsk1-u21-food-vocab",
    "hsk1-u21-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u21-food-n07": [
    "hsk1-u21-food-vocab",
    "hsk1-u21-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u21-food-n08": [
    "hsk1-u21-food-vocab",
    "hsk1-u21-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u21-food-n09": [
    "hsk1-u21-food-vocab",
    "hsk1-u21-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u21-food-n10": [
    "hsk1-u21-food-vocab",
    "hsk1-u21-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u21-food-boss": [
    "hsk1-u21-food-vocab",
    "hsk1-u21-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u22-numbers-n00": [
    "hsk1-u22-numbers-vocab",
    "hsk1-u22-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u22-numbers-n02": [
    "hsk1-u22-numbers-vocab",
    "hsk1-u22-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u22-numbers-n03": [
    "hsk1-u22-numbers-vocab",
    "hsk1-u22-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u22-numbers-n04": [
    "hsk1-u22-numbers-vocab",
    "hsk1-u22-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u22-numbers-n05": [
    "hsk1-u22-numbers-vocab",
    "hsk1-u22-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u22-numbers-n06": [
    "hsk1-u22-numbers-vocab",
    "hsk1-u22-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u22-numbers-n07": [
    "hsk1-u22-numbers-vocab",
    "hsk1-u22-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u22-numbers-n08": [
    "hsk1-u22-numbers-vocab",
    "hsk1-u22-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u22-numbers-n09": [
    "hsk1-u22-numbers-vocab",
    "hsk1-u22-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u22-numbers-n10": [
    "hsk1-u22-numbers-vocab",
    "hsk1-u22-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u22-numbers-boss": [
    "hsk1-u22-numbers-vocab",
    "hsk1-u22-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u23-food-n00": [
    "hsk1-u23-food-vocab",
    "hsk1-u23-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u23-food-n02": [
    "hsk1-u23-food-vocab",
    "hsk1-u23-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u23-food-n03": [
    "hsk1-u23-food-vocab",
    "hsk1-u23-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u23-food-n04": [
    "hsk1-u23-food-vocab",
    "hsk1-u23-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u23-food-n05": [
    "hsk1-u23-food-vocab",
    "hsk1-u23-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u23-food-n06": [
    "hsk1-u23-food-vocab",
    "hsk1-u23-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u23-food-n07": [
    "hsk1-u23-food-vocab",
    "hsk1-u23-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u23-food-n08": [
    "hsk1-u23-food-vocab",
    "hsk1-u23-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u23-food-n09": [
    "hsk1-u23-food-vocab",
    "hsk1-u23-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u23-food-n10": [
    "hsk1-u23-food-vocab",
    "hsk1-u23-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u23-food-boss": [
    "hsk1-u23-food-vocab",
    "hsk1-u23-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u24-numbers-n00": [
    "hsk1-u24-numbers-vocab",
    "hsk1-u24-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u24-numbers-n02": [
    "hsk1-u24-numbers-vocab",
    "hsk1-u24-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u24-numbers-n03": [
    "hsk1-u24-numbers-vocab",
    "hsk1-u24-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u24-numbers-n04": [
    "hsk1-u24-numbers-vocab",
    "hsk1-u24-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u24-numbers-n05": [
    "hsk1-u24-numbers-vocab",
    "hsk1-u24-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u24-numbers-n06": [
    "hsk1-u24-numbers-vocab",
    "hsk1-u24-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u24-numbers-n07": [
    "hsk1-u24-numbers-vocab",
    "hsk1-u24-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u24-numbers-n08": [
    "hsk1-u24-numbers-vocab",
    "hsk1-u24-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u24-numbers-n09": [
    "hsk1-u24-numbers-vocab",
    "hsk1-u24-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u24-numbers-n10": [
    "hsk1-u24-numbers-vocab",
    "hsk1-u24-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u24-numbers-boss": [
    "hsk1-u24-numbers-vocab",
    "hsk1-u24-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u25-numbers-n00": [
    "hsk1-u25-numbers-vocab",
    "hsk1-u25-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u25-numbers-n02": [
    "hsk1-u25-numbers-vocab",
    "hsk1-u25-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u25-numbers-n03": [
    "hsk1-u25-numbers-vocab",
    "hsk1-u25-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u25-numbers-n04": [
    "hsk1-u25-numbers-vocab",
    "hsk1-u25-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u25-numbers-n05": [
    "hsk1-u25-numbers-vocab",
    "hsk1-u25-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u25-numbers-n06": [
    "hsk1-u25-numbers-vocab",
    "hsk1-u25-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u25-numbers-n07": [
    "hsk1-u25-numbers-vocab",
    "hsk1-u25-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u25-numbers-n08": [
    "hsk1-u25-numbers-vocab",
    "hsk1-u25-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u25-numbers-n09": [
    "hsk1-u25-numbers-vocab",
    "hsk1-u25-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u25-numbers-n10": [
    "hsk1-u25-numbers-vocab",
    "hsk1-u25-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u25-numbers-boss": [
    "hsk1-u25-numbers-vocab",
    "hsk1-u25-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u26-greetings-n00": [
    "hsk1-u26-greetings-vocab",
    "hsk1-u26-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u26-greetings-n02": [
    "hsk1-u26-greetings-vocab",
    "hsk1-u26-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u26-greetings-n03": [
    "hsk1-u26-greetings-vocab",
    "hsk1-u26-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u26-greetings-n04": [
    "hsk1-u26-greetings-vocab",
    "hsk1-u26-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u26-greetings-n05": [
    "hsk1-u26-greetings-vocab",
    "hsk1-u26-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u26-greetings-n06": [
    "hsk1-u26-greetings-vocab",
    "hsk1-u26-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u26-greetings-n07": [
    "hsk1-u26-greetings-vocab",
    "hsk1-u26-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u26-greetings-n08": [
    "hsk1-u26-greetings-vocab",
    "hsk1-u26-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u26-greetings-n09": [
    "hsk1-u26-greetings-vocab",
    "hsk1-u26-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u26-greetings-n10": [
    "hsk1-u26-greetings-vocab",
    "hsk1-u26-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u26-greetings-boss": [
    "hsk1-u26-greetings-vocab",
    "hsk1-u26-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u27-time-n00": [
    "hsk1-u27-time-vocab",
    "hsk1-u27-time-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u27-time-n02": [
    "hsk1-u27-time-vocab",
    "hsk1-u27-time-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u27-time-n03": [
    "hsk1-u27-time-vocab",
    "hsk1-u27-time-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u27-time-n04": [
    "hsk1-u27-time-vocab",
    "hsk1-u27-time-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u27-time-n05": [
    "hsk1-u27-time-vocab",
    "hsk1-u27-time-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u27-time-n06": [
    "hsk1-u27-time-vocab",
    "hsk1-u27-time-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u27-time-n07": [
    "hsk1-u27-time-vocab",
    "hsk1-u27-time-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u27-time-n08": [
    "hsk1-u27-time-vocab",
    "hsk1-u27-time-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u27-time-n09": [
    "hsk1-u27-time-vocab",
    "hsk1-u27-time-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u27-time-n10": [
    "hsk1-u27-time-vocab",
    "hsk1-u27-time-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u27-time-boss": [
    "hsk1-u27-time-vocab",
    "hsk1-u27-time-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u28-family-n00": [
    "hsk1-u28-family-vocab",
    "hsk1-u28-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u28-family-n02": [
    "hsk1-u28-family-vocab",
    "hsk1-u28-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u28-family-n03": [
    "hsk1-u28-family-vocab",
    "hsk1-u28-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u28-family-n04": [
    "hsk1-u28-family-vocab",
    "hsk1-u28-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u28-family-n05": [
    "hsk1-u28-family-vocab",
    "hsk1-u28-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u28-family-n06": [
    "hsk1-u28-family-vocab",
    "hsk1-u28-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u28-family-n07": [
    "hsk1-u28-family-vocab",
    "hsk1-u28-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u28-family-n08": [
    "hsk1-u28-family-vocab",
    "hsk1-u28-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u28-family-n09": [
    "hsk1-u28-family-vocab",
    "hsk1-u28-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u28-family-n10": [
    "hsk1-u28-family-vocab",
    "hsk1-u28-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u28-family-boss": [
    "hsk1-u28-family-vocab",
    "hsk1-u28-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u29-unit-29-n01": [
    "hsk1-u29-unit-29-vocab",
    "hsk1-u29-unit-29-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u29-unit-29-n02": [
    "hsk1-u29-unit-29-vocab",
    "hsk1-u29-unit-29-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u29-unit-29-boss": [
    "hsk1-u29-unit-29-vocab",
    "hsk1-u29-unit-29-grammar",
    "hsk-pinyin-ready"
  ]
}
