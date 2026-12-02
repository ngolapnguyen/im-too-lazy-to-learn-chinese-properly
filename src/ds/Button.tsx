import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'gold' | 'ghost' | 'danger'

export function DsButton({
  variant = 'secondary',
  children,
  keyHint,
  className = '',
  active,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  keyHint?: string
  active?: boolean
  children: ReactNode
}) {
  const v = variant === 'primary' ? '' : variant
  return (
    <button
      type="button"
      className={`btn ${v} ${active ? 'is-active' : ''} ${className}`.trim()}
      {...rest}
    >
      {children}
      {keyHint ? <span className="kbd-in">{keyHint}</span> : null}
    </button>
  )
}