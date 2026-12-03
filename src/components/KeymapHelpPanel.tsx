import { KEYMAP_CATALOG } from '../lib/keymap/catalog'

export function KeymapHelpPanel({ filter }: { filter?: string }) {
  const rows = filter
    ? KEYMAP_CATALOG.filter((c) => c.id.includes(filter))
    : KEYMAP_CATALOG
  return (
    <div
      className="stack"
      style={{ gap: '1.25rem', maxWidth: '100%', overflowWrap: 'anywhere' }}
      data-testid="keymap-help"
    >
      {rows.map((ctx) => (
        <section key={ctx.id} className="panel inset stack" style={{ gap: '0.5rem' }}>
          <h3 className="t-h3" style={{ margin: 0 }}>
            {ctx.titleVi}
          </h3>
          <ul className="t-small" style={{ margin: 0, paddingLeft: '1.1rem', wordBreak: 'break-word' }}>
            {ctx.bindings.map((b) => (
              <li key={b.verb}>
                <kbd className="key inline">{b.keys.map((k) => (k === ' ' ? 'Space' : k)).join(', ')}</kbd> — {b.labelVi}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}