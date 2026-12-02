import { VocabRow } from '../../ds/VocabRow'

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
    <VocabRow
      hanzi={hanzi}
      pinyin={pinyin}
      rawPinyin={rawPinyin}
      audioUrl={audioUrl}
      meaningVi={meaningVi}
      compact={compact}
    />
  )
}