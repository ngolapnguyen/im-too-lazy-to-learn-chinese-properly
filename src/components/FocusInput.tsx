import { useEffect, useRef, forwardRef, useImperativeHandle } from 'react'

export const FocusInput = forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & { focusLock?: boolean }
>(function FocusInput({ focusLock = false, ...props }, ref) {
  const innerRef = useRef<HTMLInputElement>(null)
  useImperativeHandle(ref, () => innerRef.current!)

  useEffect(() => {
    const el = innerRef.current
    if (!el || !focusLock) return

    const lock = () => {
      const active = document.activeElement
      if (active?.closest('[data-ui-chrome]')) return
      if (document.activeElement !== el && !el.disabled) el.focus()
    }
    el.focus()
    el.addEventListener('blur', lock)
    const id = window.setInterval(lock, 400)
    return () => {
      el.removeEventListener('blur', lock)
      window.clearInterval(id)
    }
  }, [focusLock])

  return (
    <input
      ref={innerRef}
      {...props}
      className={`rune-slot game-input w-full px-4 py-3 text-lg ${props.className ?? ''}`}
      autoComplete="off"
      autoCapitalize="off"
      spellCheck={false}
    />
  )
})