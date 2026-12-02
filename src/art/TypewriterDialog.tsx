import { useEffect, useState } from 'react'
import { TeacherSprite } from './sprites/TeacherSprite'

export function TypewriterDialog({ title, text, onComplete }: { title: string; text: string; onComplete?: () => void }) {
  const [shown, setShown] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    setShown('')
    setDone(false)
    let i = 0
    const id = window.setInterval(() => {
      i += 1
      setShown(text.slice(0, i))
      if (i >= text.length) {
        window.clearInterval(id)
        setDone(true)
        onComplete?.()
      }
    }, 18)
    return () => window.clearInterval(id)
  }, [text, onComplete])

  return (
    <div className="teacher-dialog p-4 flex gap-4 items-start font-body">
      <TeacherSprite />
      <div className="flex-1 min-w-0">
        <p className="text-[var(--gold)] text-sm mb-2 font-ui uppercase tracking-wide">{title}</p>
        <p className={`text-sm leading-relaxed text-[var(--paper)] ${done ? '' : 'typewriter-cursor'}`}>{shown}</p>
      </div>
    </div>
  )
}