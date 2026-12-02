/** Radical composition diagram — DS hanzi tiles (not legacy academy SVG tokens). */
function HanziDiagramTile({
  hanzi,
  label,
  variant,
}: {
  hanzi: string
  label: string
  variant: 'part' | 'result'
}) {
  return (
    <div
      className={`hanzi-diagram-tile ${variant === 'result' ? 'is-result' : ''}`}
      data-testid="hanzi-diagram-tile"
      data-variant={variant}
    >
      <span className="hz" lang="zh-Hans">
        {hanzi}
      </span>
      <span className="lbl">{label}</span>
    </div>
  )
}

export function RadicalComposition({
  left,
  right,
  result,
  caption,
}: {
  left: { hanzi: string; label: string }
  right: { hanzi: string; label: string }
  result: { hanzi: string; pinyin?: string; label: string }
  caption?: string
}) {
  return (
    <figure className="radical-diagram" data-testid="radical-diagram" aria-label={caption}>
      <div className="radical-diagram__eq" role="group" aria-label="Ghép bộ thủ">
        <HanziDiagramTile hanzi={left.hanzi} label={left.label} variant="part" />
        <span className="radical-diagram__op px t-h2" aria-hidden>
          +
        </span>
        <HanziDiagramTile hanzi={right.hanzi} label={right.label} variant="part" />
        <span className="radical-diagram__op px t-h2" aria-hidden>
          =
        </span>
        <HanziDiagramTile hanzi={result.hanzi} label={result.label} variant="result" />
      </div>
      {caption ? <figcaption className="t-small muted mt-2">{caption}</figcaption> : null}
    </figure>
  )
}