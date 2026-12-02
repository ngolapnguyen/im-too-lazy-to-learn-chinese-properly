export type SceneTheme = 'bamboo' | 'library' | 'mountain' | 'city' | 'menu'

const themes: Record<SceneTheme, { sky: string; back: string; front: string }> = {
  menu: {
    sky: 'linear-gradient(180deg, #1a2340 0%, #0c0f1f 70%)',
    back: '#243055',
    front: '#26805a33',
  },
  bamboo: {
    sky: 'linear-gradient(180deg, #1a2f3a 0%, #0c0f1f 80%)',
    back: '#1e3d32',
    front: '#2d5a48',
  },
  library: {
    sky: 'linear-gradient(180deg, #1a2340 0%, #12182a 100%)',
    back: '#2a2038',
    front: '#3d2f55',
  },
  mountain: {
    sky: 'linear-gradient(180deg, #243055 0%, #0c0f1f 60%)',
    back: '#1a2840',
    front: '#2f3d6b',
  },
  city: {
    sky: 'linear-gradient(180deg, #2a1a3a 0%, #12101f 70%)',
    back: '#3d2a55',
    front: '#5a4078',
  },
}

export function SceneBackground({ theme }: { theme: SceneTheme }) {
  const t = themes[theme]
  return (
    <div className="scene-bg" aria-hidden>
      <div className="absolute inset-0" style={{ background: t.sky }} />
      <div
        className="absolute bottom-0 left-0 right-0 h-[45%] opacity-60"
        style={{ background: t.back, clipPath: 'polygon(0 40%, 100% 20%, 100% 100%, 0 100%)' }}
      />
      <MotionLayers theme={theme} color={t.front} />
    </div>
  )
}

function MotionLayers({ theme, color }: { theme: SceneTheme; color: string }) {
  if (theme === 'bamboo' || theme === 'menu') {
    return (
      <>
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-[#3ecf8e]"
            style={{
              left: `${10 + i * 15}%`,
              top: `${5 + (i % 3) * 8}%`,
              animation: `leaf-drift ${8 + i}s linear infinite`,
              animationDelay: `${i * 1.2}s`,
              opacity: 0.5,
            }}
          />
        ))}
        <MotionMist color={color} />
      </>
    )
  }
  if (theme === 'library') {
    return (
      <>
        <div
          className="absolute bottom-[20%] left-[8%] w-3 h-5 rounded-sm"
          style={{ background: 'var(--lantern)', animation: 'lantern-flicker 2s infinite' }}
        />
        <div
          className="absolute bottom-[25%] right-[12%] w-3 h-5 rounded-sm"
          style={{ background: 'var(--lantern)', animation: 'lantern-flicker 2.4s infinite' }}
        />
        <MotionMist color={color} />
      </>
    )
  }
  return <MotionMist color={color} />
}

function MotionMist({ color }: { color: string }) {
  return (
    <div
      className="absolute bottom-0 left-0 right-0 h-24 opacity-30"
      style={{
        background: `repeating-linear-gradient(90deg, ${color} 0, transparent 80px)`,
        animation: 'mist-scroll 24s linear infinite',
      }}
    />
  )
}

export function themeForChapter(
  chapterId: string | null,
  fallback: SceneTheme = 'menu',
): SceneTheme {
  if (!chapterId) return fallback
  if (chapterId.includes('ch1')) return 'bamboo'
  if (chapterId.includes('ch2')) return 'city'
  return 'mountain'
}