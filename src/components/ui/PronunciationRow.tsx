import { SpeakButton } from './SpeakButton'

export function PronunciationRow({
  hanzi,
  pinyin,
  rawPinyin,
  audioUrl,
  meaningVi,
  compact,
}: {
  hanzi: string
  pinyin: string
  rawPinyin?: string
  audioUrl?: string
  meaningVi?: string
  compact?: boolean
}) {
  return (
    <div
      className={`pronunciation-row ${compact ? 'pronunciation-row-compact' : ''}`}
      role="group"
      aria-label={meaningVi ? `${hanzi}, ${meaningVi}` : hanzi}
    >
      <span className="font-hanzi text-xl" lang="zh-Hans">
        {hanzi}
      </span>
      <span className="font-pinyin text-base">{pinyin}</span>
      {meaningVi ? <span className="font-body text-sm text-[var(--mist)]">{meaningVi}</span> : null}
      <SpeakButton
        hanzi={hanzi}
        pinyin={pinyin}
        rawPinyin={rawPinyin}
        audioUrl={audioUrl}
        speakLabel="Nghe"
        hotkeyHint="R"
      />
    </div>
  )
}