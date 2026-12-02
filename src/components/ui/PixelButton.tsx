import type { ButtonHTMLAttributes } from 'react'
import { sfxMenuMove } from '../../lib/sfx'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean
  variant?: 'default' | 'accent' | 'danger'
}

export function PixelButton({
  active,
  variant = 'default',
  className = '',
  onClick,
  children,
  ...rest
}: Props) {
  const variantClass =
    variant === 'accent'
      ? 'border-[var(--pixel-accent)]'
      : variant === 'danger'
        ? 'border-[var(--pixel-danger)]'
        : ''
  return (
    <button
      type="button"
      data-ui-chrome=""
      className={`pixel-plaque chrome-btn ${active ? 'pixel-plaque-active' : ''} ${variantClass} ${className}`}
      onClick={(e) => {
        sfxMenuMove()
        onClick?.(e)
      }}
      {...rest}
    >
      {children}
    </button>
  )
}