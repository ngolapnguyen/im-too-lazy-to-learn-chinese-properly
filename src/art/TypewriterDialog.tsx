import { useEffect, useState } from 'react'
import { TeacherSprite } from './sprites/TeacherSprite'
import { shouldReduceMotion } from '../lib/motion'

export function TypewriterDialog({
  slideTitle,
  npcLine,
  body,
}: {
  slideTitle: string
  npcLine?: string
  body: string
}) {
  const [shown, setShown] = useState('')
  const reduce = shouldReduceMotion()

  useEffect(() => {
    if (reduce) {
      setShown(body)
      return
    }
    setShown('')
    let i = 0
    const id = window.setInterval(() => {
      i += 1
      setShown(body.slice(0, i))
      if (i >= body.length) window.clearInterval(id)
    }, 14)
    return () => window.clearInterval(id)
  }, [body, reduce])

  return (
    <div
      className="teacher-dialog p-4 flex gap-4 items-start"
      role="region"
      aria-label="Sư phụ giảng"
    >
      <TeacherSprite />
      <div className="flex-1 min-w-0">
        <h2 className="text-[var(--gold)] text-base mb-1 font-ui">{slideTitle}</h2>
        {npcLine ? (
          <p className="font-ui text-xs text-[var(--jade)] mb-2 uppercase tracking-wide">{npcLine}</p>
        ) : null}
        <MotionBody shown={shown} reduce={reduce} />
      </div>
    </div>
  )
}

function MotionBody({ shown, reduce }: { shown: string; reduce: boolean }) {
  return (
    <div className={`prose-lesson ${reduce ? '' : 'typewriter-cursor'}`} style={{ color: 'var(--t-1)' }}>
      {shown}
    </div>
  )
}