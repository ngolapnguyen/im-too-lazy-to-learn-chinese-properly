export function Hearts({ current, max, label = 'Máu' }: { current: number; max: number; label?: string }) {
  return (
    <div className="hearts" role="img" aria-label={`${label}: ${current} trên ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <span
          key={i}
          className={`heart ${i < current ? 'full' : 'lost'}`}
          aria-hidden
          style={
            i < current
              ? { background: 'var(--red)', boxShadow: 'inset 0 -3px 0 #8C2A17', border: '2px solid #FFB09F' }
              : {
                  background: 'transparent',
                  border: '2px dashed var(--line)',
                  boxShadow: 'none',
                }
          }
        />
      ))}
      <span className="mono" style={{ marginLeft: '0.35rem', fontWeight: 700 }}>
        {current}/{max}
      </span>
    </div>
  )
}