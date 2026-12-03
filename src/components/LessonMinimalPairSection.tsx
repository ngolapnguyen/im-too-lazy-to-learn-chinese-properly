import { useState } from 'react'
import { AnswerGrid } from '../ds/AnswerGrid'
import { AnswerRow } from '../ds/AnswerRow'
import { SpeakerButton } from '../ds/SpeakerButton'
import { playOptionAudio } from '../lib/audio'
import { sfxSuccess, sfxError } from '../lib/sfx'
import { useSettingsStore } from '../store/settingsStore'
import { toneFromPinyin, toneSubText } from '../lib/toneVi'
import type { LessonMinimalPairDrill } from '../data/lessons'

export function LessonMinimalPairSection({ drills }: { drills: LessonMinimalPairDrill[] }) {
  const keyStyle = useSettingsStore((s) => s.keyStyle)
  const toneColors = useSettingsStore((s) => s.toneColors)
  const [revealed, setRevealed] = useState<Record<string, boolean>>({})

  const tryPick = async (drill: LessonMinimalPairDrill, binding: string) => {
    const opt = drill.options.find((o) => o.keyBinding === binding)
    if (!opt) return
    if (opt.isCorrect) {
      sfxSuccess()
      setRevealed((r) => ({ ...r, [drill.id]: true }))
    } else {
      sfxError()
      await playOptionAudio(opt.audioUrl, opt.label)
    }
  }

  return (
    <div className="stack lesson-minimal-pairs-compact" style={{ gap: '0.5rem' }} data-testid="lesson-minimal-pairs">
      {drills.map((drill) => (
        <div key={drill.id} className="panel inset stack" style={{ gap: '0.35rem' }}>
          {drill.title ? <h4 className="t-h3 lesson-minimal-pairs-compact__title">{drill.title}</h4> : null}
          <div className="row lesson-minimal-pairs-compact__prompt" style={{ flexWrap: 'wrap', gap: '0.35rem' }}>
            <SpeakerButton
              size="sm"
              hanzi={drill.prompt.hanzi}
              pinyin={drill.prompt.pinyin}
              rawPinyin={drill.prompt.rawPinyin}
              audioUrl={drill.prompt.audioUrl}
              label={drill.prompt.pinyin}
            />
            <span className="t-small muted">
              {drill.prompt.hanzi} · {drill.prompt.meaningVi ?? ''}
            </span>
          </div>
          <AnswerGrid variant="grid2">
            {drill.options.map((o) => {
              const tone = toneFromPinyin(o.label)
              const showHint = revealed[drill.id]
              return (
                <AnswerRow
                  key={o.keyBinding}
                  binding={o.keyBinding}
                  keyStyle={keyStyle}
                  state={showHint && o.isCorrect ? 'correct' : 'default'}
                  mainText={o.hanzi ?? o.label}
                  pinyinText={o.hanzi ? o.label : undefined}
                  subText={o.meaningVi ?? toneSubText(o.label)}
                  tone={toneColors ? tone : undefined}
                  hanzi={!!o.hanzi}
                  onSelect={() => void tryPick(drill, o.keyBinding)}
                  speaker={{
                    label: o.label,
                    audioUrl: o.audioUrl,
                    locked: false,
                  }}
                />
              )
            })}
          </AnswerGrid>
          {revealed[drill.id] ? (
            <p className="t-small" style={{ color: 'var(--jade)' }}>
              {drill.feedbackVi ?? 'Đúng — nghe lại đáp án rồi vào ải tương tự.'}
            </p>
          ) : (
            <p className="t-small faint">
              Chọn phím 1–4{keyStyle === 'hjkl' || keyStyle === 'both' ? ' (hoặc H/J/K/L nếu bật trong Cài đặt)' : ''}{' '}
              — không trừ HP.
            </p>
          )}
        </div>
      ))}
    </div>
  )
}