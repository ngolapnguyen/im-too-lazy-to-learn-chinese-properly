import type { ReactNode } from 'react'
import { SceneBackground, type SceneTheme } from '../../art/SceneBackground'

export function AcademyShell({ theme, children }: { theme: SceneTheme; children: ReactNode }) {
  return (
    <div className="academy-shell min-h-full flex flex-col">
      <SceneBackground theme={theme} />
      <div className="scene-content relative z-10 flex flex-col min-h-full flex-1">{children}</div>
    </div>
  )
}