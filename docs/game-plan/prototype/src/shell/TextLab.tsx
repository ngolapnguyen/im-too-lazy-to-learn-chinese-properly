import { useEffect, useRef } from 'react'
import { TEXT_LAB_LINES } from '../game/textLabLines'
import { FONT } from '../game/phaser/fonts'

/** Left: DOM text. Right: identical strings as Phaser Text. Used for the crispness screenshots. */
export function TextLab() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let destroy: (() => void) | undefined
    ;(async () => {
      const [{ mountGame }, { loadGameFonts }] = await Promise.all([import('../game/phaser/mount'), import('../game/phaser/fonts')])
      await loadGameFonts('一二三四五六七八九十零两百')
      if (!ref.current) return
      destroy = mountGame(ref.current, { kind: 'textlab' }).destroy
    })()
    return () => destroy?.()
  }, [])
  return (
    <div className="lab">
      <div className="dom">
        {TEXT_LAB_LINES.map((l, i) => (
          <div key={i} style={{ fontFamily: FONT[l.font], fontSize: l.size }}>
            {l.text}
          </div>
        ))}
      </div>
      <div ref={ref} className="canvas-host" data-testid="lab-canvas" />
    </div>
  )
}
