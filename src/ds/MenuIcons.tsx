const stroke = {
  fill: 'none' as const,
  stroke: 'currentColor',
  strokeWidth: 3,
  strokeLinecap: 'square' as const,
  strokeLinejoin: 'miter' as const,
}

export function MenuIcon({ name, className = 'mi-ico' }: { name: string; className?: string }) {
  const props = { className, viewBox: '0 0 24 24', width: 24, height: 24, ...stroke, 'aria-hidden': true as const }
  switch (name) {
    case 'play':
      return (
        <svg {...props}>
          <path d="M7 4v16l13-8z" fill="currentColor" strokeWidth={2} />
        </svg>
      )
    case 'sword':
      return (
        <svg {...props}>
          <path d="M5 19L18 6M14 4h6v6M5 19l-2 2M7 15l4 4" />
        </svg>
      )
    case 'redo':
      return (
        <svg {...props}>
          <path d="M20 12a8 8 0 11-3-6M20 4v6h-6" />
        </svg>
      )
    case 'gear':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3" />
        </svg>
      )
    case 'keyboard':
      return (
        <svg {...props}>
          <rect x="2" y="6" width="20" height="12" strokeWidth={2.5} />
          <path d="M6 10h2M11 10h2M16 10h2M7 14h10" strokeWidth={2.5} />
        </svg>
      )
    case 'book':
      return (
        <svg {...props}>
          <path d="M4 5h7v15H4zM13 5h7v15h-7z" strokeWidth={2.5} />
        </svg>
      )
    case 'map':
      return (
        <svg {...props}>
          <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" strokeWidth={2.5} />
          <path d="M9 4v14M15 6v14" strokeWidth={2} />
        </svg>
      )
    case 'pause':
      return (
        <svg {...props}>
          <path d="M7 4v16M17 4v16" strokeWidth={5} />
        </svg>
      )
    case 'timer':
      return (
        <svg {...props} width={14} height={14}>
          <circle cx="12" cy="13" r="8" strokeWidth={2.5} />
          <path d="M12 8v5l3 2M9 2h6" strokeWidth={2.5} />
        </svg>
      )
    default:
      return null
  }
}