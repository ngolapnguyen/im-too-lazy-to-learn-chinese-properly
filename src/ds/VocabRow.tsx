import { SpeakerButton } from './SpeakerButton'

export function VocabRow({
  hanzi,
  pinyin,
  rawPinyin,
  meaningVi,
  audioUrl,
  compact,
  className = '',
}: {
  hanzi: string
  pinyin: string
  rawPinyin?: string
  meaningVi?: string
  audioUrl?: string
  compact?: boolean
  className?: string
}) {
  return (
    <div
      className={`vocab-row ${compact ? 'vocab-row-compact' : ''} ${className}`.trim()}
      role="group"
      data-testid="vocab-row"
      aria-label={meaningVi ? `${hanzi}, ${meaningVi}` : hanzi}
    >
      <span className="vocab-hanzi hanzi t-hanzi-m" lang="zh-Hans">
        {hanzi}
      </span>
      <span className="vocab-pinyin t-pinyin">{pinyin}</span>
      {meaningVi ? <span className="vocab-meaning t-body muted">{meaningVi}</span> : null}
      <div className="vocab-spk">
        <SpeakerButton
          size={compact ? 'sm' : 'lg'}
          hanzi={hanzi}
          pinyin={pinyin}
          rawPinyin={rawPinyin}
          audioUrl={audioUrl}
          label={pinyin}
        />
      </div>
    </div>
  )
}