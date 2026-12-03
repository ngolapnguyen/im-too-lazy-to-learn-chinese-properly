import { VocabRow } from './VocabRow'
import { StrokeOrder } from '../components/StrokeOrder'
import { hasHanziStrokes } from '../lib/hanziStrokesData'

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
      {[...hanzi].length === 1 && hasHanziStrokes(hanzi) ? (
        <StrokeOrder hanzi={hanzi} compact fitLesson className="stroke-order--radical-inline" />
      ) : null}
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