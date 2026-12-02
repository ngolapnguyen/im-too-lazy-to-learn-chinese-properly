type Pose = 'idle' | 'hit' | 'celebrate'

export function DiscipleSprite({ pose = 'idle' }: { pose?: Pose }) {
  const offset = pose === 'hit' ? { x: 4, filter: 'hue-rotate(-20deg)' } : pose === 'celebrate' ? { y: -4 } : {}
  return (
    <svg
      width="48"
      height="56"
      viewBox="0 0 48 56"
      className={`disciple-sprite ${pose}`}
      style={{ transform: `translate(${offset.x ?? 0}px, ${offset.y ?? 0}px)` }}
      aria-hidden
    >
      <rect x="18" y="8" width="12" height="10" fill="#f2e4c8" />
      <rect x="16" y="6" width="16" height="4" fill="#1a2340" />
      <rect x="14" y="18" width="20" height="22" fill="#243055" />
      <rect x="20" y="22" width="8" height="6" fill="#e8b84a" />
      <rect x="10" y="20" width="6" height="16" fill="#243055" />
      <rect x="32" y="20" width="6" height="16" fill="#243055" />
      <rect x="16" y="40" width="8" height="12" fill="#1a2340" />
      <rect x="24" y="40" width="8" height="12" fill="#1a2340" />
      {pose === 'celebrate' ? (
        <rect x="6" y="12" width="6" height="6" fill="#3ecf8e" />
      ) : null}
    </svg>
  )
}