export type BossState = 'idle' | 'hit' | 'attack' | 'defeat'

const variants = {
  beast: { body: '#5c1a6e', eye: '#e03a2f', horn: '#e8b84a' },
  master: { body: '#2f3d6b', eye: '#e03a2f', horn: '#f2e4c8' },
} as const

export function BossArenaSprite({
  state = 'idle',
  variant = 'beast',
}: {
  state?: BossState
  variant?: 'beast' | 'master'
}) {
  const c = variants[variant]
  const bob =
    state === 'defeat'
      ? 'boss-defeat'
      : state === 'idle' || state === 'hit'
        ? 'boss-idle'
        : state === 'attack'
          ? 'boss-attack'
          : ''
  const opacity = state === 'defeat' ? 0.4 : 1

  return (
    <div className={`relative ${bob}`} style={{ opacity }}>
      <svg width="96" height="72" viewBox="0 0 96 72" aria-hidden>
        <rect x="12" y="20" width="72" height="44" fill={c.body} stroke="#e8b84a" strokeWidth="3" />
        <rect x="20" y="28" width="14" height="14" fill={c.eye} className={state === 'hit' ? 'flash-error' : ''} />
        <rect x="62" y="28" width="14" height="14" fill={c.eye} />
        <rect x="28" y="52" width="40" height="8" fill="#0c0f1f" stroke="#e8b84a" strokeWidth="2" />
        <rect x="40" y="4" width="16" height="20" fill={c.horn} />
        {state === 'attack' ? (
          <rect x="78" y="32" width="16" height="8" fill="#e03a2f" />
        ) : null}
      </svg>
    </div>
  )
}