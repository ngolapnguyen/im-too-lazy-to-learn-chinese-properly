import { useEffect } from 'react'

/** Hide cursor after idle only on the gameplay root — never on chrome/buttons. */
export function useGameplayCursor(active: boolean, rootRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current
    if (!active || !root) {
      root?.classList.remove('gameplay-cursor-hidden')
      return
    }

    let idleTimer: number | undefined
    const hide = () => root.classList.add('gameplay-cursor-hidden')
    const show = () => {
      root.classList.remove('gameplay-cursor-hidden')
      if (idleTimer !== undefined) window.clearTimeout(idleTimer)
      idleTimer = window.setTimeout(hide, 2800)
    }

    const onMove = (e: MouseEvent) => {
      if ((e.target as HTMLElement | null)?.closest('[data-ui-chrome]')) {
        root.classList.remove('gameplay-cursor-hidden')
        return
      }
      show()
    }

    hide()
    root.addEventListener('mousemove', onMove)
    return () => {
      root.removeEventListener('mousemove', onMove)
      if (idleTimer !== undefined) window.clearTimeout(idleTimer)
      root.classList.remove('gameplay-cursor-hidden')
    }
  }, [active, rootRef])
}