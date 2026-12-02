const SHAPES: Record<number, string> = {
  1: '●',
  2: '■',
  3: '◆',
  4: '▼',
  5: '○',
}

export function ToneGlyph({ tone, colors = true }: { tone: 1 | 2 | 3 | 4 | 5; colors?: boolean }) {
  const toneVar = `--tone-${tone}`
  return (
    <span
      className="tone-glyph"
      aria-hidden
      style={colors ? { color: `var(${toneVar})` } : undefined}
      title={`Thanh ${tone}`}
    >
      {SHAPES[tone]}
    </span>
  )
}