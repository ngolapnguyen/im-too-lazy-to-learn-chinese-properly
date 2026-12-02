/** SVG ghép bộ thủ — thay ASCII */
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
    <figure className="radical-diagram my-4" aria-label={caption}>
      <svg viewBox="0 0 280 100" width="100%" className="max-w-sm" role="img">
        <rect x={4} y={4} width={72} height={72} fill="var(--indigo-mid)" stroke="var(--gold)" strokeWidth={3} />
        <text x={40} y={52} textAnchor="middle" className="font-hanzi" fontSize={36} fill="var(--paper)">
          {left.hanzi}
        </text>
        <text x={40} y={88} textAnchor="middle" fontSize={10} fill="var(--mist)">
          {left.label}
        </text>
        <text x={108} y={48} fontSize={24} fill="var(--gold)">
          +
        </text>
        <rect x={124} y={4} width={72} height={72} fill="var(--indigo-mid)" stroke="var(--gold)" strokeWidth={3} />
        <text x={160} y={52} textAnchor="middle" className="font-hanzi" fontSize={36} fill="var(--paper)">
          {right.hanzi}
        </text>
        <text x={160} y={88} textAnchor="middle" fontSize={10} fill="var(--mist)">
          {right.label}
        </text>
        <text x={208} y={48} fontSize={24} fill="var(--gold)">
          =
        </text>
        <rect x={220} y={4} width={56} height={72} fill="var(--jade-dim)" stroke="var(--jade)" strokeWidth={3} />
        <text x={248} y={52} textAnchor="middle" className="font-hanzi" fontSize={32} fill="var(--ink)">
          {result.hanzi}
        </text>
        <text x={248} y={88} textAnchor="middle" fontSize={10} fill="var(--mist)">
          {result.label}
        </text>
      </svg>
      {caption ? <figcaption className="font-body text-sm mt-1">{caption}</figcaption> : null}
    </figure>
  )
}