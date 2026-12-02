/** AUTO-GENERATED — npm run curriculum:build -- 1 */
import type { Chapter } from '../../../types/game'
import type { ChapterLesson } from '../../lessons'

export const hsk1Meta = {
  "level": 1,
  "generatedAt": "2026-12-02T14:39:56.929Z",
  "stats": {
    "words": 506,
    "units": 29,
    "nodes": 283,
    "clipsEstimate": 506
  },
  "llmUsed": false,
  "pendingViReview": 506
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
      "hsk1-u01-numbers-n01"
    ],
    "bossNodeIds": [
      "hsk1-u01-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u01-numbers-n01",
        "chapterId": "hsk1-u01-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "爱",
          "pinyin": "ài",
          "rawPinyin": "ai4",
          "meaningVi": "[xem EN] To love"
        },
        "explanation": {
          "breakdown": "HSK 1: to love; to be fond of; to like",
          "examples": [
            {
              "hanzi": "爱",
              "pinyin": "ài",
              "vi": "[xem EN] To love"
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
          "hanzi": "爱好",
          "pinyin": "ài hào",
          "rawPinyin": "ai4hao4",
          "meaningVi": "[xem EN] To like"
        },
        "explanation": {
          "breakdown": "HSK 1: to like; to be fond of; to take pleasure in; to be keen on",
          "examples": [
            {
              "hanzi": "爱好",
              "pinyin": "ài hào",
              "vi": "[xem EN] To like"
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
          "hanzi": "八",
          "pinyin": "bā",
          "rawPinyin": "ba1",
          "meaningVi": "[xem EN] Eight"
        },
        "explanation": {
          "breakdown": "HSK 1: eight; 8",
          "examples": [
            {
              "hanzi": "八",
              "pinyin": "bā",
              "vi": "[xem EN] Eight"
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
          "hanzi": "爸",
          "pinyin": "bà",
          "rawPinyin": "ba4",
          "meaningVi": "[xem EN] Father"
        },
        "explanation": {
          "breakdown": "HSK 1: father",
          "examples": [
            {
              "hanzi": "爸",
              "pinyin": "bà",
              "vi": "[xem EN] Father"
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
          "hanzi": "爸爸",
          "pinyin": "bà ba",
          "rawPinyin": "ba4ba5",
          "meaningVi": "[xem EN] "
        },
        "explanation": {
          "breakdown": "HSK 1: (coll.) father; dad",
          "examples": [
            {
              "hanzi": "爸爸",
              "pinyin": "bà ba",
              "vi": "[xem EN] "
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
          "hanzi": "吧",
          "pinyin": "bā",
          "rawPinyin": "ba1",
          "meaningVi": "[xem EN] Bar"
        },
        "explanation": {
          "breakdown": "HSK 1: bar (loanword) (serving drinks, or providing Internet access etc)",
          "examples": [
            {
              "hanzi": "吧",
              "pinyin": "bā",
              "vi": "[xem EN] Bar"
            }
          ]
        }
      },
      {
        "id": "hsk1-u01-numbers-n07",
        "chapterId": "hsk1-u01-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "白",
          "pinyin": "Bái",
          "rawPinyin": "Bai2",
          "meaningVi": "[xem EN] Surname Bai"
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
          "translationVi": "[xem EN] Surname Bai"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Bai",
          "examples": []
        }
      },
      {
        "id": "hsk1-u01-numbers-n08",
        "chapterId": "hsk1-u01-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "白天",
          "pinyin": "bái tiān",
          "rawPinyin": "bai2tian1",
          "meaningVi": "[xem EN] Daytime"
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
          "translationVi": "[xem EN] Daytime"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: daytime",
          "examples": []
        }
      },
      {
        "id": "hsk1-u01-numbers-n09",
        "chapterId": "hsk1-u01-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "百",
          "pinyin": "Bǎi",
          "rawPinyin": "Bai3",
          "meaningVi": "[xem EN] Surname Bai"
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
          "translationVi": "[xem EN] Surname Bai"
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
          "meaningVi": "[xem EN] To love"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "爱",
              "pinyin": "ài",
              "vi": "[xem EN] To love"
            },
            {
              "hanzi": "爱好",
              "pinyin": "ài hào",
              "vi": "[xem EN] To like"
            },
            {
              "hanzi": "八",
              "pinyin": "bā",
              "vi": "[xem EN] Eight"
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
      "hsk1-u02-family-n01"
    ],
    "bossNodeIds": [
      "hsk1-u02-family-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u02-family-n01",
        "chapterId": "hsk1-u02-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "杯子",
          "pinyin": "bēi zi",
          "rawPinyin": "bei1zi5",
          "meaningVi": "[xem EN] Cup"
        },
        "explanation": {
          "breakdown": "HSK 1: cup",
          "examples": [
            {
              "hanzi": "杯子",
              "pinyin": "bēi zi",
              "vi": "[xem EN] Cup"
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
          "hanzi": "北",
          "pinyin": "běi",
          "rawPinyin": "bei3",
          "meaningVi": "[xem EN] North"
        },
        "explanation": {
          "breakdown": "HSK 1: north",
          "examples": [
            {
              "hanzi": "北",
              "pinyin": "běi",
              "vi": "[xem EN] North"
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
          "hanzi": "北边",
          "pinyin": "běi biān",
          "rawPinyin": "bei3bian1",
          "meaningVi": "[xem EN] North"
        },
        "explanation": {
          "breakdown": "HSK 1: north",
          "examples": [
            {
              "hanzi": "北边",
              "pinyin": "běi biān",
              "vi": "[xem EN] North"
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
          "hanzi": "北京",
          "pinyin": "Běi jīng",
          "rawPinyin": "Bei3jing1",
          "meaningVi": "[xem EN] Beijing"
        },
        "explanation": {
          "breakdown": "HSK 1: Beijing, capital of the People's Republic of China",
          "examples": [
            {
              "hanzi": "北京",
              "pinyin": "Běi jīng",
              "vi": "[xem EN] Beijing"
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
          "hanzi": "本",
          "pinyin": "běn",
          "rawPinyin": "ben3",
          "meaningVi": "[xem EN] Root"
        },
        "explanation": {
          "breakdown": "HSK 1: root",
          "examples": [
            {
              "hanzi": "本",
              "pinyin": "běn",
              "vi": "[xem EN] Root"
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
          "hanzi": "本子",
          "pinyin": "běn zi",
          "rawPinyin": "ben3zi5",
          "meaningVi": "[xem EN] Book"
        },
        "explanation": {
          "breakdown": "HSK 1: book",
          "examples": [
            {
              "hanzi": "本子",
              "pinyin": "běn zi",
              "vi": "[xem EN] Book"
            }
          ]
        }
      },
      {
        "id": "hsk1-u02-family-n07",
        "chapterId": "hsk1-u02-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "比",
          "pinyin": "Bǐ",
          "rawPinyin": "Bi3",
          "meaningVi": "[xem EN] Belgium"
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
          "translationVi": "[xem EN] Belgium"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: Belgium",
          "examples": []
        }
      },
      {
        "id": "hsk1-u02-family-n08",
        "chapterId": "hsk1-u02-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "别",
          "pinyin": "Bié",
          "rawPinyin": "Bie2",
          "meaningVi": "[xem EN] Surname Bie"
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
          "translationVi": "[xem EN] Surname Bie"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Bie",
          "examples": []
        }
      },
      {
        "id": "hsk1-u02-family-n09",
        "chapterId": "hsk1-u02-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "别的",
          "pinyin": "bié de",
          "rawPinyin": "bie2de5",
          "meaningVi": "[xem EN] Else"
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
          "translationVi": "[xem EN] Else"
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
          "meaningVi": "[xem EN] Cup"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "杯子",
              "pinyin": "bēi zi",
              "vi": "[xem EN] Cup"
            },
            {
              "hanzi": "北",
              "pinyin": "běi",
              "vi": "[xem EN] North"
            },
            {
              "hanzi": "北边",
              "pinyin": "běi biān",
              "vi": "[xem EN] North"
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
      "hsk1-u03-family-n01"
    ],
    "bossNodeIds": [
      "hsk1-u03-family-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u03-family-n01",
        "chapterId": "hsk1-u03-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "茶",
          "pinyin": "chá",
          "rawPinyin": "cha2",
          "meaningVi": "[xem EN] Tea"
        },
        "explanation": {
          "breakdown": "HSK 1: tea",
          "examples": [
            {
              "hanzi": "茶",
              "pinyin": "chá",
              "vi": "[xem EN] Tea"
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
          "hanzi": "差",
          "pinyin": "chā",
          "rawPinyin": "cha1",
          "meaningVi": "[xem EN] Difference"
        },
        "explanation": {
          "breakdown": "HSK 1: difference; discrepancy",
          "examples": [
            {
              "hanzi": "差",
              "pinyin": "chā",
              "vi": "[xem EN] Difference"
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
          "hanzi": "常",
          "pinyin": "Cháng",
          "rawPinyin": "Chang2",
          "meaningVi": "[xem EN] Surname Chang"
        },
        "explanation": {
          "breakdown": "HSK 1: surname Chang",
          "examples": [
            {
              "hanzi": "常",
              "pinyin": "Cháng",
              "vi": "[xem EN] Surname Chang"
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
          "hanzi": "常常",
          "pinyin": "cháng cháng",
          "rawPinyin": "chang2chang2",
          "meaningVi": "[xem EN] Frequently"
        },
        "explanation": {
          "breakdown": "HSK 1: frequently",
          "examples": [
            {
              "hanzi": "常常",
              "pinyin": "cháng cháng",
              "vi": "[xem EN] Frequently"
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
          "hanzi": "唱",
          "pinyin": "chàng",
          "rawPinyin": "chang4",
          "meaningVi": "[xem EN] To sing"
        },
        "explanation": {
          "breakdown": "HSK 1: to sing",
          "examples": [
            {
              "hanzi": "唱",
              "pinyin": "chàng",
              "vi": "[xem EN] To sing"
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
          "hanzi": "唱歌",
          "pinyin": "chàng gē",
          "rawPinyin": "chang4ge1",
          "meaningVi": "[xem EN] To sing a song"
        },
        "explanation": {
          "breakdown": "HSK 1: to sing a song",
          "examples": [
            {
              "hanzi": "唱歌",
              "pinyin": "chàng gē",
              "vi": "[xem EN] To sing a song"
            }
          ]
        }
      },
      {
        "id": "hsk1-u03-family-n07",
        "chapterId": "hsk1-u03-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "车",
          "pinyin": "Chē",
          "rawPinyin": "Che1",
          "meaningVi": "[xem EN] Surname Che"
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
          "translationVi": "[xem EN] Surname Che"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Che",
          "examples": []
        }
      },
      {
        "id": "hsk1-u03-family-n08",
        "chapterId": "hsk1-u03-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "车票",
          "pinyin": "chē piào",
          "rawPinyin": "che1piao4",
          "meaningVi": "[xem EN] Ticket"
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
          "translationVi": "[xem EN] Ticket"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: ticket (for a bus or train)",
          "examples": []
        }
      },
      {
        "id": "hsk1-u03-family-n09",
        "chapterId": "hsk1-u03-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "车上",
          "pinyin": "chē shàng",
          "rawPinyin": "che1shang4",
          "meaningVi": "[xem EN] Car"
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
          "translationVi": "[xem EN] Car"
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
          "meaningVi": "[xem EN] Tea"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "茶",
              "pinyin": "chá",
              "vi": "[xem EN] Tea"
            },
            {
              "hanzi": "差",
              "pinyin": "chā",
              "vi": "[xem EN] Difference"
            },
            {
              "hanzi": "常",
              "pinyin": "Cháng",
              "vi": "[xem EN] Surname Chang"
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
      "hsk1-u04-numbers-n01"
    ],
    "bossNodeIds": [
      "hsk1-u04-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u04-numbers-n01",
        "chapterId": "hsk1-u04-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "从",
          "pinyin": "cóng",
          "rawPinyin": "cong2",
          "meaningVi": "[xem EN] Variant of 从"
        },
        "explanation": {
          "breakdown": "HSK 1: variant of 从",
          "examples": [
            {
              "hanzi": "从",
              "pinyin": "cóng",
              "vi": "[xem EN] Variant of 从"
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
          "hanzi": "错",
          "pinyin": "Cuò",
          "rawPinyin": "Cuo4",
          "meaningVi": "[xem EN] Surname Cuo"
        },
        "explanation": {
          "breakdown": "HSK 1: surname Cuo",
          "examples": [
            {
              "hanzi": "错",
              "pinyin": "Cuò",
              "vi": "[xem EN] Surname Cuo"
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
          "hanzi": "打",
          "pinyin": "dá",
          "rawPinyin": "da2",
          "meaningVi": "[xem EN] Dozen"
        },
        "explanation": {
          "breakdown": "HSK 1: dozen (loanword)",
          "examples": [
            {
              "hanzi": "打",
              "pinyin": "dá",
              "vi": "[xem EN] Dozen"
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
          "hanzi": "打车",
          "pinyin": "dǎ chē",
          "rawPinyin": "da3che1",
          "meaningVi": "[xem EN] To take a taxi"
        },
        "explanation": {
          "breakdown": "HSK 1: to take a taxi (in town)",
          "examples": [
            {
              "hanzi": "打车",
              "pinyin": "dǎ chē",
              "vi": "[xem EN] To take a taxi"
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
          "hanzi": "打电话",
          "pinyin": "dǎ diàn huà",
          "rawPinyin": "da3dian4hua4",
          "meaningVi": "[xem EN] To make a telephone call"
        },
        "explanation": {
          "breakdown": "HSK 1: to make a telephone call",
          "examples": [
            {
              "hanzi": "打电话",
              "pinyin": "dǎ diàn huà",
              "vi": "[xem EN] To make a telephone call"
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
          "hanzi": "打开",
          "pinyin": "dǎ kāi",
          "rawPinyin": "da3kai1",
          "meaningVi": "[xem EN] To open"
        },
        "explanation": {
          "breakdown": "HSK 1: to open",
          "examples": [
            {
              "hanzi": "打开",
              "pinyin": "dǎ kāi",
              "vi": "[xem EN] To open"
            }
          ]
        }
      },
      {
        "id": "hsk1-u04-numbers-n07",
        "chapterId": "hsk1-u04-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "打球",
          "pinyin": "dǎ qiú",
          "rawPinyin": "da3qiu2",
          "meaningVi": "[xem EN] To play ball"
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
          "translationVi": "[xem EN] To play ball"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: to play ball",
          "examples": []
        }
      },
      {
        "id": "hsk1-u04-numbers-n08",
        "chapterId": "hsk1-u04-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "大",
          "pinyin": "dà",
          "rawPinyin": "da4",
          "meaningVi": "[xem EN] Big"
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
          "translationVi": "[xem EN] Big"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: big; large; great",
          "examples": []
        }
      },
      {
        "id": "hsk1-u04-numbers-n09",
        "chapterId": "hsk1-u04-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "大学",
          "pinyin": "Dà xué",
          "rawPinyin": "Da4xue2",
          "meaningVi": "[xem EN] The Great Learning"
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
          "translationVi": "[xem EN] The Great Learning"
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
          "meaningVi": "[xem EN] Variant of 从"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "从",
              "pinyin": "cóng",
              "vi": "[xem EN] Variant of 从"
            },
            {
              "hanzi": "错",
              "pinyin": "Cuò",
              "vi": "[xem EN] Surname Cuo"
            },
            {
              "hanzi": "打",
              "pinyin": "dá",
              "vi": "[xem EN] Dozen"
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
      "hsk1-u05-numbers-n01"
    ],
    "bossNodeIds": [
      "hsk1-u05-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u05-numbers-n01",
        "chapterId": "hsk1-u05-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "等",
          "pinyin": "děng",
          "rawPinyin": "deng3",
          "meaningVi": "[xem EN] Class"
        },
        "explanation": {
          "breakdown": "HSK 1: class",
          "examples": [
            {
              "hanzi": "等",
              "pinyin": "děng",
              "vi": "[xem EN] Class"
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
          "hanzi": "弟",
          "pinyin": "dì",
          "rawPinyin": "di4",
          "meaningVi": "[xem EN] Younger brother"
        },
        "explanation": {
          "breakdown": "HSK 1: younger brother",
          "examples": [
            {
              "hanzi": "弟",
              "pinyin": "dì",
              "vi": "[xem EN] Younger brother"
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
          "hanzi": "弟弟",
          "pinyin": "dì di",
          "rawPinyin": "di4di5",
          "meaningVi": "[xem EN] Younger brother"
        },
        "explanation": {
          "breakdown": "HSK 1: younger brother",
          "examples": [
            {
              "hanzi": "弟弟",
              "pinyin": "dì di",
              "vi": "[xem EN] Younger brother"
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
          "hanzi": "第",
          "pinyin": "dì",
          "rawPinyin": "di4",
          "meaningVi": "[xem EN] "
        },
        "explanation": {
          "breakdown": "HSK 1: (prefix indicating ordinal number, as in 六 \"sixth\")",
          "examples": [
            {
              "hanzi": "第",
              "pinyin": "dì",
              "vi": "[xem EN] "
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
          "hanzi": "第二",
          "pinyin": "dì èr",
          "rawPinyin": "di4er4",
          "meaningVi": "[xem EN] Second"
        },
        "explanation": {
          "breakdown": "HSK 1: second",
          "examples": [
            {
              "hanzi": "第二",
              "pinyin": "dì èr",
              "vi": "[xem EN] Second"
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
          "hanzi": "点",
          "pinyin": "diǎn",
          "rawPinyin": "dian3",
          "meaningVi": "[xem EN] Point"
        },
        "explanation": {
          "breakdown": "HSK 1: point",
          "examples": [
            {
              "hanzi": "点",
              "pinyin": "diǎn",
              "vi": "[xem EN] Point"
            }
          ]
        }
      },
      {
        "id": "hsk1-u05-numbers-n07",
        "chapterId": "hsk1-u05-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "电",
          "pinyin": "diàn",
          "rawPinyin": "dian4",
          "meaningVi": "[xem EN] Lightning"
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
          "translationVi": "[xem EN] Lightning"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: lightning",
          "examples": []
        }
      },
      {
        "id": "hsk1-u05-numbers-n08",
        "chapterId": "hsk1-u05-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "电话",
          "pinyin": "diàn huà",
          "rawPinyin": "dian4hua4",
          "meaningVi": "[xem EN] Telephone"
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
          "translationVi": "[xem EN] Telephone"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: telephone",
          "examples": []
        }
      },
      {
        "id": "hsk1-u05-numbers-n09",
        "chapterId": "hsk1-u05-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "电脑",
          "pinyin": "diàn nǎo",
          "rawPinyin": "dian4nao3",
          "meaningVi": "[xem EN] Computer"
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
          "translationVi": "[xem EN] Computer"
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
          "meaningVi": "[xem EN] Class"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "等",
              "pinyin": "děng",
              "vi": "[xem EN] Class"
            },
            {
              "hanzi": "弟",
              "pinyin": "dì",
              "vi": "[xem EN] Younger brother"
            },
            {
              "hanzi": "弟弟",
              "pinyin": "dì di",
              "vi": "[xem EN] Younger brother"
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
      "hsk1-u06-greetings-n01"
    ],
    "bossNodeIds": [
      "hsk1-u06-greetings-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u06-greetings-n01",
        "chapterId": "hsk1-u06-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "都",
          "pinyin": "Dū",
          "rawPinyin": "Du1",
          "meaningVi": "[xem EN] Surname Du"
        },
        "explanation": {
          "breakdown": "HSK 1: surname Du",
          "examples": [
            {
              "hanzi": "都",
              "pinyin": "Dū",
              "vi": "[xem EN] Surname Du"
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
          "hanzi": "读",
          "pinyin": "dòu",
          "rawPinyin": "dou4",
          "meaningVi": "[xem EN] Comma"
        },
        "explanation": {
          "breakdown": "HSK 1: comma",
          "examples": [
            {
              "hanzi": "读",
              "pinyin": "dòu",
              "vi": "[xem EN] Comma"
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
          "hanzi": "读书",
          "pinyin": "dú shū",
          "rawPinyin": "du2shu1",
          "meaningVi": "[xem EN] To read a book"
        },
        "explanation": {
          "breakdown": "HSK 1: to read a book",
          "examples": [
            {
              "hanzi": "读书",
              "pinyin": "dú shū",
              "vi": "[xem EN] To read a book"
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
          "hanzi": "对",
          "pinyin": "duì",
          "rawPinyin": "dui4",
          "meaningVi": "[xem EN] Right"
        },
        "explanation": {
          "breakdown": "HSK 1: right; correct",
          "examples": [
            {
              "hanzi": "对",
              "pinyin": "duì",
              "vi": "[xem EN] Right"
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
          "hanzi": "对不起",
          "pinyin": "duì bu qǐ",
          "rawPinyin": "dui4bu5qi3",
          "meaningVi": "[xem EN] I'm sorry"
        },
        "explanation": {
          "breakdown": "HSK 1: I'm sorry; excuse me; I beg your pardon",
          "examples": [
            {
              "hanzi": "对不起",
              "pinyin": "duì bu qǐ",
              "vi": "[xem EN] I'm sorry"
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
          "hanzi": "多",
          "pinyin": "duō",
          "rawPinyin": "duo1",
          "meaningVi": "[xem EN] Many"
        },
        "explanation": {
          "breakdown": "HSK 1: many; much",
          "examples": [
            {
              "hanzi": "多",
              "pinyin": "duō",
              "vi": "[xem EN] Many"
            }
          ]
        }
      },
      {
        "id": "hsk1-u06-greetings-n07",
        "chapterId": "hsk1-u06-greetings",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "多少",
          "pinyin": "duō shǎo",
          "rawPinyin": "duo1shao3",
          "meaningVi": "[xem EN] Number"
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
          "translationVi": "[xem EN] Number"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: number",
          "examples": []
        }
      },
      {
        "id": "hsk1-u06-greetings-n08",
        "chapterId": "hsk1-u06-greetings",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "饿",
          "pinyin": "è",
          "rawPinyin": "e4",
          "meaningVi": "[xem EN] To be hungry"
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
          "translationVi": "[xem EN] To be hungry"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: to be hungry",
          "examples": []
        }
      },
      {
        "id": "hsk1-u06-greetings-n09",
        "chapterId": "hsk1-u06-greetings",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "儿子",
          "pinyin": "ér zi",
          "rawPinyin": "er2zi5",
          "meaningVi": "[xem EN] Son"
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
          "translationVi": "[xem EN] Son"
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
          "meaningVi": "[xem EN] Surname Du"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "都",
              "pinyin": "Dū",
              "vi": "[xem EN] Surname Du"
            },
            {
              "hanzi": "读",
              "pinyin": "dòu",
              "vi": "[xem EN] Comma"
            },
            {
              "hanzi": "读书",
              "pinyin": "dú shū",
              "vi": "[xem EN] To read a book"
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
      "hsk1-u07-family-n01"
    ],
    "bossNodeIds": [
      "hsk1-u07-family-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u07-family-n01",
        "chapterId": "hsk1-u07-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "飞机",
          "pinyin": "fēi jī",
          "rawPinyin": "fei1ji1",
          "meaningVi": "[xem EN] Airplane"
        },
        "explanation": {
          "breakdown": "HSK 1: airplane",
          "examples": [
            {
              "hanzi": "飞机",
              "pinyin": "fēi jī",
              "vi": "[xem EN] Airplane"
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
          "hanzi": "非常",
          "pinyin": "fēi cháng",
          "rawPinyin": "fei1chang2",
          "meaningVi": "[xem EN] Very"
        },
        "explanation": {
          "breakdown": "HSK 1: very; really",
          "examples": [
            {
              "hanzi": "非常",
              "pinyin": "fēi cháng",
              "vi": "[xem EN] Very"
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
          "hanzi": "分",
          "pinyin": "fēn",
          "rawPinyin": "fen1",
          "meaningVi": "[xem EN] To divide"
        },
        "explanation": {
          "breakdown": "HSK 1: to divide; to separate",
          "examples": [
            {
              "hanzi": "分",
              "pinyin": "fēn",
              "vi": "[xem EN] To divide"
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
          "hanzi": "风",
          "pinyin": "fēng",
          "rawPinyin": "feng1",
          "meaningVi": "[xem EN] Wind"
        },
        "explanation": {
          "breakdown": "HSK 1: wind",
          "examples": [
            {
              "hanzi": "风",
              "pinyin": "fēng",
              "vi": "[xem EN] Wind"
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
          "hanzi": "干",
          "pinyin": "gān",
          "rawPinyin": "gan1",
          "meaningVi": "[xem EN] Old variant of 干"
        },
        "explanation": {
          "breakdown": "HSK 1: old variant of 干",
          "examples": [
            {
              "hanzi": "干",
              "pinyin": "gān",
              "vi": "[xem EN] Old variant of 干"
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
          "hanzi": "干净",
          "pinyin": "gān jìng",
          "rawPinyin": "gan1jing4",
          "meaningVi": "[xem EN] Clean"
        },
        "explanation": {
          "breakdown": "HSK 1: clean",
          "examples": [
            {
              "hanzi": "干净",
              "pinyin": "gān jìng",
              "vi": "[xem EN] Clean"
            }
          ]
        }
      },
      {
        "id": "hsk1-u07-family-n07",
        "chapterId": "hsk1-u07-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "干什么",
          "pinyin": "gàn shén me",
          "rawPinyin": "gan4shen2me5",
          "meaningVi": "[xem EN] What are you doing?"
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
          "translationVi": "[xem EN] What are you doing?"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: what are you doing?",
          "examples": []
        }
      },
      {
        "id": "hsk1-u07-family-n08",
        "chapterId": "hsk1-u07-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "高",
          "pinyin": "Gāo",
          "rawPinyin": "Gao1",
          "meaningVi": "[xem EN] Surname Gao"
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
          "translationVi": "[xem EN] Surname Gao"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Gao",
          "examples": []
        }
      },
      {
        "id": "hsk1-u07-family-n09",
        "chapterId": "hsk1-u07-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "高兴",
          "pinyin": "gāo xìng",
          "rawPinyin": "gao1xing4",
          "meaningVi": "[xem EN] Happy"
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
          "translationVi": "[xem EN] Happy"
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
          "meaningVi": "[xem EN] Airplane"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "飞机",
              "pinyin": "fēi jī",
              "vi": "[xem EN] Airplane"
            },
            {
              "hanzi": "非常",
              "pinyin": "fēi cháng",
              "vi": "[xem EN] Very"
            },
            {
              "hanzi": "分",
              "pinyin": "fēn",
              "vi": "[xem EN] To divide"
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
      "hsk1-u08-place-n01"
    ],
    "bossNodeIds": [
      "hsk1-u08-place-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u08-place-n01",
        "chapterId": "hsk1-u08-place",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "关",
          "pinyin": "Guān",
          "rawPinyin": "Guan1",
          "meaningVi": "[xem EN] Surname Guan"
        },
        "explanation": {
          "breakdown": "HSK 1: surname Guan",
          "examples": [
            {
              "hanzi": "关",
              "pinyin": "Guān",
              "vi": "[xem EN] Surname Guan"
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
          "hanzi": "关上",
          "pinyin": "guān shàng",
          "rawPinyin": "guan1shang4",
          "meaningVi": "[xem EN] To close"
        },
        "explanation": {
          "breakdown": "HSK 1: to close (a door)",
          "examples": [
            {
              "hanzi": "关上",
              "pinyin": "guān shàng",
              "vi": "[xem EN] To close"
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
          "hanzi": "贵",
          "pinyin": "guì",
          "rawPinyin": "gui4",
          "meaningVi": "[xem EN] Expensive"
        },
        "explanation": {
          "breakdown": "HSK 1: expensive",
          "examples": [
            {
              "hanzi": "贵",
              "pinyin": "guì",
              "vi": "[xem EN] Expensive"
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
          "hanzi": "国",
          "pinyin": "Guó",
          "rawPinyin": "Guo2",
          "meaningVi": "[xem EN] Surname Guo"
        },
        "explanation": {
          "breakdown": "HSK 1: surname Guo",
          "examples": [
            {
              "hanzi": "国",
              "pinyin": "Guó",
              "vi": "[xem EN] Surname Guo"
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
          "hanzi": "国家",
          "pinyin": "guó jiā",
          "rawPinyin": "guo2jia1",
          "meaningVi": "[xem EN] Country"
        },
        "explanation": {
          "breakdown": "HSK 1: country; nation; state",
          "examples": [
            {
              "hanzi": "国家",
              "pinyin": "guó jiā",
              "vi": "[xem EN] Country"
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
          "hanzi": "国外",
          "pinyin": "guó wài",
          "rawPinyin": "guo2wai4",
          "meaningVi": "[xem EN] Abroad"
        },
        "explanation": {
          "breakdown": "HSK 1: abroad",
          "examples": [
            {
              "hanzi": "国外",
              "pinyin": "guó wài",
              "vi": "[xem EN] Abroad"
            }
          ]
        }
      },
      {
        "id": "hsk1-u08-place-n07",
        "chapterId": "hsk1-u08-place",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "过",
          "pinyin": "Guō",
          "rawPinyin": "Guo1",
          "meaningVi": "[xem EN] Surname Guo"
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
          "translationVi": "[xem EN] Surname Guo"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Guo",
          "examples": []
        }
      },
      {
        "id": "hsk1-u08-place-n08",
        "chapterId": "hsk1-u08-place",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "还",
          "pinyin": "Huán",
          "rawPinyin": "Huan2",
          "meaningVi": "[xem EN] Surname Huan"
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
          "translationVi": "[xem EN] Surname Huan"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Huan",
          "examples": []
        }
      },
      {
        "id": "hsk1-u08-place-n09",
        "chapterId": "hsk1-u08-place",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "还是",
          "pinyin": "hái shi",
          "rawPinyin": "hai2shi5",
          "meaningVi": "[xem EN] Still"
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
          "translationVi": "[xem EN] Still"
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
          "meaningVi": "[xem EN] Surname Guan"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "关",
              "pinyin": "Guān",
              "vi": "[xem EN] Surname Guan"
            },
            {
              "hanzi": "关上",
              "pinyin": "guān shàng",
              "vi": "[xem EN] To close"
            },
            {
              "hanzi": "贵",
              "pinyin": "guì",
              "vi": "[xem EN] Expensive"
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
      "hsk1-u09-food-n01"
    ],
    "bossNodeIds": [
      "hsk1-u09-food-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u09-food-n01",
        "chapterId": "hsk1-u09-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "号",
          "pinyin": "háo",
          "rawPinyin": "hao2",
          "meaningVi": "[xem EN] Roar"
        },
        "explanation": {
          "breakdown": "HSK 1: roar",
          "examples": [
            {
              "hanzi": "号",
              "pinyin": "háo",
              "vi": "[xem EN] Roar"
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
          "hanzi": "喝",
          "pinyin": "hē",
          "rawPinyin": "he1",
          "meaningVi": "[xem EN] To drink"
        },
        "explanation": {
          "breakdown": "HSK 1: to drink",
          "examples": [
            {
              "hanzi": "喝",
              "pinyin": "hē",
              "vi": "[xem EN] To drink"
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
          "hanzi": "和",
          "pinyin": "hé",
          "rawPinyin": "he2",
          "meaningVi": "[xem EN] Old variant of 和"
        },
        "explanation": {
          "breakdown": "HSK 1: old variant of 和",
          "examples": [
            {
              "hanzi": "和",
              "pinyin": "hé",
              "vi": "[xem EN] Old variant of 和"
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
          "hanzi": "很",
          "pinyin": "hěn",
          "rawPinyin": "hen3",
          "meaningVi": "[xem EN] "
        },
        "explanation": {
          "breakdown": "HSK 1: (adverb of degree)",
          "examples": [
            {
              "hanzi": "很",
              "pinyin": "hěn",
              "vi": "[xem EN] "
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
          "hanzi": "后",
          "pinyin": "Hòu",
          "rawPinyin": "Hou4",
          "meaningVi": "[xem EN] Surname Hou"
        },
        "explanation": {
          "breakdown": "HSK 1: surname Hou",
          "examples": [
            {
              "hanzi": "后",
              "pinyin": "Hòu",
              "vi": "[xem EN] Surname Hou"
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
          "hanzi": "后边",
          "pinyin": "hòu bian",
          "rawPinyin": "hou4bian5",
          "meaningVi": "[xem EN] The back"
        },
        "explanation": {
          "breakdown": "HSK 1: the back; the rear; the last bit",
          "examples": [
            {
              "hanzi": "后边",
              "pinyin": "hòu bian",
              "vi": "[xem EN] The back"
            }
          ]
        }
      },
      {
        "id": "hsk1-u09-food-n07",
        "chapterId": "hsk1-u09-food",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "后天",
          "pinyin": "hòu tiān",
          "rawPinyin": "hou4tian1",
          "meaningVi": "[xem EN] The day after tomorrow"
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
          "translationVi": "[xem EN] The day after tomorrow"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: the day after tomorrow",
          "examples": []
        }
      },
      {
        "id": "hsk1-u09-food-n08",
        "chapterId": "hsk1-u09-food",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "花",
          "pinyin": "Huā",
          "rawPinyin": "Hua1",
          "meaningVi": "[xem EN] Surname Hua"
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
          "translationVi": "[xem EN] Surname Hua"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Hua",
          "examples": []
        }
      },
      {
        "id": "hsk1-u09-food-n09",
        "chapterId": "hsk1-u09-food",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "话",
          "pinyin": "huà",
          "rawPinyin": "hua4",
          "meaningVi": "[xem EN] Dialect"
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
          "translationVi": "[xem EN] Dialect"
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
          "meaningVi": "[xem EN] Roar"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "号",
              "pinyin": "háo",
              "vi": "[xem EN] Roar"
            },
            {
              "hanzi": "喝",
              "pinyin": "hē",
              "vi": "[xem EN] To drink"
            },
            {
              "hanzi": "和",
              "pinyin": "hé",
              "vi": "[xem EN] Old variant of 和"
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
      "hsk1-u10-family-n01"
    ],
    "bossNodeIds": [
      "hsk1-u10-family-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u10-family-n01",
        "chapterId": "hsk1-u10-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "机场",
          "pinyin": "jī chǎng",
          "rawPinyin": "ji1chang3",
          "meaningVi": "[xem EN] Airport"
        },
        "explanation": {
          "breakdown": "HSK 1: airport; airfield",
          "examples": [
            {
              "hanzi": "机场",
              "pinyin": "jī chǎng",
              "vi": "[xem EN] Airport"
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
          "hanzi": "机票",
          "pinyin": "jī piào",
          "rawPinyin": "ji1piao4",
          "meaningVi": "[xem EN] Air ticket"
        },
        "explanation": {
          "breakdown": "HSK 1: air ticket",
          "examples": [
            {
              "hanzi": "机票",
              "pinyin": "jī piào",
              "vi": "[xem EN] Air ticket"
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
          "hanzi": "鸡蛋",
          "pinyin": "jī dàn",
          "rawPinyin": "ji1dan4",
          "meaningVi": "[xem EN] "
        },
        "explanation": {
          "breakdown": "HSK 1: (chicken) egg",
          "examples": [
            {
              "hanzi": "鸡蛋",
              "pinyin": "jī dàn",
              "vi": "[xem EN] "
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
          "hanzi": "几",
          "pinyin": "jī",
          "rawPinyin": "ji1",
          "meaningVi": "[xem EN] Small table"
        },
        "explanation": {
          "breakdown": "HSK 1: small table",
          "examples": [
            {
              "hanzi": "几",
              "pinyin": "jī",
              "vi": "[xem EN] Small table"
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
          "hanzi": "记",
          "pinyin": "jì",
          "rawPinyin": "ji4",
          "meaningVi": "[xem EN] To record"
        },
        "explanation": {
          "breakdown": "HSK 1: to record",
          "examples": [
            {
              "hanzi": "记",
              "pinyin": "jì",
              "vi": "[xem EN] To record"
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
          "hanzi": "记得",
          "pinyin": "jì de",
          "rawPinyin": "ji4de5",
          "meaningVi": "[xem EN] To remember"
        },
        "explanation": {
          "breakdown": "HSK 1: to remember",
          "examples": [
            {
              "hanzi": "记得",
              "pinyin": "jì de",
              "vi": "[xem EN] To remember"
            }
          ]
        }
      },
      {
        "id": "hsk1-u10-family-n07",
        "chapterId": "hsk1-u10-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "记住",
          "pinyin": "jì zhu",
          "rawPinyin": "ji4zhu5",
          "meaningVi": "[xem EN] To remember"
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
          "translationVi": "[xem EN] To remember"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: to remember",
          "examples": []
        }
      },
      {
        "id": "hsk1-u10-family-n08",
        "chapterId": "hsk1-u10-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "家",
          "pinyin": "jiā",
          "rawPinyin": "jia1",
          "meaningVi": "[xem EN] Used in 家伙 and 家俱"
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
          "translationVi": "[xem EN] Used in 家伙 and 家俱"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: used in 家伙 and 家俱",
          "examples": []
        }
      },
      {
        "id": "hsk1-u10-family-n09",
        "chapterId": "hsk1-u10-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "家里",
          "pinyin": "jiā lǐ",
          "rawPinyin": "jia1li3",
          "meaningVi": "[xem EN] Home"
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
          "translationVi": "[xem EN] Home"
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
          "meaningVi": "[xem EN] Airport"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "机场",
              "pinyin": "jī chǎng",
              "vi": "[xem EN] Airport"
            },
            {
              "hanzi": "机票",
              "pinyin": "jī piào",
              "vi": "[xem EN] Air ticket"
            },
            {
              "hanzi": "鸡蛋",
              "pinyin": "jī dàn",
              "vi": "[xem EN] "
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
      "hsk1-u11-numbers-n01"
    ],
    "bossNodeIds": [
      "hsk1-u11-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u11-numbers-n01",
        "chapterId": "hsk1-u11-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "姐姐",
          "pinyin": "jiě jie",
          "rawPinyin": "jie3jie5",
          "meaningVi": "[xem EN] Older sister"
        },
        "explanation": {
          "breakdown": "HSK 1: older sister",
          "examples": [
            {
              "hanzi": "姐姐",
              "pinyin": "jiě jie",
              "vi": "[xem EN] Older sister"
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
          "hanzi": "今年",
          "pinyin": "jīn nián",
          "rawPinyin": "jin1nian2",
          "meaningVi": "[xem EN] This year"
        },
        "explanation": {
          "breakdown": "HSK 1: this year",
          "examples": [
            {
              "hanzi": "今年",
              "pinyin": "jīn nián",
              "vi": "[xem EN] This year"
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
          "hanzi": "今天",
          "pinyin": "jīn tiān",
          "rawPinyin": "jin1tian1",
          "meaningVi": "[xem EN] Today"
        },
        "explanation": {
          "breakdown": "HSK 1: today",
          "examples": [
            {
              "hanzi": "今天",
              "pinyin": "jīn tiān",
              "vi": "[xem EN] Today"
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
          "hanzi": "进",
          "pinyin": "jìn",
          "rawPinyin": "jin4",
          "meaningVi": "[xem EN] To go forward"
        },
        "explanation": {
          "breakdown": "HSK 1: to go forward",
          "examples": [
            {
              "hanzi": "进",
              "pinyin": "jìn",
              "vi": "[xem EN] To go forward"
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
          "hanzi": "进来",
          "pinyin": "jìn lái",
          "rawPinyin": "jin4lai2",
          "meaningVi": "[xem EN] To come in"
        },
        "explanation": {
          "breakdown": "HSK 1: to come in",
          "examples": [
            {
              "hanzi": "进来",
              "pinyin": "jìn lái",
              "vi": "[xem EN] To come in"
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
          "hanzi": "进去",
          "pinyin": "jìn qù",
          "rawPinyin": "jin4qu4",
          "meaningVi": "[xem EN] To go in"
        },
        "explanation": {
          "breakdown": "HSK 1: to go in",
          "examples": [
            {
              "hanzi": "进去",
              "pinyin": "jìn qù",
              "vi": "[xem EN] To go in"
            }
          ]
        }
      },
      {
        "id": "hsk1-u11-numbers-n07",
        "chapterId": "hsk1-u11-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "九",
          "pinyin": "jiǔ",
          "rawPinyin": "jiu3",
          "meaningVi": "[xem EN] Nine"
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
          "translationVi": "[xem EN] Nine"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: nine",
          "examples": []
        }
      },
      {
        "id": "hsk1-u11-numbers-n08",
        "chapterId": "hsk1-u11-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "就",
          "pinyin": "jiù",
          "rawPinyin": "jiu4",
          "meaningVi": "[xem EN] "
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
          "translationVi": "[xem EN] "
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: (after a suppositional clause) in that case; then",
          "examples": []
        }
      },
      {
        "id": "hsk1-u11-numbers-n09",
        "chapterId": "hsk1-u11-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "觉得",
          "pinyin": "jué de",
          "rawPinyin": "jue2de5",
          "meaningVi": "[xem EN] To think that ..."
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
          "translationVi": "[xem EN] To think that ..."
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
          "meaningVi": "[xem EN] Older sister"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "姐姐",
              "pinyin": "jiě jie",
              "vi": "[xem EN] Older sister"
            },
            {
              "hanzi": "今年",
              "pinyin": "jīn nián",
              "vi": "[xem EN] This year"
            },
            {
              "hanzi": "今天",
              "pinyin": "jīn tiān",
              "vi": "[xem EN] Today"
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
      "hsk1-u12-family-n01"
    ],
    "bossNodeIds": [
      "hsk1-u12-family-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u12-family-n01",
        "chapterId": "hsk1-u12-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "考试",
          "pinyin": "kǎo shì",
          "rawPinyin": "kao3shi4",
          "meaningVi": "[xem EN] To take an exam"
        },
        "explanation": {
          "breakdown": "HSK 1: to take an exam",
          "examples": [
            {
              "hanzi": "考试",
              "pinyin": "kǎo shì",
              "vi": "[xem EN] To take an exam"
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
          "hanzi": "渴",
          "pinyin": "kě",
          "rawPinyin": "ke3",
          "meaningVi": "[xem EN] Thirsty"
        },
        "explanation": {
          "breakdown": "HSK 1: thirsty",
          "examples": [
            {
              "hanzi": "渴",
              "pinyin": "kě",
              "vi": "[xem EN] Thirsty"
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
          "hanzi": "课",
          "pinyin": "kè",
          "rawPinyin": "ke4",
          "meaningVi": "[xem EN] Subject"
        },
        "explanation": {
          "breakdown": "HSK 1: subject",
          "examples": [
            {
              "hanzi": "课",
              "pinyin": "kè",
              "vi": "[xem EN] Subject"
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
          "hanzi": "课本",
          "pinyin": "kè běn",
          "rawPinyin": "ke4ben3",
          "meaningVi": "[xem EN] Textbook"
        },
        "explanation": {
          "breakdown": "HSK 1: textbook",
          "examples": [
            {
              "hanzi": "课本",
              "pinyin": "kè běn",
              "vi": "[xem EN] Textbook"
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
          "hanzi": "课文",
          "pinyin": "kè wén",
          "rawPinyin": "ke4wen2",
          "meaningVi": "[xem EN] Text"
        },
        "explanation": {
          "breakdown": "HSK 1: text",
          "examples": [
            {
              "hanzi": "课文",
              "pinyin": "kè wén",
              "vi": "[xem EN] Text"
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
          "hanzi": "口",
          "pinyin": "kǒu",
          "rawPinyin": "kou3",
          "meaningVi": "[xem EN] Mouth"
        },
        "explanation": {
          "breakdown": "HSK 1: mouth",
          "examples": [
            {
              "hanzi": "口",
              "pinyin": "kǒu",
              "vi": "[xem EN] Mouth"
            }
          ]
        }
      },
      {
        "id": "hsk1-u12-family-n07",
        "chapterId": "hsk1-u12-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "块",
          "pinyin": "kuài",
          "rawPinyin": "kuai4",
          "meaningVi": "[xem EN] Lump"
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
          "translationVi": "[xem EN] Lump"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: lump; chunk; piece",
          "examples": []
        }
      },
      {
        "id": "hsk1-u12-family-n08",
        "chapterId": "hsk1-u12-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "快",
          "pinyin": "kuài",
          "rawPinyin": "kuai4",
          "meaningVi": "[xem EN] Rapid"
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
          "translationVi": "[xem EN] Rapid"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: rapid",
          "examples": []
        }
      },
      {
        "id": "hsk1-u12-family-n09",
        "chapterId": "hsk1-u12-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "来",
          "pinyin": "lái",
          "rawPinyin": "lai2",
          "meaningVi": "[xem EN] To come"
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
          "translationVi": "[xem EN] To come"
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
          "meaningVi": "[xem EN] To take an exam"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "考试",
              "pinyin": "kǎo shì",
              "vi": "[xem EN] To take an exam"
            },
            {
              "hanzi": "渴",
              "pinyin": "kě",
              "vi": "[xem EN] Thirsty"
            },
            {
              "hanzi": "课",
              "pinyin": "kè",
              "vi": "[xem EN] Subject"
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
      "hsk1-u13-numbers-n01"
    ],
    "bossNodeIds": [
      "hsk1-u13-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u13-numbers-n01",
        "chapterId": "hsk1-u13-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "两",
          "pinyin": "liǎng",
          "rawPinyin": "liang3",
          "meaningVi": "[xem EN] Two"
        },
        "explanation": {
          "breakdown": "HSK 1: two",
          "examples": [
            {
              "hanzi": "两",
              "pinyin": "liǎng",
              "vi": "[xem EN] Two"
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
          "hanzi": "零",
          "pinyin": "líng",
          "rawPinyin": "ling2",
          "meaningVi": "[xem EN] Zero"
        },
        "explanation": {
          "breakdown": "HSK 1: zero",
          "examples": [
            {
              "hanzi": "零",
              "pinyin": "líng",
              "vi": "[xem EN] Zero"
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
          "hanzi": "六",
          "pinyin": "liù",
          "rawPinyin": "liu4",
          "meaningVi": "[xem EN] Six"
        },
        "explanation": {
          "breakdown": "HSK 1: six",
          "examples": [
            {
              "hanzi": "六",
              "pinyin": "liù",
              "vi": "[xem EN] Six"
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
          "hanzi": "楼",
          "pinyin": "Lóu",
          "rawPinyin": "Lou2",
          "meaningVi": "[xem EN] Surname Lou"
        },
        "explanation": {
          "breakdown": "HSK 1: surname Lou",
          "examples": [
            {
              "hanzi": "楼",
              "pinyin": "Lóu",
              "vi": "[xem EN] Surname Lou"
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
          "hanzi": "楼上",
          "pinyin": "lóu shàng",
          "rawPinyin": "lou2shang4",
          "meaningVi": "[xem EN] Upstairs"
        },
        "explanation": {
          "breakdown": "HSK 1: upstairs",
          "examples": [
            {
              "hanzi": "楼上",
              "pinyin": "lóu shàng",
              "vi": "[xem EN] Upstairs"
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
          "hanzi": "楼下",
          "pinyin": "lóu xià",
          "rawPinyin": "lou2xia4",
          "meaningVi": "[xem EN] Downstairs"
        },
        "explanation": {
          "breakdown": "HSK 1: downstairs",
          "examples": [
            {
              "hanzi": "楼下",
              "pinyin": "lóu xià",
              "vi": "[xem EN] Downstairs"
            }
          ]
        }
      },
      {
        "id": "hsk1-u13-numbers-n07",
        "chapterId": "hsk1-u13-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "路",
          "pinyin": "Lù",
          "rawPinyin": "Lu4",
          "meaningVi": "[xem EN] Surname Lu"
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
          "translationVi": "[xem EN] Surname Lu"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Lu",
          "examples": []
        }
      },
      {
        "id": "hsk1-u13-numbers-n08",
        "chapterId": "hsk1-u13-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "路口",
          "pinyin": "lù kǒu",
          "rawPinyin": "lu4kou3",
          "meaningVi": "[xem EN] Crossing"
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
          "translationVi": "[xem EN] Crossing"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: crossing",
          "examples": []
        }
      },
      {
        "id": "hsk1-u13-numbers-n09",
        "chapterId": "hsk1-u13-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "路上",
          "pinyin": "lù shang",
          "rawPinyin": "lu4shang5",
          "meaningVi": "[xem EN] On the road"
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
          "translationVi": "[xem EN] On the road"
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
          "meaningVi": "[xem EN] Two"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "两",
              "pinyin": "liǎng",
              "vi": "[xem EN] Two"
            },
            {
              "hanzi": "零",
              "pinyin": "líng",
              "vi": "[xem EN] Zero"
            },
            {
              "hanzi": "六",
              "pinyin": "liù",
              "vi": "[xem EN] Six"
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
      "hsk1-u14-family-n01"
    ],
    "bossNodeIds": [
      "hsk1-u14-family-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u14-family-n01",
        "chapterId": "hsk1-u14-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "没",
          "pinyin": "méi",
          "rawPinyin": "mei2",
          "meaningVi": "[xem EN] "
        },
        "explanation": {
          "breakdown": "HSK 1: (negative prefix for verbs) have not; not",
          "examples": [
            {
              "hanzi": "没",
              "pinyin": "méi",
              "vi": "[xem EN] "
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
          "hanzi": "没关系",
          "pinyin": "méi guān xi",
          "rawPinyin": "mei2guan1xi5",
          "meaningVi": "[xem EN] It doesn't matter"
        },
        "explanation": {
          "breakdown": "HSK 1: it doesn't matter",
          "examples": [
            {
              "hanzi": "没关系",
              "pinyin": "méi guān xi",
              "vi": "[xem EN] It doesn't matter"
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
          "hanzi": "没什么",
          "pinyin": "méi shén me",
          "rawPinyin": "mei2shen2me5",
          "meaningVi": "[xem EN] Nothing"
        },
        "explanation": {
          "breakdown": "HSK 1: nothing",
          "examples": [
            {
              "hanzi": "没什么",
              "pinyin": "méi shén me",
              "vi": "[xem EN] Nothing"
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
          "hanzi": "没事儿",
          "pinyin": "méi shì r",
          "rawPinyin": "mei2shi4r5",
          "meaningVi": "[xem EN] To have spare time"
        },
        "explanation": {
          "breakdown": "HSK 1: to have spare time",
          "examples": [
            {
              "hanzi": "没事儿",
              "pinyin": "méi shì r",
              "vi": "[xem EN] To have spare time"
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
          "hanzi": "没有",
          "pinyin": "méi yǒu",
          "rawPinyin": "mei2you3",
          "meaningVi": "[xem EN] Haven't"
        },
        "explanation": {
          "breakdown": "HSK 1: haven't",
          "examples": [
            {
              "hanzi": "没有",
              "pinyin": "méi yǒu",
              "vi": "[xem EN] Haven't"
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
          "hanzi": "妹",
          "pinyin": "mèi",
          "rawPinyin": "mei4",
          "meaningVi": "[xem EN] Younger sister"
        },
        "explanation": {
          "breakdown": "HSK 1: younger sister",
          "examples": [
            {
              "hanzi": "妹",
              "pinyin": "mèi",
              "vi": "[xem EN] Younger sister"
            }
          ]
        }
      },
      {
        "id": "hsk1-u14-family-n07",
        "chapterId": "hsk1-u14-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "妹妹",
          "pinyin": "mèi mei",
          "rawPinyin": "mei4mei5",
          "meaningVi": "[xem EN] Younger sister"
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
          "translationVi": "[xem EN] Younger sister"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: younger sister",
          "examples": []
        }
      },
      {
        "id": "hsk1-u14-family-n08",
        "chapterId": "hsk1-u14-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "门",
          "pinyin": "Mén",
          "rawPinyin": "Men2",
          "meaningVi": "[xem EN] Surname Men"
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
          "translationVi": "[xem EN] Surname Men"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Men",
          "examples": []
        }
      },
      {
        "id": "hsk1-u14-family-n09",
        "chapterId": "hsk1-u14-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "门口",
          "pinyin": "mén kǒu",
          "rawPinyin": "men2kou3",
          "meaningVi": "[xem EN] Doorway"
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
          "translationVi": "[xem EN] Doorway"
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
          "meaningVi": "[xem EN] "
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "没",
              "pinyin": "méi",
              "vi": "[xem EN] "
            },
            {
              "hanzi": "没关系",
              "pinyin": "méi guān xi",
              "vi": "[xem EN] It doesn't matter"
            },
            {
              "hanzi": "没什么",
              "pinyin": "méi shén me",
              "vi": "[xem EN] Nothing"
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
      "hsk1-u15-numbers-n01"
    ],
    "bossNodeIds": [
      "hsk1-u15-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u15-numbers-n01",
        "chapterId": "hsk1-u15-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "拿",
          "pinyin": "ná",
          "rawPinyin": "na2",
          "meaningVi": "[xem EN] Old variant of 拿"
        },
        "explanation": {
          "breakdown": "HSK 1: old variant of 拿",
          "examples": [
            {
              "hanzi": "拿",
              "pinyin": "ná",
              "vi": "[xem EN] Old variant of 拿"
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
          "hanzi": "哪",
          "pinyin": "nǎ",
          "rawPinyin": "na3",
          "meaningVi": "[xem EN] How"
        },
        "explanation": {
          "breakdown": "HSK 1: how",
          "examples": [
            {
              "hanzi": "哪",
              "pinyin": "nǎ",
              "vi": "[xem EN] How"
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
          "hanzi": "哪儿",
          "pinyin": "nǎ r",
          "rawPinyin": "na3r5",
          "meaningVi": "[xem EN] Where?"
        },
        "explanation": {
          "breakdown": "HSK 1: where?",
          "examples": [
            {
              "hanzi": "哪儿",
              "pinyin": "nǎ r",
              "vi": "[xem EN] Where?"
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
          "hanzi": "哪里",
          "pinyin": "nǎ lǐ",
          "rawPinyin": "na3li3",
          "meaningVi": "[xem EN] Where?"
        },
        "explanation": {
          "breakdown": "HSK 1: where?",
          "examples": [
            {
              "hanzi": "哪里",
              "pinyin": "nǎ lǐ",
              "vi": "[xem EN] Where?"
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
          "hanzi": "哪些",
          "pinyin": "nǎ xiē",
          "rawPinyin": "na3xie1",
          "meaningVi": "[xem EN] Which ones?"
        },
        "explanation": {
          "breakdown": "HSK 1: which ones?",
          "examples": [
            {
              "hanzi": "哪些",
              "pinyin": "nǎ xiē",
              "vi": "[xem EN] Which ones?"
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
          "hanzi": "那",
          "pinyin": "Nā",
          "rawPinyin": "Na1",
          "meaningVi": "[xem EN] Surname Na"
        },
        "explanation": {
          "breakdown": "HSK 1: surname Na",
          "examples": [
            {
              "hanzi": "那",
              "pinyin": "Nā",
              "vi": "[xem EN] Surname Na"
            }
          ]
        }
      },
      {
        "id": "hsk1-u15-numbers-n07",
        "chapterId": "hsk1-u15-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "那边",
          "pinyin": "nà bian",
          "rawPinyin": "na4bian5",
          "meaningVi": "[xem EN] Over there"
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
          "translationVi": "[xem EN] Over there"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: over there",
          "examples": []
        }
      },
      {
        "id": "hsk1-u15-numbers-n08",
        "chapterId": "hsk1-u15-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "那儿",
          "pinyin": "nà r",
          "rawPinyin": "na4r5",
          "meaningVi": "[xem EN] There"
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
          "translationVi": "[xem EN] There"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: there",
          "examples": []
        }
      },
      {
        "id": "hsk1-u15-numbers-n09",
        "chapterId": "hsk1-u15-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "那里",
          "pinyin": "nà li",
          "rawPinyin": "na4li5",
          "meaningVi": "[xem EN] There"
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
          "translationVi": "[xem EN] There"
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
          "meaningVi": "[xem EN] Old variant of 拿"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "拿",
              "pinyin": "ná",
              "vi": "[xem EN] Old variant of 拿"
            },
            {
              "hanzi": "哪",
              "pinyin": "nǎ",
              "vi": "[xem EN] How"
            },
            {
              "hanzi": "哪儿",
              "pinyin": "nǎ r",
              "vi": "[xem EN] Where?"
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
      "hsk1-u16-family-n01"
    ],
    "bossNodeIds": [
      "hsk1-u16-family-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u16-family-n01",
        "chapterId": "hsk1-u16-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "南边",
          "pinyin": "nán bian",
          "rawPinyin": "nan2bian5",
          "meaningVi": "[xem EN] South"
        },
        "explanation": {
          "breakdown": "HSK 1: south",
          "examples": [
            {
              "hanzi": "南边",
              "pinyin": "nán bian",
              "vi": "[xem EN] South"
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
          "hanzi": "难",
          "pinyin": "nán",
          "rawPinyin": "nan2",
          "meaningVi": "[xem EN] Difficult"
        },
        "explanation": {
          "breakdown": "HSK 1: difficult (to...)",
          "examples": [
            {
              "hanzi": "难",
              "pinyin": "nán",
              "vi": "[xem EN] Difficult"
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
          "hanzi": "呢",
          "pinyin": "ne",
          "rawPinyin": "ne5",
          "meaningVi": "[xem EN] Particle indicating that a previously asked question is to be applied to the preceding word"
        },
        "explanation": {
          "breakdown": "HSK 1: particle indicating that a previously asked question is to be applied to the preceding word (\"What about ...?\", \"And ...?\")",
          "examples": [
            {
              "hanzi": "呢",
              "pinyin": "ne",
              "vi": "[xem EN] Particle indicating that a previously asked question is to be applied to the preceding word"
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
          "hanzi": "能",
          "pinyin": "Néng",
          "rawPinyin": "Neng2",
          "meaningVi": "[xem EN] Surname Neng"
        },
        "explanation": {
          "breakdown": "HSK 1: surname Neng",
          "examples": [
            {
              "hanzi": "能",
              "pinyin": "Néng",
              "vi": "[xem EN] Surname Neng"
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
          "hanzi": "你",
          "pinyin": "nǐ",
          "rawPinyin": "ni3",
          "meaningVi": "[xem EN] You"
        },
        "explanation": {
          "breakdown": "HSK 1: you (informal, as opposed to courteous 您)",
          "examples": [
            {
              "hanzi": "你",
              "pinyin": "nǐ",
              "vi": "[xem EN] You"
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
          "hanzi": "你们",
          "pinyin": "nǐ men",
          "rawPinyin": "ni3men5",
          "meaningVi": "[xem EN] You"
        },
        "explanation": {
          "breakdown": "HSK 1: you (plural)",
          "examples": [
            {
              "hanzi": "你们",
              "pinyin": "nǐ men",
              "vi": "[xem EN] You"
            }
          ]
        }
      },
      {
        "id": "hsk1-u16-family-n07",
        "chapterId": "hsk1-u16-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "年",
          "pinyin": "Nián",
          "rawPinyin": "Nian2",
          "meaningVi": "[xem EN] Surname Nian"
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
          "translationVi": "[xem EN] Surname Nian"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Nian",
          "examples": []
        }
      },
      {
        "id": "hsk1-u16-family-n08",
        "chapterId": "hsk1-u16-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "您",
          "pinyin": "nín",
          "rawPinyin": "nin2",
          "meaningVi": "[xem EN] You"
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
          "translationVi": "[xem EN] You"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: you (courteous, as opposed to informal 你)",
          "examples": []
        }
      },
      {
        "id": "hsk1-u16-family-n09",
        "chapterId": "hsk1-u16-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "牛奶",
          "pinyin": "niú nǎi",
          "rawPinyin": "niu2nai3",
          "meaningVi": "[xem EN] Cow's milk"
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
          "translationVi": "[xem EN] Cow's milk"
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
          "meaningVi": "[xem EN] South"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "南边",
              "pinyin": "nán bian",
              "vi": "[xem EN] South"
            },
            {
              "hanzi": "难",
              "pinyin": "nán",
              "vi": "[xem EN] Difficult"
            },
            {
              "hanzi": "呢",
              "pinyin": "ne",
              "vi": "[xem EN] Particle indicating that a previously asked question is to be applied to the preceding word"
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
      "hsk1-u17-greetings-n01"
    ],
    "bossNodeIds": [
      "hsk1-u17-greetings-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u17-greetings-n01",
        "chapterId": "hsk1-u17-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "票",
          "pinyin": "piào",
          "rawPinyin": "piao4",
          "meaningVi": "[xem EN] Ticket"
        },
        "explanation": {
          "breakdown": "HSK 1: ticket",
          "examples": [
            {
              "hanzi": "票",
              "pinyin": "piào",
              "vi": "[xem EN] Ticket"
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
          "hanzi": "七",
          "pinyin": "qī",
          "rawPinyin": "qi1",
          "meaningVi": "[xem EN] Seven"
        },
        "explanation": {
          "breakdown": "HSK 1: seven",
          "examples": [
            {
              "hanzi": "七",
              "pinyin": "qī",
              "vi": "[xem EN] Seven"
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
          "hanzi": "起",
          "pinyin": "qǐ",
          "rawPinyin": "qi3",
          "meaningVi": "[xem EN] To rise"
        },
        "explanation": {
          "breakdown": "HSK 1: to rise",
          "examples": [
            {
              "hanzi": "起",
              "pinyin": "qǐ",
              "vi": "[xem EN] To rise"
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
          "hanzi": "起床",
          "pinyin": "qǐ chuáng",
          "rawPinyin": "qi3chuang2",
          "meaningVi": "[xem EN] To get out of bed"
        },
        "explanation": {
          "breakdown": "HSK 1: to get out of bed",
          "examples": [
            {
              "hanzi": "起床",
              "pinyin": "qǐ chuáng",
              "vi": "[xem EN] To get out of bed"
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
          "hanzi": "起来",
          "pinyin": "qǐ lai",
          "rawPinyin": "qi3lai5",
          "meaningVi": "[xem EN] To stand up"
        },
        "explanation": {
          "breakdown": "HSK 1: to stand up",
          "examples": [
            {
              "hanzi": "起来",
              "pinyin": "qǐ lai",
              "vi": "[xem EN] To stand up"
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
          "hanzi": "汽车",
          "pinyin": "qì chē",
          "rawPinyin": "qi4che1",
          "meaningVi": "[xem EN] Car"
        },
        "explanation": {
          "breakdown": "HSK 1: car",
          "examples": [
            {
              "hanzi": "汽车",
              "pinyin": "qì chē",
              "vi": "[xem EN] Car"
            }
          ]
        }
      },
      {
        "id": "hsk1-u17-greetings-n07",
        "chapterId": "hsk1-u17-greetings",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "前",
          "pinyin": "qián",
          "rawPinyin": "qian2",
          "meaningVi": "[xem EN] Front"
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
          "translationVi": "[xem EN] Front"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: front",
          "examples": []
        }
      },
      {
        "id": "hsk1-u17-greetings-n08",
        "chapterId": "hsk1-u17-greetings",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "前边",
          "pinyin": "qián bian",
          "rawPinyin": "qian2bian5",
          "meaningVi": "[xem EN] Front"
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
          "translationVi": "[xem EN] Front"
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
          "hanzi": "前天",
          "pinyin": "qián tiān",
          "rawPinyin": "qian2tian1",
          "meaningVi": "[xem EN] The day before yesterday"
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
          "translationVi": "[xem EN] The day before yesterday"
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
          "meaningVi": "[xem EN] Ticket"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "票",
              "pinyin": "piào",
              "vi": "[xem EN] Ticket"
            },
            {
              "hanzi": "七",
              "pinyin": "qī",
              "vi": "[xem EN] Seven"
            },
            {
              "hanzi": "起",
              "pinyin": "qǐ",
              "vi": "[xem EN] To rise"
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
      "hsk1-u18-family-n01"
    ],
    "bossNodeIds": [
      "hsk1-u18-family-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u18-family-n01",
        "chapterId": "hsk1-u18-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "去年",
          "pinyin": "qù nián",
          "rawPinyin": "qu4nian2",
          "meaningVi": "[xem EN] Last year"
        },
        "explanation": {
          "breakdown": "HSK 1: last year",
          "examples": [
            {
              "hanzi": "去年",
              "pinyin": "qù nián",
              "vi": "[xem EN] Last year"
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
          "hanzi": "热",
          "pinyin": "rè",
          "rawPinyin": "re4",
          "meaningVi": "[xem EN] To warm up"
        },
        "explanation": {
          "breakdown": "HSK 1: to warm up",
          "examples": [
            {
              "hanzi": "热",
              "pinyin": "rè",
              "vi": "[xem EN] To warm up"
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
          "hanzi": "人",
          "pinyin": "rén",
          "rawPinyin": "ren2",
          "meaningVi": "[xem EN] Person"
        },
        "explanation": {
          "breakdown": "HSK 1: person; people",
          "examples": [
            {
              "hanzi": "人",
              "pinyin": "rén",
              "vi": "[xem EN] Person"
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
          "hanzi": "认识",
          "pinyin": "rèn shi",
          "rawPinyin": "ren4shi5",
          "meaningVi": "[xem EN] To know"
        },
        "explanation": {
          "breakdown": "HSK 1: to know",
          "examples": [
            {
              "hanzi": "认识",
              "pinyin": "rèn shi",
              "vi": "[xem EN] To know"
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
          "hanzi": "认真",
          "pinyin": "rèn zhēn",
          "rawPinyin": "ren4zhen1",
          "meaningVi": "[xem EN] Conscientious"
        },
        "explanation": {
          "breakdown": "HSK 1: conscientious",
          "examples": [
            {
              "hanzi": "认真",
              "pinyin": "rèn zhēn",
              "vi": "[xem EN] Conscientious"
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
          "hanzi": "日",
          "pinyin": "Rì",
          "rawPinyin": "Ri4",
          "meaningVi": "[xem EN] Abbr. for 本"
        },
        "explanation": {
          "breakdown": "HSK 1: abbr. for 本, Japan",
          "examples": [
            {
              "hanzi": "日",
              "pinyin": "Rì",
              "vi": "[xem EN] Abbr. for 本"
            }
          ]
        }
      },
      {
        "id": "hsk1-u18-family-n07",
        "chapterId": "hsk1-u18-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "日期",
          "pinyin": "rì qī",
          "rawPinyin": "ri4qi1",
          "meaningVi": "[xem EN] Date"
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
          "translationVi": "[xem EN] Date"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: date",
          "examples": []
        }
      },
      {
        "id": "hsk1-u18-family-n08",
        "chapterId": "hsk1-u18-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "肉",
          "pinyin": "ròu",
          "rawPinyin": "rou4",
          "meaningVi": "[xem EN] Meat"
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
          "translationVi": "[xem EN] Meat"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: meat",
          "examples": []
        }
      },
      {
        "id": "hsk1-u18-family-n09",
        "chapterId": "hsk1-u18-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "三",
          "pinyin": "Sān",
          "rawPinyin": "San1",
          "meaningVi": "[xem EN] Surname San"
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
          "translationVi": "[xem EN] Surname San"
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
          "meaningVi": "[xem EN] Last year"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "去年",
              "pinyin": "qù nián",
              "vi": "[xem EN] Last year"
            },
            {
              "hanzi": "热",
              "pinyin": "rè",
              "vi": "[xem EN] To warm up"
            },
            {
              "hanzi": "人",
              "pinyin": "rén",
              "vi": "[xem EN] Person"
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
      "hsk1-u19-numbers-n01"
    ],
    "bossNodeIds": [
      "hsk1-u19-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u19-numbers-n01",
        "chapterId": "hsk1-u19-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "上网",
          "pinyin": "shàng wǎng",
          "rawPinyin": "shang4wang3",
          "meaningVi": "[xem EN] To go online"
        },
        "explanation": {
          "breakdown": "HSK 1: to go online",
          "examples": [
            {
              "hanzi": "上网",
              "pinyin": "shàng wǎng",
              "vi": "[xem EN] To go online"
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
          "hanzi": "上午",
          "pinyin": "shàng wǔ",
          "rawPinyin": "shang4wu3",
          "meaningVi": "[xem EN] Morning"
        },
        "explanation": {
          "breakdown": "HSK 1: morning",
          "examples": [
            {
              "hanzi": "上午",
              "pinyin": "shàng wǔ",
              "vi": "[xem EN] Morning"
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
          "hanzi": "上学",
          "pinyin": "shàng xué",
          "rawPinyin": "shang4xue2",
          "meaningVi": "[xem EN] To go to school"
        },
        "explanation": {
          "breakdown": "HSK 1: to go to school",
          "examples": [
            {
              "hanzi": "上学",
              "pinyin": "shàng xué",
              "vi": "[xem EN] To go to school"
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
          "hanzi": "少",
          "pinyin": "shǎo",
          "rawPinyin": "shao3",
          "meaningVi": "[xem EN] Few"
        },
        "explanation": {
          "breakdown": "HSK 1: few",
          "examples": [
            {
              "hanzi": "少",
              "pinyin": "shǎo",
              "vi": "[xem EN] Few"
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
          "hanzi": "身上",
          "pinyin": "shēn shang",
          "rawPinyin": "shen1shang5",
          "meaningVi": "[xem EN] On the body"
        },
        "explanation": {
          "breakdown": "HSK 1: on the body",
          "examples": [
            {
              "hanzi": "身上",
              "pinyin": "shēn shang",
              "vi": "[xem EN] On the body"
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
          "hanzi": "身体",
          "pinyin": "shēn tǐ",
          "rawPinyin": "shen1ti3",
          "meaningVi": "[xem EN] The body"
        },
        "explanation": {
          "breakdown": "HSK 1: the body",
          "examples": [
            {
              "hanzi": "身体",
              "pinyin": "shēn tǐ",
              "vi": "[xem EN] The body"
            }
          ]
        }
      },
      {
        "id": "hsk1-u19-numbers-n07",
        "chapterId": "hsk1-u19-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "什么",
          "pinyin": "shén me",
          "rawPinyin": "shen2me5",
          "meaningVi": "[xem EN] What?"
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
          "translationVi": "[xem EN] What?"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: what?",
          "examples": []
        }
      },
      {
        "id": "hsk1-u19-numbers-n08",
        "chapterId": "hsk1-u19-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "生病",
          "pinyin": "shēng bìng",
          "rawPinyin": "sheng1bing4",
          "meaningVi": "[xem EN] To fall ill"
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
          "translationVi": "[xem EN] To fall ill"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: to fall ill",
          "examples": []
        }
      },
      {
        "id": "hsk1-u19-numbers-n09",
        "chapterId": "hsk1-u19-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "生气",
          "pinyin": "shēng qì",
          "rawPinyin": "sheng1qi4",
          "meaningVi": "[xem EN] To get angry"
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
          "translationVi": "[xem EN] To get angry"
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
          "meaningVi": "[xem EN] To go online"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "上网",
              "pinyin": "shàng wǎng",
              "vi": "[xem EN] To go online"
            },
            {
              "hanzi": "上午",
              "pinyin": "shàng wǔ",
              "vi": "[xem EN] Morning"
            },
            {
              "hanzi": "上学",
              "pinyin": "shàng xué",
              "vi": "[xem EN] To go to school"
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
      "hsk1-u20-numbers-n01"
    ],
    "bossNodeIds": [
      "hsk1-u20-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u20-numbers-n01",
        "chapterId": "hsk1-u20-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "手机",
          "pinyin": "shǒu jī",
          "rawPinyin": "shou3ji1",
          "meaningVi": "[xem EN] Cell phone"
        },
        "explanation": {
          "breakdown": "HSK 1: cell phone",
          "examples": [
            {
              "hanzi": "手机",
              "pinyin": "shǒu jī",
              "vi": "[xem EN] Cell phone"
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
          "hanzi": "书",
          "pinyin": "Shū",
          "rawPinyin": "Shu1",
          "meaningVi": "[xem EN] Abbr. for 书经"
        },
        "explanation": {
          "breakdown": "HSK 1: abbr. for 书经",
          "examples": [
            {
              "hanzi": "书",
              "pinyin": "Shū",
              "vi": "[xem EN] Abbr. for 书经"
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
          "hanzi": "书包",
          "pinyin": "shū bāo",
          "rawPinyin": "shu1bao1",
          "meaningVi": "[xem EN] Schoolbag"
        },
        "explanation": {
          "breakdown": "HSK 1: schoolbag",
          "examples": [
            {
              "hanzi": "书包",
              "pinyin": "shū bāo",
              "vi": "[xem EN] Schoolbag"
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
          "hanzi": "书店",
          "pinyin": "shū diàn",
          "rawPinyin": "shu1dian4",
          "meaningVi": "[xem EN] Bookstore"
        },
        "explanation": {
          "breakdown": "HSK 1: bookstore",
          "examples": [
            {
              "hanzi": "书店",
              "pinyin": "shū diàn",
              "vi": "[xem EN] Bookstore"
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
          "hanzi": "树",
          "pinyin": "shù",
          "rawPinyin": "shu4",
          "meaningVi": "[xem EN] Tree"
        },
        "explanation": {
          "breakdown": "HSK 1: tree",
          "examples": [
            {
              "hanzi": "树",
              "pinyin": "shù",
              "vi": "[xem EN] Tree"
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
          "hanzi": "谁",
          "pinyin": "shéi",
          "rawPinyin": "shei2",
          "meaningVi": "[xem EN] Who"
        },
        "explanation": {
          "breakdown": "HSK 1: who",
          "examples": [
            {
              "hanzi": "谁",
              "pinyin": "shéi",
              "vi": "[xem EN] Who"
            }
          ]
        }
      },
      {
        "id": "hsk1-u20-numbers-n07",
        "chapterId": "hsk1-u20-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "水",
          "pinyin": "Shuǐ",
          "rawPinyin": "Shui3",
          "meaningVi": "[xem EN] Surname Shui"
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
          "translationVi": "[xem EN] Surname Shui"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: surname Shui",
          "examples": []
        }
      },
      {
        "id": "hsk1-u20-numbers-n08",
        "chapterId": "hsk1-u20-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "水果",
          "pinyin": "shuǐ guǒ",
          "rawPinyin": "shui3guo3",
          "meaningVi": "[xem EN] Fruit"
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
          "translationVi": "[xem EN] Fruit"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: fruit",
          "examples": []
        }
      },
      {
        "id": "hsk1-u20-numbers-n09",
        "chapterId": "hsk1-u20-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "睡",
          "pinyin": "shuì",
          "rawPinyin": "shui4",
          "meaningVi": "[xem EN] To sleep"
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
          "translationVi": "[xem EN] To sleep"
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
          "meaningVi": "[xem EN] Cell phone"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "手机",
              "pinyin": "shǒu jī",
              "vi": "[xem EN] Cell phone"
            },
            {
              "hanzi": "书",
              "pinyin": "Shū",
              "vi": "[xem EN] Abbr. for 书经"
            },
            {
              "hanzi": "书包",
              "pinyin": "shū bāo",
              "vi": "[xem EN] Schoolbag"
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
      "hsk1-u21-food-n01"
    ],
    "bossNodeIds": [
      "hsk1-u21-food-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u21-food-n01",
        "chapterId": "hsk1-u21-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "她们",
          "pinyin": "tā men",
          "rawPinyin": "ta1men5",
          "meaningVi": "[xem EN] They"
        },
        "explanation": {
          "breakdown": "HSK 1: they",
          "examples": [
            {
              "hanzi": "她们",
              "pinyin": "tā men",
              "vi": "[xem EN] They"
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
          "hanzi": "太",
          "pinyin": "tài",
          "rawPinyin": "tai4",
          "meaningVi": "[xem EN] Highest"
        },
        "explanation": {
          "breakdown": "HSK 1: highest",
          "examples": [
            {
              "hanzi": "太",
              "pinyin": "tài",
              "vi": "[xem EN] Highest"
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
          "hanzi": "天",
          "pinyin": "tiān",
          "rawPinyin": "tian1",
          "meaningVi": "[xem EN] Day"
        },
        "explanation": {
          "breakdown": "HSK 1: day",
          "examples": [
            {
              "hanzi": "天",
              "pinyin": "tiān",
              "vi": "[xem EN] Day"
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
          "hanzi": "天气",
          "pinyin": "tiān qì",
          "rawPinyin": "tian1qi4",
          "meaningVi": "[xem EN] Weather"
        },
        "explanation": {
          "breakdown": "HSK 1: weather",
          "examples": [
            {
              "hanzi": "天气",
              "pinyin": "tiān qì",
              "vi": "[xem EN] Weather"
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
          "hanzi": "听",
          "pinyin": "yǐn",
          "rawPinyin": "yin3",
          "meaningVi": "[xem EN] Smile"
        },
        "explanation": {
          "breakdown": "HSK 1: smile (archaic)",
          "examples": [
            {
              "hanzi": "听",
              "pinyin": "yǐn",
              "vi": "[xem EN] Smile"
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
          "hanzi": "听到",
          "pinyin": "tīng dào",
          "rawPinyin": "ting1dao4",
          "meaningVi": "[xem EN] To hear"
        },
        "explanation": {
          "breakdown": "HSK 1: to hear",
          "examples": [
            {
              "hanzi": "听到",
              "pinyin": "tīng dào",
              "vi": "[xem EN] To hear"
            }
          ]
        }
      },
      {
        "id": "hsk1-u21-food-n07",
        "chapterId": "hsk1-u21-food",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "听见",
          "pinyin": "tīng jiàn",
          "rawPinyin": "ting1jian4",
          "meaningVi": "[xem EN] To hear"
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
          "translationVi": "[xem EN] To hear"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: to hear",
          "examples": []
        }
      },
      {
        "id": "hsk1-u21-food-n08",
        "chapterId": "hsk1-u21-food",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "听写",
          "pinyin": "tīng xiě",
          "rawPinyin": "ting1xie3",
          "meaningVi": "[xem EN] "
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
          "translationVi": "[xem EN] "
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: (of a pupil) to write down (in a dictation exercise)",
          "examples": []
        }
      },
      {
        "id": "hsk1-u21-food-n09",
        "chapterId": "hsk1-u21-food",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "同学",
          "pinyin": "tóng xué",
          "rawPinyin": "tong2xue2",
          "meaningVi": "[xem EN] To study at the same school"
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
          "translationVi": "[xem EN] To study at the same school"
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
          "meaningVi": "[xem EN] They"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "她们",
              "pinyin": "tā men",
              "vi": "[xem EN] They"
            },
            {
              "hanzi": "太",
              "pinyin": "tài",
              "vi": "[xem EN] Highest"
            },
            {
              "hanzi": "天",
              "pinyin": "tiān",
              "vi": "[xem EN] Day"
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
      "hsk1-u22-numbers-n01"
    ],
    "bossNodeIds": [
      "hsk1-u22-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u22-numbers-n01",
        "chapterId": "hsk1-u22-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "网上",
          "pinyin": "wǎng shàng",
          "rawPinyin": "wang3shang4",
          "meaningVi": "[xem EN] Online"
        },
        "explanation": {
          "breakdown": "HSK 1: online",
          "examples": [
            {
              "hanzi": "网上",
              "pinyin": "wǎng shàng",
              "vi": "[xem EN] Online"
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
          "hanzi": "网友",
          "pinyin": "wǎng yǒu",
          "rawPinyin": "wang3you3",
          "meaningVi": "[xem EN] Online friend"
        },
        "explanation": {
          "breakdown": "HSK 1: online friend",
          "examples": [
            {
              "hanzi": "网友",
              "pinyin": "wǎng yǒu",
              "vi": "[xem EN] Online friend"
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
          "hanzi": "忘",
          "pinyin": "wàng",
          "rawPinyin": "wang4",
          "meaningVi": "[xem EN] To forget"
        },
        "explanation": {
          "breakdown": "HSK 1: to forget",
          "examples": [
            {
              "hanzi": "忘",
              "pinyin": "wàng",
              "vi": "[xem EN] To forget"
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
          "hanzi": "忘记",
          "pinyin": "wàng jì",
          "rawPinyin": "wang4ji4",
          "meaningVi": "[xem EN] To forget"
        },
        "explanation": {
          "breakdown": "HSK 1: to forget",
          "examples": [
            {
              "hanzi": "忘记",
              "pinyin": "wàng jì",
              "vi": "[xem EN] To forget"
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
          "hanzi": "问",
          "pinyin": "wèn",
          "rawPinyin": "wen4",
          "meaningVi": "[xem EN] To ask"
        },
        "explanation": {
          "breakdown": "HSK 1: to ask; to inquire",
          "examples": [
            {
              "hanzi": "问",
              "pinyin": "wèn",
              "vi": "[xem EN] To ask"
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
          "hanzi": "我",
          "pinyin": "wǒ",
          "rawPinyin": "wo3",
          "meaningVi": "[xem EN] I"
        },
        "explanation": {
          "breakdown": "HSK 1: I; me; my",
          "examples": [
            {
              "hanzi": "我",
              "pinyin": "wǒ",
              "vi": "[xem EN] I"
            }
          ]
        }
      },
      {
        "id": "hsk1-u22-numbers-n07",
        "chapterId": "hsk1-u22-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "我们",
          "pinyin": "wǒ men",
          "rawPinyin": "wo3men5",
          "meaningVi": "[xem EN] We"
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
          "translationVi": "[xem EN] We"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: we",
          "examples": []
        }
      },
      {
        "id": "hsk1-u22-numbers-n08",
        "chapterId": "hsk1-u22-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "五",
          "pinyin": "wǔ",
          "rawPinyin": "wu3",
          "meaningVi": "[xem EN] Five"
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
          "translationVi": "[xem EN] Five"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: five",
          "examples": []
        }
      },
      {
        "id": "hsk1-u22-numbers-n09",
        "chapterId": "hsk1-u22-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "午饭",
          "pinyin": "wǔ fàn",
          "rawPinyin": "wu3fan4",
          "meaningVi": "[xem EN] Lunch"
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
          "translationVi": "[xem EN] Lunch"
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
          "meaningVi": "[xem EN] Online"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "网上",
              "pinyin": "wǎng shàng",
              "vi": "[xem EN] Online"
            },
            {
              "hanzi": "网友",
              "pinyin": "wǎng yǒu",
              "vi": "[xem EN] Online friend"
            },
            {
              "hanzi": "忘",
              "pinyin": "wàng",
              "vi": "[xem EN] To forget"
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
      "hsk1-u23-food-n01"
    ],
    "bossNodeIds": [
      "hsk1-u23-food-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u23-food-n01",
        "chapterId": "hsk1-u23-food",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "下次",
          "pinyin": "xià cì",
          "rawPinyin": "xia4ci4",
          "meaningVi": "[xem EN] Next time"
        },
        "explanation": {
          "breakdown": "HSK 1: next time",
          "examples": [
            {
              "hanzi": "下次",
              "pinyin": "xià cì",
              "vi": "[xem EN] Next time"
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
          "hanzi": "下课",
          "pinyin": "xià kè",
          "rawPinyin": "xia4ke4",
          "meaningVi": "[xem EN] To finish class"
        },
        "explanation": {
          "breakdown": "HSK 1: to finish class",
          "examples": [
            {
              "hanzi": "下课",
              "pinyin": "xià kè",
              "vi": "[xem EN] To finish class"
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
          "hanzi": "下午",
          "pinyin": "xià wǔ",
          "rawPinyin": "xia4wu3",
          "meaningVi": "[xem EN] Afternoon"
        },
        "explanation": {
          "breakdown": "HSK 1: afternoon",
          "examples": [
            {
              "hanzi": "下午",
              "pinyin": "xià wǔ",
              "vi": "[xem EN] Afternoon"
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
          "hanzi": "下雨",
          "pinyin": "xià yǔ",
          "rawPinyin": "xia4yu3",
          "meaningVi": "[xem EN] To rain"
        },
        "explanation": {
          "breakdown": "HSK 1: to rain",
          "examples": [
            {
              "hanzi": "下雨",
              "pinyin": "xià yǔ",
              "vi": "[xem EN] To rain"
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
          "hanzi": "先",
          "pinyin": "xiān",
          "rawPinyin": "xian1",
          "meaningVi": "[xem EN] Early"
        },
        "explanation": {
          "breakdown": "HSK 1: early",
          "examples": [
            {
              "hanzi": "先",
              "pinyin": "xiān",
              "vi": "[xem EN] Early"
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
          "hanzi": "先生",
          "pinyin": "xiān sheng",
          "rawPinyin": "xian1sheng5",
          "meaningVi": "[xem EN] Teacher"
        },
        "explanation": {
          "breakdown": "HSK 1: teacher",
          "examples": [
            {
              "hanzi": "先生",
              "pinyin": "xiān sheng",
              "vi": "[xem EN] Teacher"
            }
          ]
        }
      },
      {
        "id": "hsk1-u23-food-n07",
        "chapterId": "hsk1-u23-food",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "现在",
          "pinyin": "xiàn zài",
          "rawPinyin": "xian4zai4",
          "meaningVi": "[xem EN] Now"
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
          "translationVi": "[xem EN] Now"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: now",
          "examples": []
        }
      },
      {
        "id": "hsk1-u23-food-n08",
        "chapterId": "hsk1-u23-food",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "想",
          "pinyin": "xiǎng",
          "rawPinyin": "xiang3",
          "meaningVi": "[xem EN] To think"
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
          "translationVi": "[xem EN] To think"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: to think (about)",
          "examples": []
        }
      },
      {
        "id": "hsk1-u23-food-n09",
        "chapterId": "hsk1-u23-food",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "小",
          "pinyin": "xiǎo",
          "rawPinyin": "xiao3",
          "meaningVi": "[xem EN] Small"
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
          "translationVi": "[xem EN] Small"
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
          "meaningVi": "[xem EN] Next time"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "下次",
              "pinyin": "xià cì",
              "vi": "[xem EN] Next time"
            },
            {
              "hanzi": "下课",
              "pinyin": "xià kè",
              "vi": "[xem EN] To finish class"
            },
            {
              "hanzi": "下午",
              "pinyin": "xià wǔ",
              "vi": "[xem EN] Afternoon"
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
      "hsk1-u24-numbers-n01"
    ],
    "bossNodeIds": [
      "hsk1-u24-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u24-numbers-n01",
        "chapterId": "hsk1-u24-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "新",
          "pinyin": "Xīn",
          "rawPinyin": "Xin1",
          "meaningVi": "[xem EN] Abbr. for Xinjiang 疆 or Singapore 坡"
        },
        "explanation": {
          "breakdown": "HSK 1: abbr. for Xinjiang 疆 or Singapore 坡",
          "examples": [
            {
              "hanzi": "新",
              "pinyin": "Xīn",
              "vi": "[xem EN] Abbr. for Xinjiang 疆 or Singapore 坡"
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
          "hanzi": "新年",
          "pinyin": "xīn nián",
          "rawPinyin": "xin1nian2",
          "meaningVi": "[xem EN] New Year"
        },
        "explanation": {
          "breakdown": "HSK 1: New Year",
          "examples": [
            {
              "hanzi": "新年",
              "pinyin": "xīn nián",
              "vi": "[xem EN] New Year"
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
          "hanzi": "星期",
          "pinyin": "xīng qī",
          "rawPinyin": "xing1qi1",
          "meaningVi": "[xem EN] Week"
        },
        "explanation": {
          "breakdown": "HSK 1: week",
          "examples": [
            {
              "hanzi": "星期",
              "pinyin": "xīng qī",
              "vi": "[xem EN] Week"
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
          "hanzi": "星期日",
          "pinyin": "Xīng qī rì",
          "rawPinyin": "Xing1qi1ri4",
          "meaningVi": "[xem EN] Sunday"
        },
        "explanation": {
          "breakdown": "HSK 1: Sunday",
          "examples": [
            {
              "hanzi": "星期日",
              "pinyin": "Xīng qī rì",
              "vi": "[xem EN] Sunday"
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
          "hanzi": "星期天",
          "pinyin": "Xīng qī tiān",
          "rawPinyin": "Xing1qi1tian1",
          "meaningVi": "[xem EN] Sunday"
        },
        "explanation": {
          "breakdown": "HSK 1: Sunday",
          "examples": [
            {
              "hanzi": "星期天",
              "pinyin": "Xīng qī tiān",
              "vi": "[xem EN] Sunday"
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
          "hanzi": "行",
          "pinyin": "háng",
          "rawPinyin": "hang2",
          "meaningVi": "[xem EN] Row"
        },
        "explanation": {
          "breakdown": "HSK 1: row",
          "examples": [
            {
              "hanzi": "行",
              "pinyin": "háng",
              "vi": "[xem EN] Row"
            }
          ]
        }
      },
      {
        "id": "hsk1-u24-numbers-n07",
        "chapterId": "hsk1-u24-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "休息",
          "pinyin": "xiū xi",
          "rawPinyin": "xiu1xi5",
          "meaningVi": "[xem EN] Rest"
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
          "translationVi": "[xem EN] Rest"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: rest",
          "examples": []
        }
      },
      {
        "id": "hsk1-u24-numbers-n08",
        "chapterId": "hsk1-u24-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "学",
          "pinyin": "xué",
          "rawPinyin": "xue2",
          "meaningVi": "[xem EN] To learn"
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
          "translationVi": "[xem EN] To learn"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: to learn",
          "examples": []
        }
      },
      {
        "id": "hsk1-u24-numbers-n09",
        "chapterId": "hsk1-u24-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "学生",
          "pinyin": "xué sheng",
          "rawPinyin": "xue2sheng5",
          "meaningVi": "[xem EN] Student"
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
          "translationVi": "[xem EN] Student"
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
          "meaningVi": "[xem EN] Abbr. for Xinjiang 疆 or Singapore 坡"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "新",
              "pinyin": "Xīn",
              "vi": "[xem EN] Abbr. for Xinjiang 疆 or Singapore 坡"
            },
            {
              "hanzi": "新年",
              "pinyin": "xīn nián",
              "vi": "[xem EN] New Year"
            },
            {
              "hanzi": "星期",
              "pinyin": "xīng qī",
              "vi": "[xem EN] Week"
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
      "hsk1-u25-numbers-n01"
    ],
    "bossNodeIds": [
      "hsk1-u25-numbers-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u25-numbers-n01",
        "chapterId": "hsk1-u25-numbers",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "一边",
          "pinyin": "yī biān",
          "rawPinyin": "yi1bian1",
          "meaningVi": "[xem EN] One side"
        },
        "explanation": {
          "breakdown": "HSK 1: one side",
          "examples": [
            {
              "hanzi": "一边",
              "pinyin": "yī biān",
              "vi": "[xem EN] One side"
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
          "hanzi": "一点儿",
          "pinyin": "yī diǎn r",
          "rawPinyin": "yi1dian3r5",
          "meaningVi": "[xem EN] Erhua variant of 一点"
        },
        "explanation": {
          "breakdown": "HSK 1: erhua variant of 一点",
          "examples": [
            {
              "hanzi": "一点儿",
              "pinyin": "yī diǎn r",
              "vi": "[xem EN] Erhua variant of 一点"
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
          "hanzi": "一会儿",
          "pinyin": "yī huì r",
          "rawPinyin": "yi1hui4r5",
          "meaningVi": "[xem EN] A moment"
        },
        "explanation": {
          "breakdown": "HSK 1: a moment",
          "examples": [
            {
              "hanzi": "一会儿",
              "pinyin": "yī huì r",
              "vi": "[xem EN] A moment"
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
          "hanzi": "一块儿",
          "pinyin": "yī kuài r",
          "rawPinyin": "yi1kuai4r5",
          "meaningVi": "[xem EN] Erhua variant of 一块"
        },
        "explanation": {
          "breakdown": "HSK 1: erhua variant of 一块",
          "examples": [
            {
              "hanzi": "一块儿",
              "pinyin": "yī kuài r",
              "vi": "[xem EN] Erhua variant of 一块"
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
          "hanzi": "一起",
          "pinyin": "yī qǐ",
          "rawPinyin": "yi1qi3",
          "meaningVi": "[xem EN] In the same place"
        },
        "explanation": {
          "breakdown": "HSK 1: in the same place",
          "examples": [
            {
              "hanzi": "一起",
              "pinyin": "yī qǐ",
              "vi": "[xem EN] In the same place"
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
          "hanzi": "一下儿",
          "pinyin": "yī xià r",
          "rawPinyin": "yi1xia4r5",
          "meaningVi": "[xem EN] Erhua variant of 一下"
        },
        "explanation": {
          "breakdown": "HSK 1: erhua variant of 一下",
          "examples": [
            {
              "hanzi": "一下儿",
              "pinyin": "yī xià r",
              "vi": "[xem EN] Erhua variant of 一下"
            }
          ]
        }
      },
      {
        "id": "hsk1-u25-numbers-n07",
        "chapterId": "hsk1-u25-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "一些",
          "pinyin": "yī xiē",
          "rawPinyin": "yi1xie1",
          "meaningVi": "[xem EN] Some"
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
          "translationVi": "[xem EN] Some"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: some",
          "examples": []
        }
      },
      {
        "id": "hsk1-u25-numbers-n08",
        "chapterId": "hsk1-u25-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "一样",
          "pinyin": "yī yàng",
          "rawPinyin": "yi1yang4",
          "meaningVi": "[xem EN] Same"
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
          "translationVi": "[xem EN] Same"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: same",
          "examples": []
        }
      },
      {
        "id": "hsk1-u25-numbers-n09",
        "chapterId": "hsk1-u25-numbers",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "衣服",
          "pinyin": "yī fu",
          "rawPinyin": "yi1fu5",
          "meaningVi": "[xem EN] Clothes"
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
          "translationVi": "[xem EN] Clothes"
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
          "meaningVi": "[xem EN] One side"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "一边",
              "pinyin": "yī biān",
              "vi": "[xem EN] One side"
            },
            {
              "hanzi": "一点儿",
              "pinyin": "yī diǎn r",
              "vi": "[xem EN] Erhua variant of 一点"
            },
            {
              "hanzi": "一会儿",
              "pinyin": "yī huì r",
              "vi": "[xem EN] A moment"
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
      "hsk1-u26-greetings-n01"
    ],
    "bossNodeIds": [
      "hsk1-u26-greetings-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u26-greetings-n01",
        "chapterId": "hsk1-u26-greetings",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "有一些",
          "pinyin": "yǒu yī xiē",
          "rawPinyin": "you3yi1xie1",
          "meaningVi": "[xem EN] Somewhat"
        },
        "explanation": {
          "breakdown": "HSK 1: somewhat",
          "examples": [
            {
              "hanzi": "有一些",
              "pinyin": "yǒu yī xiē",
              "vi": "[xem EN] Somewhat"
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
          "hanzi": "有用",
          "pinyin": "yǒu yòng",
          "rawPinyin": "you3yong4",
          "meaningVi": "[xem EN] Useful"
        },
        "explanation": {
          "breakdown": "HSK 1: useful",
          "examples": [
            {
              "hanzi": "有用",
              "pinyin": "yǒu yòng",
              "vi": "[xem EN] Useful"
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
          "hanzi": "右",
          "pinyin": "yòu",
          "rawPinyin": "you4",
          "meaningVi": "[xem EN] "
        },
        "explanation": {
          "breakdown": "HSK 1: (bound form) right; right-hand side",
          "examples": [
            {
              "hanzi": "右",
              "pinyin": "yòu",
              "vi": "[xem EN] "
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
          "hanzi": "右边",
          "pinyin": "yòu bian",
          "rawPinyin": "you4bian5",
          "meaningVi": "[xem EN] Right side"
        },
        "explanation": {
          "breakdown": "HSK 1: right side",
          "examples": [
            {
              "hanzi": "右边",
              "pinyin": "yòu bian",
              "vi": "[xem EN] Right side"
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
          "hanzi": "雨",
          "pinyin": "yǔ",
          "rawPinyin": "yu3",
          "meaningVi": "[xem EN] Rain"
        },
        "explanation": {
          "breakdown": "HSK 1: rain",
          "examples": [
            {
              "hanzi": "雨",
              "pinyin": "yǔ",
              "vi": "[xem EN] Rain"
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
          "hanzi": "元",
          "pinyin": "Yuán",
          "rawPinyin": "Yuan2",
          "meaningVi": "[xem EN] Surname Yuan"
        },
        "explanation": {
          "breakdown": "HSK 1: surname Yuan",
          "examples": [
            {
              "hanzi": "元",
              "pinyin": "Yuán",
              "vi": "[xem EN] Surname Yuan"
            }
          ]
        }
      },
      {
        "id": "hsk1-u26-greetings-n07",
        "chapterId": "hsk1-u26-greetings",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "远",
          "pinyin": "yuǎn",
          "rawPinyin": "yuan3",
          "meaningVi": "[xem EN] Far"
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
          "translationVi": "[xem EN] Far"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: far",
          "examples": []
        }
      },
      {
        "id": "hsk1-u26-greetings-n08",
        "chapterId": "hsk1-u26-greetings",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "月",
          "pinyin": "yuè",
          "rawPinyin": "yue4",
          "meaningVi": "[xem EN] Moon"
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
          "translationVi": "[xem EN] Moon"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: moon",
          "examples": []
        }
      },
      {
        "id": "hsk1-u26-greetings-n09",
        "chapterId": "hsk1-u26-greetings",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "再",
          "pinyin": "zài",
          "rawPinyin": "zai4",
          "meaningVi": "[xem EN] Again"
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
          "translationVi": "[xem EN] Again"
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
          "meaningVi": "[xem EN] Somewhat"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "有一些",
              "pinyin": "yǒu yī xiē",
              "vi": "[xem EN] Somewhat"
            },
            {
              "hanzi": "有用",
              "pinyin": "yǒu yòng",
              "vi": "[xem EN] Useful"
            },
            {
              "hanzi": "右",
              "pinyin": "yòu",
              "vi": "[xem EN] "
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
      "hsk1-u27-time-n01"
    ],
    "bossNodeIds": [
      "hsk1-u27-time-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u27-time-n01",
        "chapterId": "hsk1-u27-time",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "找到",
          "pinyin": "zhǎo dào",
          "rawPinyin": "zhao3dao4",
          "meaningVi": "[xem EN] To find"
        },
        "explanation": {
          "breakdown": "HSK 1: to find",
          "examples": [
            {
              "hanzi": "找到",
              "pinyin": "zhǎo dào",
              "vi": "[xem EN] To find"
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
          "hanzi": "这",
          "pinyin": "zhè",
          "rawPinyin": "zhe4",
          "meaningVi": "[xem EN] "
        },
        "explanation": {
          "breakdown": "HSK 1: (pronoun) this; these",
          "examples": [
            {
              "hanzi": "这",
              "pinyin": "zhè",
              "vi": "[xem EN] "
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
          "hanzi": "这边",
          "pinyin": "zhè biān",
          "rawPinyin": "zhe4bian1",
          "meaningVi": "[xem EN] This side"
        },
        "explanation": {
          "breakdown": "HSK 1: this side",
          "examples": [
            {
              "hanzi": "这边",
              "pinyin": "zhè biān",
              "vi": "[xem EN] This side"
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
          "hanzi": "这儿",
          "pinyin": "zhè r",
          "rawPinyin": "zhe4r5",
          "meaningVi": "[xem EN] Here"
        },
        "explanation": {
          "breakdown": "HSK 1: here",
          "examples": [
            {
              "hanzi": "这儿",
              "pinyin": "zhè r",
              "vi": "[xem EN] Here"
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
          "hanzi": "这里",
          "pinyin": "zhè lǐ",
          "rawPinyin": "zhe4li3",
          "meaningVi": "[xem EN] Variant of 这里"
        },
        "explanation": {
          "breakdown": "HSK 1: variant of 这里",
          "examples": [
            {
              "hanzi": "这里",
              "pinyin": "zhè lǐ",
              "vi": "[xem EN] Variant of 这里"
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
          "hanzi": "这些",
          "pinyin": "zhè xiē",
          "rawPinyin": "zhe4xie1",
          "meaningVi": "[xem EN] These"
        },
        "explanation": {
          "breakdown": "HSK 1: these",
          "examples": [
            {
              "hanzi": "这些",
              "pinyin": "zhè xiē",
              "vi": "[xem EN] These"
            }
          ]
        }
      },
      {
        "id": "hsk1-u27-time-n07",
        "chapterId": "hsk1-u27-time",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "着",
          "pinyin": "zhāo",
          "rawPinyin": "zhao1",
          "meaningVi": "[xem EN] "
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
          "translationVi": "[xem EN] "
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: (chess) move",
          "examples": []
        }
      },
      {
        "id": "hsk1-u27-time-n08",
        "chapterId": "hsk1-u27-time",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "真",
          "pinyin": "zhēn",
          "rawPinyin": "zhen1",
          "meaningVi": "[xem EN] Really"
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
          "translationVi": "[xem EN] Really"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: really",
          "examples": []
        }
      },
      {
        "id": "hsk1-u27-time-n09",
        "chapterId": "hsk1-u27-time",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "真的",
          "pinyin": "zhēn de",
          "rawPinyin": "zhen1de",
          "meaningVi": "[xem EN] Really"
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
          "translationVi": "[xem EN] Really"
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
          "meaningVi": "[xem EN] To find"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "找到",
              "pinyin": "zhǎo dào",
              "vi": "[xem EN] To find"
            },
            {
              "hanzi": "这",
              "pinyin": "zhè",
              "vi": "[xem EN] "
            },
            {
              "hanzi": "这边",
              "pinyin": "zhè biān",
              "vi": "[xem EN] This side"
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
      "hsk1-u28-family-n01"
    ],
    "bossNodeIds": [
      "hsk1-u28-family-boss"
    ],
    "nodes": [
      {
        "id": "hsk1-u28-family-n01",
        "chapterId": "hsk1-u28-family",
        "type": "STRICT_PINYIN_TYPING",
        "timeLimitMs": 12000,
        "prompt": {
          "hanzi": "中学",
          "pinyin": "zhōng xué",
          "rawPinyin": "zhong1xue2",
          "meaningVi": "[xem EN] Middle school"
        },
        "explanation": {
          "breakdown": "HSK 1: middle school",
          "examples": [
            {
              "hanzi": "中学",
              "pinyin": "zhōng xué",
              "vi": "[xem EN] Middle school"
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
          "hanzi": "中学生",
          "pinyin": "zhōng xué shēng",
          "rawPinyin": "zhong1xue2sheng1",
          "meaningVi": "[xem EN] Middle-school student"
        },
        "explanation": {
          "breakdown": "HSK 1: middle-school student",
          "examples": [
            {
              "hanzi": "中学生",
              "pinyin": "zhōng xué shēng",
              "vi": "[xem EN] Middle-school student"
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
          "hanzi": "重",
          "pinyin": "chóng",
          "rawPinyin": "chong2",
          "meaningVi": "[xem EN] To repeat"
        },
        "explanation": {
          "breakdown": "HSK 1: to repeat",
          "examples": [
            {
              "hanzi": "重",
              "pinyin": "chóng",
              "vi": "[xem EN] To repeat"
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
          "hanzi": "重要",
          "pinyin": "zhòng yào",
          "rawPinyin": "zhong4yao4",
          "meaningVi": "[xem EN] Important"
        },
        "explanation": {
          "breakdown": "HSK 1: important",
          "examples": [
            {
              "hanzi": "重要",
              "pinyin": "zhòng yào",
              "vi": "[xem EN] Important"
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
          "hanzi": "住",
          "pinyin": "zhù",
          "rawPinyin": "zhu4",
          "meaningVi": "[xem EN] To live"
        },
        "explanation": {
          "breakdown": "HSK 1: to live",
          "examples": [
            {
              "hanzi": "住",
              "pinyin": "zhù",
              "vi": "[xem EN] To live"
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
          "hanzi": "准备",
          "pinyin": "zhǔn bèi",
          "rawPinyin": "zhun3bei4",
          "meaningVi": "[xem EN] Preparation"
        },
        "explanation": {
          "breakdown": "HSK 1: preparation",
          "examples": [
            {
              "hanzi": "准备",
              "pinyin": "zhǔn bèi",
              "vi": "[xem EN] Preparation"
            }
          ]
        }
      },
      {
        "id": "hsk1-u28-family-n07",
        "chapterId": "hsk1-u28-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "桌子",
          "pinyin": "zhuō zi",
          "rawPinyin": "zhuo1zi5",
          "meaningVi": "[xem EN] Table"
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
          "translationVi": "[xem EN] Table"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: table",
          "examples": []
        }
      },
      {
        "id": "hsk1-u28-family-n08",
        "chapterId": "hsk1-u28-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "字",
          "pinyin": "zì",
          "rawPinyin": "zi4",
          "meaningVi": "[xem EN] Letter"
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
          "translationVi": "[xem EN] Letter"
        },
        "explanation": {
          "breakdown": "Điền âm tiết đầu: letter",
          "examples": []
        }
      },
      {
        "id": "hsk1-u28-family-n09",
        "chapterId": "hsk1-u28-family",
        "type": "CLOZE_CONTEXT_TYPING",
        "timeLimitMs": 14000,
        "prompt": {
          "hanzi": "子",
          "pinyin": "zǐ",
          "rawPinyin": "zi3",
          "meaningVi": "[xem EN] Son"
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
          "translationVi": "[xem EN] Son"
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
          "meaningVi": "[xem EN] Middle school"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 18 từ trong đơn.",
          "examples": [
            {
              "hanzi": "中学",
              "pinyin": "zhōng xué",
              "vi": "[xem EN] Middle school"
            },
            {
              "hanzi": "中学生",
              "pinyin": "zhōng xué shēng",
              "vi": "[xem EN] Middle-school student"
            },
            {
              "hanzi": "重",
              "pinyin": "chóng",
              "vi": "[xem EN] To repeat"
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
          "meaningVi": "[xem EN] To sit down"
        },
        "explanation": {
          "breakdown": "HSK 1: to sit down",
          "examples": [
            {
              "hanzi": "坐下",
              "pinyin": "zuò xia",
              "vi": "[xem EN] To sit down"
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
          "meaningVi": "[xem EN] To make"
        },
        "explanation": {
          "breakdown": "HSK 1: to make; to produce",
          "examples": [
            {
              "hanzi": "做",
              "pinyin": "zuò",
              "vi": "[xem EN] To make"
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
          "meaningVi": "[xem EN] To sit down"
        },
        "explanation": {
          "breakdown": "Mini-boss · ôn 2 từ trong đơn.",
          "examples": [
            {
              "hanzi": "坐下",
              "pinyin": "zuò xia",
              "vi": "[xem EN] To sit down"
            },
            {
              "hanzi": "做",
              "pinyin": "zuò",
              "vi": "[xem EN] To make"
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
        "body": "· 爱 ài — [xem EN] To love\n· 爱好 ài hào — [xem EN] To like\n· 八 bā — [xem EN] Eight\n· 爸 bà — [xem EN] Father\n· 爸爸 bà ba — [xem EN] \n· 吧 bā — [xem EN] Bar\n· 白 Bái — [xem EN] Surname Bai\n· 白天 bái tiān — [xem EN] Daytime\n· 百 Bǎi — [xem EN] Surname Bai\n· 班 Bān — [xem EN] Surname Ban\n· 半 bàn — [xem EN] Half\n· 半年 bàn nián — [xem EN] Half a year\n· 半天 bàn tiān — [xem EN] Half of the day\n· 帮 bāng — [xem EN] Old variant of 帮\n· 帮忙 bāng máng — [xem EN] To help\n· 包 Bāo — [xem EN] Surname Bao\n· 包子 bāo zi — [xem EN] Bao\n· 杯 bēi — [xem EN] Cup"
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
        "body": "ài · [xem EN] To love\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u01-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "爱",
        "pinyin": "ài"
      },
      {
        "id": "hsk1-u01-numbers-w-爱好",
        "title": "爱好",
        "body": "ài hào · [xem EN] To like\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "爱好",
        "pinyin": "ài hào"
      },
      {
        "id": "hsk1-u01-numbers-w-八",
        "title": "八",
        "body": "bā · [xem EN] Eight\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "八",
        "pinyin": "bā"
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
        "body": "· 杯子 bēi zi — [xem EN] Cup\n· 北 běi — [xem EN] North\n· 北边 běi biān — [xem EN] North\n· 北京 Běi jīng — [xem EN] Beijing\n· 本 běn — [xem EN] Root\n· 本子 běn zi — [xem EN] Book\n· 比 Bǐ — [xem EN] Belgium\n· 别 Bié — [xem EN] Surname Bie\n· 别的 bié de — [xem EN] Else\n· 别人 bié ren — [xem EN] Other people\n· 病 bìng — [xem EN] Illness\n· 病人 bìng rén — [xem EN] Sick person\n· 不 bù — [xem EN] No\n· 不大 bù dà — [xem EN] Not very\n· 不对 bù duì — [xem EN] Incorrect\n· 不客气 bù kè qi — [xem EN] You're welcome\n· 不用 bù yòng — [xem EN] Need not\n· 菜 cài — [xem EN] Dish"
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
        "body": "bēi zi · [xem EN] Cup\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u02-family-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "杯子",
        "pinyin": "bēi zi"
      },
      {
        "id": "hsk1-u02-family-w-北",
        "title": "北",
        "body": "běi · [xem EN] North\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "北",
        "pinyin": "běi"
      },
      {
        "id": "hsk1-u02-family-w-北边",
        "title": "北边",
        "body": "běi biān · [xem EN] North\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "北边",
        "pinyin": "běi biān"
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
        "body": "· 茶 chá — [xem EN] Tea\n· 差 chā — [xem EN] Difference\n· 常 Cháng — [xem EN] Surname Chang\n· 常常 cháng cháng — [xem EN] Frequently\n· 唱 chàng — [xem EN] To sing\n· 唱歌 chàng gē — [xem EN] To sing a song\n· 车 Chē — [xem EN] Surname Che\n· 车票 chē piào — [xem EN] Ticket\n· 车上 chē shàng — [xem EN] Car\n· 车站 chē zhàn — [xem EN] Rail station\n· 吃 chī — [xem EN] To eat\n· 吃饭 chī fàn — [xem EN] To have a meal\n· 出 chū — [xem EN] To go out\n· 出来 chū lái — [xem EN] To come out\n· 出去 chū qù — [xem EN] To go out\n· 穿 chuān — [xem EN] To wear\n· 床 chuáng — [xem EN] Bed\n· 次 cì — [xem EN] Next in sequence"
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
        "body": "chá · [xem EN] Tea\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u03-family-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "茶",
        "pinyin": "chá"
      },
      {
        "id": "hsk1-u03-family-w-差",
        "title": "差",
        "body": "chā · [xem EN] Difference\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "差",
        "pinyin": "chā"
      },
      {
        "id": "hsk1-u03-family-w-常",
        "title": "常",
        "body": "Cháng · [xem EN] Surname Chang\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "常",
        "pinyin": "Cháng"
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
        "body": "· 从 cóng — [xem EN] Variant of 从\n· 错 Cuò — [xem EN] Surname Cuo\n· 打 dá — [xem EN] Dozen\n· 打车 dǎ chē — [xem EN] To take a taxi\n· 打电话 dǎ diàn huà — [xem EN] To make a telephone call\n· 打开 dǎ kāi — [xem EN] To open\n· 打球 dǎ qiú — [xem EN] To play ball\n· 大 dà — [xem EN] Big\n· 大学 Dà xué — [xem EN] The Great Learning\n· 大学生 dà xué shēng — [xem EN] University student\n· 到 dào — [xem EN] To reach\n· 地 de — [xem EN] -ly\n· 地点 dì diǎn — [xem EN] Place\n· 地方 dì fāng — [xem EN] Region\n· 地上 dì shang — [xem EN] On the ground\n· 地图 dì tú — [xem EN] Map\n· 的 de — [xem EN] Of\n· 得到 dé dào — [xem EN] To get"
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
        "body": "cóng · [xem EN] Variant of 从\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u04-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "从",
        "pinyin": "cóng"
      },
      {
        "id": "hsk1-u04-numbers-w-错",
        "title": "错",
        "body": "Cuò · [xem EN] Surname Cuo\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "错",
        "pinyin": "Cuò"
      },
      {
        "id": "hsk1-u04-numbers-w-打",
        "title": "打",
        "body": "dá · [xem EN] Dozen\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "打",
        "pinyin": "dá"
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
        "body": "· 等 děng — [xem EN] Class\n· 弟 dì — [xem EN] Younger brother\n· 弟弟 dì di — [xem EN] Younger brother\n· 第 dì — [xem EN] \n· 第二 dì èr — [xem EN] Second\n· 点 diǎn — [xem EN] Point\n· 电 diàn — [xem EN] Lightning\n· 电话 diàn huà — [xem EN] Telephone\n· 电脑 diàn nǎo — [xem EN] Computer\n· 电视 diàn shì — [xem EN] Television\n· 电视机 diàn shì jī — [xem EN] Television set\n· 电影 diàn yǐng — [xem EN] Movie\n· 电影院 diàn yǐng yuàn — [xem EN] Cinema\n· 东 Dōng — [xem EN] Surname Dong\n· 东边 dōng bian — [xem EN] East\n· 东西 dōng xī — [xem EN] East and west\n· 动 dòng — [xem EN] \n· 动作 dòng zuò — [xem EN] Movement"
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
        "body": "děng · [xem EN] Class\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u05-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "等",
        "pinyin": "děng"
      },
      {
        "id": "hsk1-u05-numbers-w-弟",
        "title": "弟",
        "body": "dì · [xem EN] Younger brother\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "弟",
        "pinyin": "dì"
      },
      {
        "id": "hsk1-u05-numbers-w-弟弟",
        "title": "弟弟",
        "body": "dì di · [xem EN] Younger brother\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "弟弟",
        "pinyin": "dì di"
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
        "body": "· 都 Dū — [xem EN] Surname Du\n· 读 dòu — [xem EN] Comma\n· 读书 dú shū — [xem EN] To read a book\n· 对 duì — [xem EN] Right\n· 对不起 duì bu qǐ — [xem EN] I'm sorry\n· 多 duō — [xem EN] Many\n· 多少 duō shǎo — [xem EN] Number\n· 饿 è — [xem EN] To be hungry\n· 儿子 ér zi — [xem EN] Son\n· 二 èr — [xem EN] Two\n· 饭 fàn — [xem EN] Cooked rice\n· 饭店 fàn diàn — [xem EN] Restaurant\n· 房间 fáng jiān — [xem EN] Room\n· 房子 fáng zi — [xem EN] House\n· 放 fàng — [xem EN] To put\n· 放假 fàng jià — [xem EN] To have a holiday or vacation\n· 放学 fàng xué — [xem EN] To dismiss students at the end of the school day\n· 飞 fēi — [xem EN] To fly"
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
        "body": "Dū · [xem EN] Surname Du\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u06-greetings-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "都",
        "pinyin": "Dū"
      },
      {
        "id": "hsk1-u06-greetings-w-读",
        "title": "读",
        "body": "dòu · [xem EN] Comma\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "读",
        "pinyin": "dòu"
      },
      {
        "id": "hsk1-u06-greetings-w-读书",
        "title": "读书",
        "body": "dú shū · [xem EN] To read a book\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "读书",
        "pinyin": "dú shū"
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
        "body": "· 飞机 fēi jī — [xem EN] Airplane\n· 非常 fēi cháng — [xem EN] Very\n· 分 fēn — [xem EN] To divide\n· 风 fēng — [xem EN] Wind\n· 干 gān — [xem EN] Old variant of 干\n· 干净 gān jìng — [xem EN] Clean\n· 干什么 gàn shén me — [xem EN] What are you doing?\n· 高 Gāo — [xem EN] Surname Gao\n· 高兴 gāo xìng — [xem EN] Happy\n· 告诉 gào sù — [xem EN] To press charges\n· 哥 gē — [xem EN] Elder brother\n· 哥哥 gē ge — [xem EN] Older brother\n· 歌 gē — [xem EN] Song\n· 个 gě — [xem EN] Used in 自个儿\n· 给 gěi — [xem EN] To\n· 跟 gēn — [xem EN] Heel\n· 工人 gōng rén — [xem EN] Worker\n· 工作 gōng zuò — [xem EN] To work"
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
        "body": "fēi jī · [xem EN] Airplane\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u07-family-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "飞机",
        "pinyin": "fēi jī"
      },
      {
        "id": "hsk1-u07-family-w-非常",
        "title": "非常",
        "body": "fēi cháng · [xem EN] Very\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "非常",
        "pinyin": "fēi cháng"
      },
      {
        "id": "hsk1-u07-family-w-分",
        "title": "分",
        "body": "fēn · [xem EN] To divide\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "分",
        "pinyin": "fēn"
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
        "body": "· 关 Guān — [xem EN] Surname Guan\n· 关上 guān shàng — [xem EN] To close\n· 贵 guì — [xem EN] Expensive\n· 国 Guó — [xem EN] Surname Guo\n· 国家 guó jiā — [xem EN] Country\n· 国外 guó wài — [xem EN] Abroad\n· 过 Guō — [xem EN] Surname Guo\n· 还 Huán — [xem EN] Surname Huan\n· 还是 hái shi — [xem EN] Still\n· 还有 hái yǒu — [xem EN] Furthermore\n· 孩子 hái zi — [xem EN] Child\n· 汉语 Hàn yǔ — [xem EN] Chinese language\n· 汉字 hàn zì — [xem EN] Chinese character\n· 好 hǎo — [xem EN] Good\n· 好吃 hǎo chī — [xem EN] Tasty\n· 好看 hǎo kàn — [xem EN] Good-looking\n· 好听 hǎo tīng — [xem EN] Pleasant to hear\n· 好玩儿 hǎo wán r — [xem EN] Erhua variant of 好玩"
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
        "body": "Guān · [xem EN] Surname Guan\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u08-place-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "关",
        "pinyin": "Guān"
      },
      {
        "id": "hsk1-u08-place-w-关上",
        "title": "关上",
        "body": "guān shàng · [xem EN] To close\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "关上",
        "pinyin": "guān shàng"
      },
      {
        "id": "hsk1-u08-place-w-贵",
        "title": "贵",
        "body": "guì · [xem EN] Expensive\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "贵",
        "pinyin": "guì"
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
        "body": "· 号 háo — [xem EN] Roar\n· 喝 hē — [xem EN] To drink\n· 和 hé — [xem EN] Old variant of 和\n· 很 hěn — [xem EN] \n· 后 Hòu — [xem EN] Surname Hou\n· 后边 hòu bian — [xem EN] The back\n· 后天 hòu tiān — [xem EN] The day after tomorrow\n· 花 Huā — [xem EN] Surname Hua\n· 话 huà — [xem EN] Dialect\n· 坏 huài — [xem EN] Bad\n· 回 huí — [xem EN] To circle\n· 回答 huí dá — [xem EN] To reply\n· 回到 huí dào — [xem EN] To return to\n· 回家 huí jiā — [xem EN] To return home\n· 回来 huí lai — [xem EN] To return\n· 回去 huí qu — [xem EN] To return\n· 会 huì — [xem EN] Can\n· 火车 huǒ chē — [xem EN] Train"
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
        "body": "háo · [xem EN] Roar\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u09-food-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "号",
        "pinyin": "háo"
      },
      {
        "id": "hsk1-u09-food-w-喝",
        "title": "喝",
        "body": "hē · [xem EN] To drink\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "喝",
        "pinyin": "hē"
      },
      {
        "id": "hsk1-u09-food-w-和",
        "title": "和",
        "body": "hé · [xem EN] Old variant of 和\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "和",
        "pinyin": "hé"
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
        "body": "· 机场 jī chǎng — [xem EN] Airport\n· 机票 jī piào — [xem EN] Air ticket\n· 鸡蛋 jī dàn — [xem EN] \n· 几 jī — [xem EN] Small table\n· 记 jì — [xem EN] To record\n· 记得 jì de — [xem EN] To remember\n· 记住 jì zhu — [xem EN] To remember\n· 家 jiā — [xem EN] Used in 家伙 and 家俱\n· 家里 jiā lǐ — [xem EN] Home\n· 家人 jiā rén — [xem EN] Family member\n· 间 jiān — [xem EN] Between\n· 见 jiàn — [xem EN] To see\n· 见面 jiàn miàn — [xem EN] To meet\n· 叫 jiào — [xem EN] To shout\n· 教 Jiào — [xem EN] Surname Jiao\n· 教学楼 jiào xué lóu — [xem EN] Teaching block\n· 介绍 jiè shào — [xem EN] To introduce\n· 姐 jiě — [xem EN] Older sister"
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
        "body": "jī chǎng · [xem EN] Airport\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u10-family-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "机场",
        "pinyin": "jī chǎng"
      },
      {
        "id": "hsk1-u10-family-w-机票",
        "title": "机票",
        "body": "jī piào · [xem EN] Air ticket\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "机票",
        "pinyin": "jī piào"
      },
      {
        "id": "hsk1-u10-family-w-鸡蛋",
        "title": "鸡蛋",
        "body": "jī dàn · [xem EN] \n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "鸡蛋",
        "pinyin": "jī dàn"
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
        "body": "· 姐姐 jiě jie — [xem EN] Older sister\n· 今年 jīn nián — [xem EN] This year\n· 今天 jīn tiān — [xem EN] Today\n· 进 jìn — [xem EN] To go forward\n· 进来 jìn lái — [xem EN] To come in\n· 进去 jìn qù — [xem EN] To go in\n· 九 jiǔ — [xem EN] Nine\n· 就 jiù — [xem EN] \n· 觉得 jué de — [xem EN] To think that ...\n· 开 kāi — [xem EN] To open\n· 开车 kāi chē — [xem EN] To drive a car\n· 开会 kāi huì — [xem EN] To hold a meeting\n· 开玩笑 kāi wán xiào — [xem EN] To play a joke\n· 看 kān — [xem EN] To look after\n· 看病 kàn bìng — [xem EN] To visit a doctor\n· 看到 kàn dào — [xem EN] To see\n· 看见 kàn jiàn — [xem EN] To see\n· 考 kǎo — [xem EN] To beat"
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
        "body": "jiě jie · [xem EN] Older sister\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u11-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "姐姐",
        "pinyin": "jiě jie"
      },
      {
        "id": "hsk1-u11-numbers-w-今年",
        "title": "今年",
        "body": "jīn nián · [xem EN] This year\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "今年",
        "pinyin": "jīn nián"
      },
      {
        "id": "hsk1-u11-numbers-w-今天",
        "title": "今天",
        "body": "jīn tiān · [xem EN] Today\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "今天",
        "pinyin": "jīn tiān"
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
        "body": "· 考试 kǎo shì — [xem EN] To take an exam\n· 渴 kě — [xem EN] Thirsty\n· 课 kè — [xem EN] Subject\n· 课本 kè běn — [xem EN] Textbook\n· 课文 kè wén — [xem EN] Text\n· 口 kǒu — [xem EN] Mouth\n· 块 kuài — [xem EN] Lump\n· 快 kuài — [xem EN] Rapid\n· 来 lái — [xem EN] To come\n· 来到 lái dào — [xem EN] To arrive\n· 老 lǎo — [xem EN] Prefix used before the surname of a person or a numeral indicating the order of birth of the children in a family or to indicate affection or familiarity\n· 老人 lǎo rén — [xem EN] Old man or woman\n· 老师 lǎo shī — [xem EN] Teacher\n· 了 le — [xem EN] \n· 累 lěi — [xem EN] To accumulate\n· 冷 Lěng — [xem EN] Surname Leng\n· 里 lǐ — [xem EN] Variant of 里\n· 里边 lǐ bian — [xem EN] Inside"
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
        "body": "kǎo shì · [xem EN] To take an exam\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u12-family-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "考试",
        "pinyin": "kǎo shì"
      },
      {
        "id": "hsk1-u12-family-w-渴",
        "title": "渴",
        "body": "kě · [xem EN] Thirsty\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "渴",
        "pinyin": "kě"
      },
      {
        "id": "hsk1-u12-family-w-课",
        "title": "课",
        "body": "kè · [xem EN] Subject\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "课",
        "pinyin": "kè"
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
        "body": "· 两 liǎng — [xem EN] Two\n· 零 líng — [xem EN] Zero\n· 六 liù — [xem EN] Six\n· 楼 Lóu — [xem EN] Surname Lou\n· 楼上 lóu shàng — [xem EN] Upstairs\n· 楼下 lóu xià — [xem EN] Downstairs\n· 路 Lù — [xem EN] Surname Lu\n· 路口 lù kǒu — [xem EN] Crossing\n· 路上 lù shang — [xem EN] On the road\n· 妈 mā — [xem EN] Ma\n· 妈妈 mā ma — [xem EN] Mama\n· 马路 mǎ lù — [xem EN] Street\n· 马上 mǎ shàng — [xem EN] At once\n· 吗 má — [xem EN] \n· 买 mǎi — [xem EN] To buy\n· 慢 màn — [xem EN] Slow\n· 忙 máng — [xem EN] Busy\n· 毛 Máo — [xem EN] Surname Mao"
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
        "body": "liǎng · [xem EN] Two\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u13-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "两",
        "pinyin": "liǎng"
      },
      {
        "id": "hsk1-u13-numbers-w-零",
        "title": "零",
        "body": "líng · [xem EN] Zero\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "零",
        "pinyin": "líng"
      },
      {
        "id": "hsk1-u13-numbers-w-六",
        "title": "六",
        "body": "liù · [xem EN] Six\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "六",
        "pinyin": "liù"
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
        "body": "· 没 méi — [xem EN] \n· 没关系 méi guān xi — [xem EN] It doesn't matter\n· 没什么 méi shén me — [xem EN] Nothing\n· 没事儿 méi shì r — [xem EN] To have spare time\n· 没有 méi yǒu — [xem EN] Haven't\n· 妹 mèi — [xem EN] Younger sister\n· 妹妹 mèi mei — [xem EN] Younger sister\n· 门 Mén — [xem EN] Surname Men\n· 门口 mén kǒu — [xem EN] Doorway\n· 门票 mén piào — [xem EN] Ticket\n· 们 men — [xem EN] Plural marker for pronouns\n· 米饭 mǐ fàn — [xem EN] \n· 面包 miàn bāo — [xem EN] Bread\n· 面条儿 miàn tiáo r — [xem EN] Erhua variant of 面条\n· 名字 míng zi — [xem EN] Name\n· 明白 míng bai — [xem EN] Clear\n· 明年 míng nián — [xem EN] Next year\n· 明天 míng tiān — [xem EN] Tomorrow"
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
        "body": "méi · [xem EN] \n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u14-family-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "没",
        "pinyin": "méi"
      },
      {
        "id": "hsk1-u14-family-w-没关系",
        "title": "没关系",
        "body": "méi guān xi · [xem EN] It doesn't matter\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "没关系",
        "pinyin": "méi guān xi"
      },
      {
        "id": "hsk1-u14-family-w-没什么",
        "title": "没什么",
        "body": "méi shén me · [xem EN] Nothing\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "没什么",
        "pinyin": "méi shén me"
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
        "body": "· 拿 ná — [xem EN] Old variant of 拿\n· 哪 nǎ — [xem EN] How\n· 哪儿 nǎ r — [xem EN] Where?\n· 哪里 nǎ lǐ — [xem EN] Where?\n· 哪些 nǎ xiē — [xem EN] Which ones?\n· 那 Nā — [xem EN] Surname Na\n· 那边 nà bian — [xem EN] Over there\n· 那儿 nà r — [xem EN] There\n· 那里 nà li — [xem EN] There\n· 那些 nà xiē — [xem EN] Those\n· 奶 nǎi — [xem EN] Breast\n· 奶奶 nǎi nai — [xem EN] \n· 男 nán — [xem EN] Male\n· 男孩儿 nán hái r — [xem EN] Erhua variant of 男孩\n· 男朋友 nán péng you — [xem EN] Boyfriend\n· 男人 nán rén — [xem EN] A man\n· 男生 nán shēng — [xem EN] Schoolboy\n· 南 Nán — [xem EN] Surname Nan"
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
        "body": "ná · [xem EN] Old variant of 拿\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u15-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "拿",
        "pinyin": "ná"
      },
      {
        "id": "hsk1-u15-numbers-w-哪",
        "title": "哪",
        "body": "nǎ · [xem EN] How\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "哪",
        "pinyin": "nǎ"
      },
      {
        "id": "hsk1-u15-numbers-w-哪儿",
        "title": "哪儿",
        "body": "nǎ r · [xem EN] Where?\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "哪儿",
        "pinyin": "nǎ r"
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
        "body": "· 南边 nán bian — [xem EN] South\n· 难 nán — [xem EN] Difficult\n· 呢 ne — [xem EN] Particle indicating that a previously asked question is to be applied to the preceding word\n· 能 Néng — [xem EN] Surname Neng\n· 你 nǐ — [xem EN] You\n· 你们 nǐ men — [xem EN] You\n· 年 Nián — [xem EN] Surname Nian\n· 您 nín — [xem EN] You\n· 牛奶 niú nǎi — [xem EN] Cow's milk\n· 女 nǚ — [xem EN] Female\n· 女儿 nǚ ér — [xem EN] Daughter\n· 女孩儿 nǚ hái r — [xem EN] Erhua variant of 女孩\n· 女朋友 nǚ péng you — [xem EN] Girlfriend\n· 女人 nǚ rén — [xem EN] Woman\n· 女生 nǚ shēng — [xem EN] Schoolgirl\n· 旁边 páng biān — [xem EN] Side\n· 跑 páo — [xem EN] \n· 朋友 péng you — [xem EN] Friend"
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
        "body": "nán bian · [xem EN] South\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u16-family-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "南边",
        "pinyin": "nán bian"
      },
      {
        "id": "hsk1-u16-family-w-难",
        "title": "难",
        "body": "nán · [xem EN] Difficult\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "难",
        "pinyin": "nán"
      },
      {
        "id": "hsk1-u16-family-w-呢",
        "title": "呢",
        "body": "ne · [xem EN] Particle indicating that a previously asked question is to be applied to the preceding word\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "呢",
        "pinyin": "ne"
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
        "body": "· 票 piào — [xem EN] Ticket\n· 七 qī — [xem EN] Seven\n· 起 qǐ — [xem EN] To rise\n· 起床 qǐ chuáng — [xem EN] To get out of bed\n· 起来 qǐ lai — [xem EN] To stand up\n· 汽车 qì chē — [xem EN] Car\n· 前 qián — [xem EN] Front\n· 前边 qián bian — [xem EN] Front\n· 前天 qián tiān — [xem EN] The day before yesterday\n· 钱 Qián — [xem EN] Surname Qian\n· 钱包 qián bāo — [xem EN] Purse\n· 请 qǐng — [xem EN] To ask\n· 请假 qǐng jià — [xem EN] To request leave of absence\n· 请进 qǐng jìn — [xem EN] \"please come in\"\n· 请问 qǐng wèn — [xem EN] Excuse me\n· 请坐 qǐng zuò — [xem EN] Please\n· 球 qiú — [xem EN] Ball\n· 去 qù — [xem EN] To go"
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
        "body": "piào · [xem EN] Ticket\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u17-greetings-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "票",
        "pinyin": "piào"
      },
      {
        "id": "hsk1-u17-greetings-w-七",
        "title": "七",
        "body": "qī · [xem EN] Seven\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "七",
        "pinyin": "qī"
      },
      {
        "id": "hsk1-u17-greetings-w-起",
        "title": "起",
        "body": "qǐ · [xem EN] To rise\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "起",
        "pinyin": "qǐ"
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
        "body": "· 去年 qù nián — [xem EN] Last year\n· 热 rè — [xem EN] To warm up\n· 人 rén — [xem EN] Person\n· 认识 rèn shi — [xem EN] To know\n· 认真 rèn zhēn — [xem EN] Conscientious\n· 日 Rì — [xem EN] Abbr. for 本\n· 日期 rì qī — [xem EN] Date\n· 肉 ròu — [xem EN] Meat\n· 三 Sān — [xem EN] Surname San\n· 山 Shān — [xem EN] Surname Shan\n· 商场 shāng chǎng — [xem EN] Shopping mall\n· 商店 shāng diàn — [xem EN] Store\n· 上 shǎng — [xem EN] Used in 上声\n· 上班 shàng bān — [xem EN] To go to work\n· 上边 shàng bian — [xem EN] The top\n· 上车 shàng chē — [xem EN] To get on or into\n· 上次 shàng cì — [xem EN] Last time\n· 上课 shàng kè — [xem EN] To go to class"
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
        "body": "qù nián · [xem EN] Last year\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u18-family-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "去年",
        "pinyin": "qù nián"
      },
      {
        "id": "hsk1-u18-family-w-热",
        "title": "热",
        "body": "rè · [xem EN] To warm up\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "热",
        "pinyin": "rè"
      },
      {
        "id": "hsk1-u18-family-w-人",
        "title": "人",
        "body": "rén · [xem EN] Person\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "人",
        "pinyin": "rén"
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
        "body": "· 上网 shàng wǎng — [xem EN] To go online\n· 上午 shàng wǔ — [xem EN] Morning\n· 上学 shàng xué — [xem EN] To go to school\n· 少 shǎo — [xem EN] Few\n· 身上 shēn shang — [xem EN] On the body\n· 身体 shēn tǐ — [xem EN] The body\n· 什么 shén me — [xem EN] What?\n· 生病 shēng bìng — [xem EN] To fall ill\n· 生气 shēng qì — [xem EN] To get angry\n· 生日 shēng rì — [xem EN] Birthday\n· 十 shí — [xem EN] Ten\n· 时候 shí hou — [xem EN] Time\n· 时间 shí jiān — [xem EN] Time\n· 事 shì — [xem EN] Matter\n· 试 shì — [xem EN] To test\n· 是 shì — [xem EN] To be\n· 是不是 shì bù shì — [xem EN] Is or isn't\n· 手 shǒu — [xem EN] Hand"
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
        "body": "shàng wǎng · [xem EN] To go online\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u19-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "上网",
        "pinyin": "shàng wǎng"
      },
      {
        "id": "hsk1-u19-numbers-w-上午",
        "title": "上午",
        "body": "shàng wǔ · [xem EN] Morning\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "上午",
        "pinyin": "shàng wǔ"
      },
      {
        "id": "hsk1-u19-numbers-w-上学",
        "title": "上学",
        "body": "shàng xué · [xem EN] To go to school\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "上学",
        "pinyin": "shàng xué"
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
        "body": "· 手机 shǒu jī — [xem EN] Cell phone\n· 书 Shū — [xem EN] Abbr. for 书经\n· 书包 shū bāo — [xem EN] Schoolbag\n· 书店 shū diàn — [xem EN] Bookstore\n· 树 shù — [xem EN] Tree\n· 谁 shéi — [xem EN] Who\n· 水 Shuǐ — [xem EN] Surname Shui\n· 水果 shuǐ guǒ — [xem EN] Fruit\n· 睡 shuì — [xem EN] To sleep\n· 睡觉 shuì jiào — [xem EN] To go to bed\n· 说 shuì — [xem EN] To persuade\n· 说话 shuō huà — [xem EN] To speak\n· 四 sì — [xem EN] Four\n· 送 sòng — [xem EN] To send\n· 岁 suì — [xem EN] Variant of 岁\n· 他 tā — [xem EN] He\n· 他们 tā men — [xem EN] They\n· 她 tā — [xem EN] She"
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
        "body": "shǒu jī · [xem EN] Cell phone\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u20-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "手机",
        "pinyin": "shǒu jī"
      },
      {
        "id": "hsk1-u20-numbers-w-书",
        "title": "书",
        "body": "Shū · [xem EN] Abbr. for 书经\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "书",
        "pinyin": "Shū"
      },
      {
        "id": "hsk1-u20-numbers-w-书包",
        "title": "书包",
        "body": "shū bāo · [xem EN] Schoolbag\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "书包",
        "pinyin": "shū bāo"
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
        "body": "· 她们 tā men — [xem EN] They\n· 太 tài — [xem EN] Highest\n· 天 tiān — [xem EN] Day\n· 天气 tiān qì — [xem EN] Weather\n· 听 yǐn — [xem EN] Smile\n· 听到 tīng dào — [xem EN] To hear\n· 听见 tīng jiàn — [xem EN] To hear\n· 听写 tīng xiě — [xem EN] \n· 同学 tóng xué — [xem EN] To study at the same school\n· 图书馆 tú shū guǎn — [xem EN] Library\n· 外 wài — [xem EN] Outside\n· 外边 wài bian — [xem EN] Outside\n· 外国 wài guó — [xem EN] Foreign\n· 外语 wài yǔ — [xem EN] Foreign language\n· 玩儿 wán r — [xem EN] To play\n· 晚 wǎn — [xem EN] Evening\n· 晚饭 wǎn fàn — [xem EN] Evening meal\n· 晚上 wǎn shang — [xem EN] Evening"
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
        "body": "tā men · [xem EN] They\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u21-food-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "她们",
        "pinyin": "tā men"
      },
      {
        "id": "hsk1-u21-food-w-太",
        "title": "太",
        "body": "tài · [xem EN] Highest\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "太",
        "pinyin": "tài"
      },
      {
        "id": "hsk1-u21-food-w-天",
        "title": "天",
        "body": "tiān · [xem EN] Day\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "天",
        "pinyin": "tiān"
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
        "body": "· 网上 wǎng shàng — [xem EN] Online\n· 网友 wǎng yǒu — [xem EN] Online friend\n· 忘 wàng — [xem EN] To forget\n· 忘记 wàng jì — [xem EN] To forget\n· 问 wèn — [xem EN] To ask\n· 我 wǒ — [xem EN] I\n· 我们 wǒ men — [xem EN] We\n· 五 wǔ — [xem EN] Five\n· 午饭 wǔ fàn — [xem EN] Lunch\n· 洗 xǐ — [xem EN] To wash\n· 洗手间 xǐ shǒu jiān — [xem EN] Toilet\n· 喜欢 xǐ huan — [xem EN] To like\n· 西 Xī — [xem EN] The West\n· 西边 xī biān — [xem EN] West\n· 下 xià — [xem EN] Down\n· 下班 xià bān — [xem EN] To finish work\n· 下边 xià bian — [xem EN] Under\n· 下车 xià chē — [xem EN] To get off or out of"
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
        "body": "wǎng shàng · [xem EN] Online\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u22-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "网上",
        "pinyin": "wǎng shàng"
      },
      {
        "id": "hsk1-u22-numbers-w-网友",
        "title": "网友",
        "body": "wǎng yǒu · [xem EN] Online friend\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "网友",
        "pinyin": "wǎng yǒu"
      },
      {
        "id": "hsk1-u22-numbers-w-忘",
        "title": "忘",
        "body": "wàng · [xem EN] To forget\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "忘",
        "pinyin": "wàng"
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
        "body": "· 下次 xià cì — [xem EN] Next time\n· 下课 xià kè — [xem EN] To finish class\n· 下午 xià wǔ — [xem EN] Afternoon\n· 下雨 xià yǔ — [xem EN] To rain\n· 先 xiān — [xem EN] Early\n· 先生 xiān sheng — [xem EN] Teacher\n· 现在 xiàn zài — [xem EN] Now\n· 想 xiǎng — [xem EN] To think\n· 小 xiǎo — [xem EN] Small\n· 小孩儿 xiǎo hái r — [xem EN] Erhua variant of 小孩\n· 小姐 xiǎo jie — [xem EN] Young lady\n· 小朋友 xiǎo péng yǒu — [xem EN] Child\n· 小时 xiǎo shí — [xem EN] Hour\n· 小学 xiǎo xué — [xem EN] Elementary school\n· 小学生 xiǎo xué shēng — [xem EN] Primary school student\n· 笑 xiào — [xem EN] Old variant of 笑\n· 写 xiě — [xem EN] To write\n· 谢谢 xiè xie — [xem EN] To thank"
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
        "body": "xià cì · [xem EN] Next time\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u23-food-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "下次",
        "pinyin": "xià cì"
      },
      {
        "id": "hsk1-u23-food-w-下课",
        "title": "下课",
        "body": "xià kè · [xem EN] To finish class\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "下课",
        "pinyin": "xià kè"
      },
      {
        "id": "hsk1-u23-food-w-下午",
        "title": "下午",
        "body": "xià wǔ · [xem EN] Afternoon\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "下午",
        "pinyin": "xià wǔ"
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
        "body": "· 新 Xīn — [xem EN] Abbr. for Xinjiang 疆 or Singapore 坡\n· 新年 xīn nián — [xem EN] New Year\n· 星期 xīng qī — [xem EN] Week\n· 星期日 Xīng qī rì — [xem EN] Sunday\n· 星期天 Xīng qī tiān — [xem EN] Sunday\n· 行 háng — [xem EN] Row\n· 休息 xiū xi — [xem EN] Rest\n· 学 xué — [xem EN] To learn\n· 学生 xué sheng — [xem EN] Student\n· 学习 xué xí — [xem EN] To learn\n· 学校 xué xiào — [xem EN] School\n· 学院 xué yuàn — [xem EN] College\n· 要 yāo — [xem EN] \n· 也 Yě — [xem EN] Surname Ye\n· 页 xié — [xem EN] Head\n· 爷爷 yé ye — [xem EN] \n· 一 yī — [xem EN] One\n· 一半 yī bàn — [xem EN] Half"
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
        "body": "Xīn · [xem EN] Abbr. for Xinjiang 疆 or Singapore 坡\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u24-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "新",
        "pinyin": "Xīn"
      },
      {
        "id": "hsk1-u24-numbers-w-新年",
        "title": "新年",
        "body": "xīn nián · [xem EN] New Year\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "新年",
        "pinyin": "xīn nián"
      },
      {
        "id": "hsk1-u24-numbers-w-星期",
        "title": "星期",
        "body": "xīng qī · [xem EN] Week\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "星期",
        "pinyin": "xīng qī"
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
        "body": "· 一边 yī biān — [xem EN] One side\n· 一点儿 yī diǎn r — [xem EN] Erhua variant of 一点\n· 一会儿 yī huì r — [xem EN] A moment\n· 一块儿 yī kuài r — [xem EN] Erhua variant of 一块\n· 一起 yī qǐ — [xem EN] In the same place\n· 一下儿 yī xià r — [xem EN] Erhua variant of 一下\n· 一些 yī xiē — [xem EN] Some\n· 一样 yī yàng — [xem EN] Same\n· 衣服 yī fu — [xem EN] Clothes\n· 医生 yī shēng — [xem EN] Doctor\n· 医院 yī yuàn — [xem EN] Hospital\n· 用 yòng — [xem EN] To use\n· 有 yǒu — [xem EN] To have\n· 有的 yǒu de — [xem EN] \n· 有名 yǒu míng — [xem EN] Famous\n· 有时 yǒu shí — [xem EN] Sometimes\n· 有时候 yǒu shí hou — [xem EN] Sometimes\n· 有些 yǒu xiē — [xem EN] Some"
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
        "body": "yī biān · [xem EN] One side\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u25-numbers-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "一边",
        "pinyin": "yī biān"
      },
      {
        "id": "hsk1-u25-numbers-w-一点儿",
        "title": "一点儿",
        "body": "yī diǎn r · [xem EN] Erhua variant of 一点\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "一点儿",
        "pinyin": "yī diǎn r"
      },
      {
        "id": "hsk1-u25-numbers-w-一会儿",
        "title": "一会儿",
        "body": "yī huì r · [xem EN] A moment\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "一会儿",
        "pinyin": "yī huì r"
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
        "body": "· 有一些 yǒu yī xiē — [xem EN] Somewhat\n· 有用 yǒu yòng — [xem EN] Useful\n· 右 yòu — [xem EN] \n· 右边 yòu bian — [xem EN] Right side\n· 雨 yǔ — [xem EN] Rain\n· 元 Yuán — [xem EN] Surname Yuan\n· 远 yuǎn — [xem EN] Far\n· 月 yuè — [xem EN] Moon\n· 再 zài — [xem EN] Again\n· 再见 zài jiàn — [xem EN] Goodbye\n· 在 zài — [xem EN] To exist\n· 在家 zài jiā — [xem EN] To be at home\n· 早 zǎo — [xem EN] Early\n· 早饭 zǎo fàn — [xem EN] Breakfast\n· 早上 zǎo shang — [xem EN] Early morning\n· 怎么 zěn me — [xem EN] How?\n· 站 zhàn — [xem EN] Station\n· 找 zhǎo — [xem EN] To try to find"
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
        "body": "yǒu yī xiē · [xem EN] Somewhat\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u26-greetings-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "有一些",
        "pinyin": "yǒu yī xiē"
      },
      {
        "id": "hsk1-u26-greetings-w-有用",
        "title": "有用",
        "body": "yǒu yòng · [xem EN] Useful\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "有用",
        "pinyin": "yǒu yòng"
      },
      {
        "id": "hsk1-u26-greetings-w-右",
        "title": "右",
        "body": "yòu · [xem EN] \n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "右",
        "pinyin": "yòu"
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
        "body": "· 找到 zhǎo dào — [xem EN] To find\n· 这 zhè — [xem EN] \n· 这边 zhè biān — [xem EN] This side\n· 这儿 zhè r — [xem EN] Here\n· 这里 zhè lǐ — [xem EN] Variant of 这里\n· 这些 zhè xiē — [xem EN] These\n· 着 zhāo — [xem EN] \n· 真 zhēn — [xem EN] Really\n· 真的 zhēn de — [xem EN] Really\n· 正 zhēng — [xem EN] First month of the lunar year\n· 正在 zhèng zài — [xem EN] Just at\n· 知道 zhī dào — [xem EN] To know\n· 知识 zhī shi — [xem EN] Knowledge\n· 中 Zhōng — [xem EN] China\n· 中国 Zhōng guó — [xem EN] China\n· 中间 zhōng jiān — [xem EN] The middle\n· 中文 Zhōng wén — [xem EN] Chinese language\n· 中午 zhōng wǔ — [xem EN] Noon"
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
        "body": "zhǎo dào · [xem EN] To find\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u27-time-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "找到",
        "pinyin": "zhǎo dào"
      },
      {
        "id": "hsk1-u27-time-w-这",
        "title": "这",
        "body": "zhè · [xem EN] \n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "这",
        "pinyin": "zhè"
      },
      {
        "id": "hsk1-u27-time-w-这边",
        "title": "这边",
        "body": "zhè biān · [xem EN] This side\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "这边",
        "pinyin": "zhè biān"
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
        "body": "· 中学 zhōng xué — [xem EN] Middle school\n· 中学生 zhōng xué shēng — [xem EN] Middle-school student\n· 重 chóng — [xem EN] To repeat\n· 重要 zhòng yào — [xem EN] Important\n· 住 zhù — [xem EN] To live\n· 准备 zhǔn bèi — [xem EN] Preparation\n· 桌子 zhuō zi — [xem EN] Table\n· 字 zì — [xem EN] Letter\n· 子 zǐ — [xem EN] Son\n· 走 zǒu — [xem EN] To walk\n· 走路 zǒu lù — [xem EN] To walk\n· 最 zuì — [xem EN] Variant of 最\n· 最好 zuì hǎo — [xem EN] Best\n· 最后 zuì hòu — [xem EN] Final\n· 昨天 zuó tiān — [xem EN] Yesterday\n· 左 Zuǒ — [xem EN] Surname Zuo\n· 左边 zuǒ bian — [xem EN] Left\n· 坐 Zuò — [xem EN] Surname Zuo"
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
        "body": "zhōng xué · [xem EN] Middle school\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u28-family-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "中学",
        "pinyin": "zhōng xué"
      },
      {
        "id": "hsk1-u28-family-w-中学生",
        "title": "中学生",
        "body": "zhōng xué shēng · [xem EN] Middle-school student\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "中学生",
        "pinyin": "zhōng xué shēng"
      },
      {
        "id": "hsk1-u28-family-w-重",
        "title": "重",
        "body": "chóng · [xem EN] To repeat\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "重",
        "pinyin": "chóng"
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
        "body": "· 坐下 zuò xia — [xem EN] To sit down\n· 做 zuò — [xem EN] To make"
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
        "body": "zuò xia · [xem EN] To sit down\n⚠ Nghĩa Việt cần Lap duyệt.",
        "teachesConcepts": [
          "hsk1-u29-unit-29-vocab",
          "hsk-pinyin-ready"
        ],
        "hanzi": "坐下",
        "pinyin": "zuò xia"
      },
      {
        "id": "hsk1-u29-unit-29-w-做",
        "title": "做",
        "body": "zuò · [xem EN] To make\n⚠ Nghĩa Việt cần Lap duyệt.",
        "hanzi": "做",
        "pinyin": "zuò"
      }
    ]
  }
] as ChapterLesson[]

export const hsk1NodeOrder: Record<string, string[]> = {
  "hsk1-u01-numbers": [
    "hsk1-u01-numbers-n01",
    "hsk1-u01-numbers-n02",
    "hsk1-u01-numbers-n03",
    "hsk1-u01-numbers-n04",
    "hsk1-u01-numbers-n05",
    "hsk1-u01-numbers-n06",
    "hsk1-u01-numbers-n07",
    "hsk1-u01-numbers-n08",
    "hsk1-u01-numbers-n09",
    "hsk1-u01-numbers-boss"
  ],
  "hsk1-u02-family": [
    "hsk1-u02-family-n01",
    "hsk1-u02-family-n02",
    "hsk1-u02-family-n03",
    "hsk1-u02-family-n04",
    "hsk1-u02-family-n05",
    "hsk1-u02-family-n06",
    "hsk1-u02-family-n07",
    "hsk1-u02-family-n08",
    "hsk1-u02-family-n09",
    "hsk1-u02-family-boss"
  ],
  "hsk1-u03-family": [
    "hsk1-u03-family-n01",
    "hsk1-u03-family-n02",
    "hsk1-u03-family-n03",
    "hsk1-u03-family-n04",
    "hsk1-u03-family-n05",
    "hsk1-u03-family-n06",
    "hsk1-u03-family-n07",
    "hsk1-u03-family-n08",
    "hsk1-u03-family-n09",
    "hsk1-u03-family-boss"
  ],
  "hsk1-u04-numbers": [
    "hsk1-u04-numbers-n01",
    "hsk1-u04-numbers-n02",
    "hsk1-u04-numbers-n03",
    "hsk1-u04-numbers-n04",
    "hsk1-u04-numbers-n05",
    "hsk1-u04-numbers-n06",
    "hsk1-u04-numbers-n07",
    "hsk1-u04-numbers-n08",
    "hsk1-u04-numbers-n09",
    "hsk1-u04-numbers-boss"
  ],
  "hsk1-u05-numbers": [
    "hsk1-u05-numbers-n01",
    "hsk1-u05-numbers-n02",
    "hsk1-u05-numbers-n03",
    "hsk1-u05-numbers-n04",
    "hsk1-u05-numbers-n05",
    "hsk1-u05-numbers-n06",
    "hsk1-u05-numbers-n07",
    "hsk1-u05-numbers-n08",
    "hsk1-u05-numbers-n09",
    "hsk1-u05-numbers-boss"
  ],
  "hsk1-u06-greetings": [
    "hsk1-u06-greetings-n01",
    "hsk1-u06-greetings-n02",
    "hsk1-u06-greetings-n03",
    "hsk1-u06-greetings-n04",
    "hsk1-u06-greetings-n05",
    "hsk1-u06-greetings-n06",
    "hsk1-u06-greetings-n07",
    "hsk1-u06-greetings-n08",
    "hsk1-u06-greetings-n09",
    "hsk1-u06-greetings-boss"
  ],
  "hsk1-u07-family": [
    "hsk1-u07-family-n01",
    "hsk1-u07-family-n02",
    "hsk1-u07-family-n03",
    "hsk1-u07-family-n04",
    "hsk1-u07-family-n05",
    "hsk1-u07-family-n06",
    "hsk1-u07-family-n07",
    "hsk1-u07-family-n08",
    "hsk1-u07-family-n09",
    "hsk1-u07-family-boss"
  ],
  "hsk1-u08-place": [
    "hsk1-u08-place-n01",
    "hsk1-u08-place-n02",
    "hsk1-u08-place-n03",
    "hsk1-u08-place-n04",
    "hsk1-u08-place-n05",
    "hsk1-u08-place-n06",
    "hsk1-u08-place-n07",
    "hsk1-u08-place-n08",
    "hsk1-u08-place-n09",
    "hsk1-u08-place-boss"
  ],
  "hsk1-u09-food": [
    "hsk1-u09-food-n01",
    "hsk1-u09-food-n02",
    "hsk1-u09-food-n03",
    "hsk1-u09-food-n04",
    "hsk1-u09-food-n05",
    "hsk1-u09-food-n06",
    "hsk1-u09-food-n07",
    "hsk1-u09-food-n08",
    "hsk1-u09-food-n09",
    "hsk1-u09-food-boss"
  ],
  "hsk1-u10-family": [
    "hsk1-u10-family-n01",
    "hsk1-u10-family-n02",
    "hsk1-u10-family-n03",
    "hsk1-u10-family-n04",
    "hsk1-u10-family-n05",
    "hsk1-u10-family-n06",
    "hsk1-u10-family-n07",
    "hsk1-u10-family-n08",
    "hsk1-u10-family-n09",
    "hsk1-u10-family-boss"
  ],
  "hsk1-u11-numbers": [
    "hsk1-u11-numbers-n01",
    "hsk1-u11-numbers-n02",
    "hsk1-u11-numbers-n03",
    "hsk1-u11-numbers-n04",
    "hsk1-u11-numbers-n05",
    "hsk1-u11-numbers-n06",
    "hsk1-u11-numbers-n07",
    "hsk1-u11-numbers-n08",
    "hsk1-u11-numbers-n09",
    "hsk1-u11-numbers-boss"
  ],
  "hsk1-u12-family": [
    "hsk1-u12-family-n01",
    "hsk1-u12-family-n02",
    "hsk1-u12-family-n03",
    "hsk1-u12-family-n04",
    "hsk1-u12-family-n05",
    "hsk1-u12-family-n06",
    "hsk1-u12-family-n07",
    "hsk1-u12-family-n08",
    "hsk1-u12-family-n09",
    "hsk1-u12-family-boss"
  ],
  "hsk1-u13-numbers": [
    "hsk1-u13-numbers-n01",
    "hsk1-u13-numbers-n02",
    "hsk1-u13-numbers-n03",
    "hsk1-u13-numbers-n04",
    "hsk1-u13-numbers-n05",
    "hsk1-u13-numbers-n06",
    "hsk1-u13-numbers-n07",
    "hsk1-u13-numbers-n08",
    "hsk1-u13-numbers-n09",
    "hsk1-u13-numbers-boss"
  ],
  "hsk1-u14-family": [
    "hsk1-u14-family-n01",
    "hsk1-u14-family-n02",
    "hsk1-u14-family-n03",
    "hsk1-u14-family-n04",
    "hsk1-u14-family-n05",
    "hsk1-u14-family-n06",
    "hsk1-u14-family-n07",
    "hsk1-u14-family-n08",
    "hsk1-u14-family-n09",
    "hsk1-u14-family-boss"
  ],
  "hsk1-u15-numbers": [
    "hsk1-u15-numbers-n01",
    "hsk1-u15-numbers-n02",
    "hsk1-u15-numbers-n03",
    "hsk1-u15-numbers-n04",
    "hsk1-u15-numbers-n05",
    "hsk1-u15-numbers-n06",
    "hsk1-u15-numbers-n07",
    "hsk1-u15-numbers-n08",
    "hsk1-u15-numbers-n09",
    "hsk1-u15-numbers-boss"
  ],
  "hsk1-u16-family": [
    "hsk1-u16-family-n01",
    "hsk1-u16-family-n02",
    "hsk1-u16-family-n03",
    "hsk1-u16-family-n04",
    "hsk1-u16-family-n05",
    "hsk1-u16-family-n06",
    "hsk1-u16-family-n07",
    "hsk1-u16-family-n08",
    "hsk1-u16-family-n09",
    "hsk1-u16-family-boss"
  ],
  "hsk1-u17-greetings": [
    "hsk1-u17-greetings-n01",
    "hsk1-u17-greetings-n02",
    "hsk1-u17-greetings-n03",
    "hsk1-u17-greetings-n04",
    "hsk1-u17-greetings-n05",
    "hsk1-u17-greetings-n06",
    "hsk1-u17-greetings-n07",
    "hsk1-u17-greetings-n08",
    "hsk1-u17-greetings-n09",
    "hsk1-u17-greetings-boss"
  ],
  "hsk1-u18-family": [
    "hsk1-u18-family-n01",
    "hsk1-u18-family-n02",
    "hsk1-u18-family-n03",
    "hsk1-u18-family-n04",
    "hsk1-u18-family-n05",
    "hsk1-u18-family-n06",
    "hsk1-u18-family-n07",
    "hsk1-u18-family-n08",
    "hsk1-u18-family-n09",
    "hsk1-u18-family-boss"
  ],
  "hsk1-u19-numbers": [
    "hsk1-u19-numbers-n01",
    "hsk1-u19-numbers-n02",
    "hsk1-u19-numbers-n03",
    "hsk1-u19-numbers-n04",
    "hsk1-u19-numbers-n05",
    "hsk1-u19-numbers-n06",
    "hsk1-u19-numbers-n07",
    "hsk1-u19-numbers-n08",
    "hsk1-u19-numbers-n09",
    "hsk1-u19-numbers-boss"
  ],
  "hsk1-u20-numbers": [
    "hsk1-u20-numbers-n01",
    "hsk1-u20-numbers-n02",
    "hsk1-u20-numbers-n03",
    "hsk1-u20-numbers-n04",
    "hsk1-u20-numbers-n05",
    "hsk1-u20-numbers-n06",
    "hsk1-u20-numbers-n07",
    "hsk1-u20-numbers-n08",
    "hsk1-u20-numbers-n09",
    "hsk1-u20-numbers-boss"
  ],
  "hsk1-u21-food": [
    "hsk1-u21-food-n01",
    "hsk1-u21-food-n02",
    "hsk1-u21-food-n03",
    "hsk1-u21-food-n04",
    "hsk1-u21-food-n05",
    "hsk1-u21-food-n06",
    "hsk1-u21-food-n07",
    "hsk1-u21-food-n08",
    "hsk1-u21-food-n09",
    "hsk1-u21-food-boss"
  ],
  "hsk1-u22-numbers": [
    "hsk1-u22-numbers-n01",
    "hsk1-u22-numbers-n02",
    "hsk1-u22-numbers-n03",
    "hsk1-u22-numbers-n04",
    "hsk1-u22-numbers-n05",
    "hsk1-u22-numbers-n06",
    "hsk1-u22-numbers-n07",
    "hsk1-u22-numbers-n08",
    "hsk1-u22-numbers-n09",
    "hsk1-u22-numbers-boss"
  ],
  "hsk1-u23-food": [
    "hsk1-u23-food-n01",
    "hsk1-u23-food-n02",
    "hsk1-u23-food-n03",
    "hsk1-u23-food-n04",
    "hsk1-u23-food-n05",
    "hsk1-u23-food-n06",
    "hsk1-u23-food-n07",
    "hsk1-u23-food-n08",
    "hsk1-u23-food-n09",
    "hsk1-u23-food-boss"
  ],
  "hsk1-u24-numbers": [
    "hsk1-u24-numbers-n01",
    "hsk1-u24-numbers-n02",
    "hsk1-u24-numbers-n03",
    "hsk1-u24-numbers-n04",
    "hsk1-u24-numbers-n05",
    "hsk1-u24-numbers-n06",
    "hsk1-u24-numbers-n07",
    "hsk1-u24-numbers-n08",
    "hsk1-u24-numbers-n09",
    "hsk1-u24-numbers-boss"
  ],
  "hsk1-u25-numbers": [
    "hsk1-u25-numbers-n01",
    "hsk1-u25-numbers-n02",
    "hsk1-u25-numbers-n03",
    "hsk1-u25-numbers-n04",
    "hsk1-u25-numbers-n05",
    "hsk1-u25-numbers-n06",
    "hsk1-u25-numbers-n07",
    "hsk1-u25-numbers-n08",
    "hsk1-u25-numbers-n09",
    "hsk1-u25-numbers-boss"
  ],
  "hsk1-u26-greetings": [
    "hsk1-u26-greetings-n01",
    "hsk1-u26-greetings-n02",
    "hsk1-u26-greetings-n03",
    "hsk1-u26-greetings-n04",
    "hsk1-u26-greetings-n05",
    "hsk1-u26-greetings-n06",
    "hsk1-u26-greetings-n07",
    "hsk1-u26-greetings-n08",
    "hsk1-u26-greetings-n09",
    "hsk1-u26-greetings-boss"
  ],
  "hsk1-u27-time": [
    "hsk1-u27-time-n01",
    "hsk1-u27-time-n02",
    "hsk1-u27-time-n03",
    "hsk1-u27-time-n04",
    "hsk1-u27-time-n05",
    "hsk1-u27-time-n06",
    "hsk1-u27-time-n07",
    "hsk1-u27-time-n08",
    "hsk1-u27-time-n09",
    "hsk1-u27-time-boss"
  ],
  "hsk1-u28-family": [
    "hsk1-u28-family-n01",
    "hsk1-u28-family-n02",
    "hsk1-u28-family-n03",
    "hsk1-u28-family-n04",
    "hsk1-u28-family-n05",
    "hsk1-u28-family-n06",
    "hsk1-u28-family-n07",
    "hsk1-u28-family-n08",
    "hsk1-u28-family-n09",
    "hsk1-u28-family-boss"
  ],
  "hsk1-u29-unit-29": [
    "hsk1-u29-unit-29-n01",
    "hsk1-u29-unit-29-n02",
    "hsk1-u29-unit-29-boss"
  ]
}

export const hsk1NodeRequires: Record<string, string[]> = {
  "hsk1-u01-numbers-n01": [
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
  "hsk1-u01-numbers-boss": [
    "hsk1-u01-numbers-vocab",
    "hsk1-u01-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u02-family-n01": [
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
  "hsk1-u02-family-boss": [
    "hsk1-u02-family-vocab",
    "hsk1-u02-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u03-family-n01": [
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
  "hsk1-u03-family-boss": [
    "hsk1-u03-family-vocab",
    "hsk1-u03-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u04-numbers-n01": [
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
  "hsk1-u04-numbers-boss": [
    "hsk1-u04-numbers-vocab",
    "hsk1-u04-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u05-numbers-n01": [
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
  "hsk1-u05-numbers-boss": [
    "hsk1-u05-numbers-vocab",
    "hsk1-u05-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u06-greetings-n01": [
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
  "hsk1-u06-greetings-boss": [
    "hsk1-u06-greetings-vocab",
    "hsk1-u06-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u07-family-n01": [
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
  "hsk1-u07-family-boss": [
    "hsk1-u07-family-vocab",
    "hsk1-u07-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u08-place-n01": [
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
  "hsk1-u08-place-boss": [
    "hsk1-u08-place-vocab",
    "hsk1-u08-place-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u09-food-n01": [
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
  "hsk1-u09-food-boss": [
    "hsk1-u09-food-vocab",
    "hsk1-u09-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u10-family-n01": [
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
  "hsk1-u10-family-boss": [
    "hsk1-u10-family-vocab",
    "hsk1-u10-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u11-numbers-n01": [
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
  "hsk1-u11-numbers-boss": [
    "hsk1-u11-numbers-vocab",
    "hsk1-u11-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u12-family-n01": [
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
  "hsk1-u12-family-boss": [
    "hsk1-u12-family-vocab",
    "hsk1-u12-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u13-numbers-n01": [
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
  "hsk1-u13-numbers-boss": [
    "hsk1-u13-numbers-vocab",
    "hsk1-u13-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u14-family-n01": [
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
  "hsk1-u14-family-boss": [
    "hsk1-u14-family-vocab",
    "hsk1-u14-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u15-numbers-n01": [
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
  "hsk1-u15-numbers-boss": [
    "hsk1-u15-numbers-vocab",
    "hsk1-u15-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u16-family-n01": [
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
  "hsk1-u16-family-boss": [
    "hsk1-u16-family-vocab",
    "hsk1-u16-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u17-greetings-n01": [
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
  "hsk1-u17-greetings-boss": [
    "hsk1-u17-greetings-vocab",
    "hsk1-u17-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u18-family-n01": [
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
  "hsk1-u18-family-boss": [
    "hsk1-u18-family-vocab",
    "hsk1-u18-family-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u19-numbers-n01": [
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
  "hsk1-u19-numbers-boss": [
    "hsk1-u19-numbers-vocab",
    "hsk1-u19-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u20-numbers-n01": [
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
  "hsk1-u20-numbers-boss": [
    "hsk1-u20-numbers-vocab",
    "hsk1-u20-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u21-food-n01": [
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
  "hsk1-u21-food-boss": [
    "hsk1-u21-food-vocab",
    "hsk1-u21-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u22-numbers-n01": [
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
  "hsk1-u22-numbers-boss": [
    "hsk1-u22-numbers-vocab",
    "hsk1-u22-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u23-food-n01": [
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
  "hsk1-u23-food-boss": [
    "hsk1-u23-food-vocab",
    "hsk1-u23-food-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u24-numbers-n01": [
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
  "hsk1-u24-numbers-boss": [
    "hsk1-u24-numbers-vocab",
    "hsk1-u24-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u25-numbers-n01": [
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
  "hsk1-u25-numbers-boss": [
    "hsk1-u25-numbers-vocab",
    "hsk1-u25-numbers-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u26-greetings-n01": [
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
  "hsk1-u26-greetings-boss": [
    "hsk1-u26-greetings-vocab",
    "hsk1-u26-greetings-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u27-time-n01": [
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
  "hsk1-u27-time-boss": [
    "hsk1-u27-time-vocab",
    "hsk1-u27-time-grammar",
    "hsk-pinyin-ready"
  ],
  "hsk1-u28-family-n01": [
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
