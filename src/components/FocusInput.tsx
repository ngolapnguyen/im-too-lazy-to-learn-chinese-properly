import { useEffect, useRef, forwardRef, useImperativeHandle } from 'react'

export const FocusInput = forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(function FocusInput(props, ref) {
  const innerRef = useRef<HTMLInputElement>(null)
  useImperativeHandle(ref, () => innerRef.current!)

  useEffect(() => {
    const el = innerRef.current
    if (!el) return
    el.focus()
    const lock = () => {
      if (document.activeElement !== el && !el.disabled) el.focus()
    }
    el.addEventListener('blur', lock)
    const id = window.setInterval(lock, 200)
    return () => {
      el.removeEventListener('blur', lock)
      window.clearInterval(id)
    }
  }, [])

  return (
    <input
      ref={innerRef}
      {...props}
      className={`game-input w-full bg-[#0d1117] border border-[var(--border)] px-4 py-3 text-lg ${props.className ?? ''}`}
      autoComplete="off"
      autoCapitalize="off"
      spellCheck={false}
    />
  )
})