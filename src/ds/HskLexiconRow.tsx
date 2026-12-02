import { VocabRow } from './VocabRow'

export function HskLexiconRow({
  hanzi,
  pinyin,
  meaningVi,
  hanViet,
  mnemonic,
  strokeHint,
}: {
  hanzi: string
  pinyin?: string
  meaningVi?: string
  hanViet?: string
  mnemonic?: string
  strokeHint?: string
}) {
  return (
    <div className="stack" style={{ gap: '0.65rem' }}>
      <VocabRow hanzi={hanzi} pinyin={pinyin ?? ''} rawPinyin={pinyin} meaningVi={meaningVi ?? ''} />
      {hanViet ? (
        <p className="t-small">
          <span className="muted">Hán-Việt:</span> <strong>{hanViet}</strong>
        </p>
      ) : null}
      {mnemonic ? (
        <p className="t-small faint" style={{ lineHeight: 1.45 }}>
          💡 {mnemonic}
        </p>
      ) : null}
      {strokeHint ? (
        <p className="t-small faint">
          <span className="muted">Nét:</span> {strokeHint}
        </p>
      ) : null}
    </div>
  )
}