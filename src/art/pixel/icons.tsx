import type { ReactNode, SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

const strokeIcon = {
  fill: 'none' as const,
  stroke: 'currentColor',
  strokeWidth: 3,
  strokeLinecap: 'square' as const,
  strokeLinejoin: 'miter' as const,
}

function PixelIconFrame({ className, size = 24, children, ...rest }: IconProps & { children: ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden
      {...strokeIcon}
      {...rest}
    >
      {children}
    </svg>
  )
}

export function PixelIconSpeaker({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" strokeWidth={2} />
      <path className="wave" d="M16 9v6M20 6v12" />
    </PixelIconFrame>
  )
}

export function PixelIconSpeakerOff({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" strokeWidth={2} />
      <path d="M16 9l5 6M21 9l-5 6" strokeWidth={2.5} />
    </PixelIconFrame>
  )
}

export function PixelIconCheck({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M4 13l6 6L21 6" strokeWidth={4} />
    </PixelIconFrame>
  )
}

export function PixelIconX({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M5 5l14 14M19 5L5 19" strokeWidth={4} />
    </PixelIconFrame>
  )
}

export function PixelIconLock({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <rect x={5} y={11} width={14} height={10} fill="currentColor" strokeWidth={2} />
      <path d="M8 11V8a4 4 0 018 0v3" strokeWidth={3} />
    </PixelIconFrame>
  )
}

export function PixelIconPlay({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M7 4v16l13-8z" fill="currentColor" strokeWidth={2} />
    </PixelIconFrame>
  )
}

export function PixelIconPause({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M7 4v16M17 4v16" strokeWidth={5} />
    </PixelIconFrame>
  )
}

export function PixelIconMic({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <rect x={9} y={3} width={6} height={11} fill="currentColor" strokeWidth={2} />
      <path d="M5 11v2a7 7 0 0014 0v-2M12 20v2" strokeWidth={3} />
    </PixelIconFrame>
  )
}

export function PixelIconGear({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <circle cx={12} cy={12} r={4} strokeWidth={3} />
      <path
        d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"
        strokeWidth={3}
      />
    </PixelIconFrame>
  )
}

export function PixelIconArrow({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M4 12h15M13 6l6 6-6 6" strokeWidth={3} />
    </PixelIconFrame>
  )
}

export function PixelIconBack({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M20 12H5M11 6l-6 6 6 6" strokeWidth={3} />
    </PixelIconFrame>
  )
}

export function PixelIconMap({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" strokeWidth={2.5} />
      <path d="M9 4v14M15 6v14" strokeWidth={2} />
    </PixelIconFrame>
  )
}

export function PixelIconBook({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M4 5h7v15H4zM13 5h7v15h-7z" strokeWidth={2.5} />
    </PixelIconFrame>
  )
}

export function PixelIconSword({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M5 19L18 6M14 4h6v6M5 19l-2 2M7 15l4 4" strokeWidth={3} />
    </PixelIconFrame>
  )
}

export function PixelIconEar({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M7 10a5 5 0 0110 0c0 4-4 4-4 8a3 3 0 01-5 1" strokeWidth={3} />
    </PixelIconFrame>
  )
}

export function PixelIconKeyboard({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <rect x={2} y={6} width={20} height={12} strokeWidth={2.5} />
      <path d="M6 10h2M11 10h2M16 10h2M7 14h10" strokeWidth={2.5} />
    </PixelIconFrame>
  )
}

export function PixelIconPuzzle({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M4 8h5a3 3 0 116 0h5v5a3 3 0 100 6v1H4z" strokeWidth={2.5} />
    </PixelIconFrame>
  )
}

export function PixelIconEye({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M2 12c4-7 16-7 20 0-4 7-16 7-20 0z" strokeWidth={2.5} />
      <rect x={10} y={10} width={4} height={4} fill="currentColor" strokeWidth={1} />
    </PixelIconFrame>
  )
}

export function PixelIconBug({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <rect x={7} y={8} width={10} height={12} fill="currentColor" strokeWidth={2} />
      <path d="M9 8V5l-2-2M15 8V5l2-2M3 12h4M17 12h4M3 18h4M17 18h4" strokeWidth={2.5} />
    </PixelIconFrame>
  )
}

export function PixelIconReorder({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M3 7h12M11 3l4 4-4 4M21 17H9M13 13l-4 4 4 4" strokeWidth={2.5} />
    </PixelIconFrame>
  )
}

export function PixelIconCloze({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M3 17h5M16 17h5M9 17h6" strokeWidth={3} strokeDasharray="2 2" />
      <path d="M4 8h16" strokeWidth={3} />
    </PixelIconFrame>
  )
}

export function PixelIconSkull({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M5 12a7 7 0 0114 0v5h-3v3H8v-3H5z" fill="currentColor" strokeWidth={2} />
      <rect x={8} y={11} width={3} height={3} fill="#15101F" stroke="none" />
      <rect x={13} y={11} width={3} height={3} fill="#15101F" stroke="none" />
    </PixelIconFrame>
  )
}

export function PixelIconHome({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M3 12L12 4l9 8M6 10v10h12V10" strokeWidth={2.5} />
    </PixelIconFrame>
  )
}

export function PixelIconRedo({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M20 12a8 8 0 11-3-6M20 4v6h-6" strokeWidth={3} />
    </PixelIconFrame>
  )
}

export function PixelIconFlag({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M6 21V3M6 4h12l-3 4 3 4H6" strokeWidth={2.5} />
    </PixelIconFrame>
  )
}

export function PixelIconWarn({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M12 3L2 21h20z" strokeWidth={2.5} />
      <path d="M12 10v5M12 18v1" strokeWidth={3} />
    </PixelIconFrame>
  )
}

export function PixelIconInfo({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <circle cx={12} cy={12} r={9} strokeWidth={2.5} />
      <path d="M12 11v6M12 7v1" strokeWidth={3} />
    </PixelIconFrame>
  )
}

export function PixelIconTimer({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <circle cx={12} cy={13} r={8} strokeWidth={2.5} />
      <path d="M12 8v5l3 2M9 2h6" strokeWidth={2.5} />
    </PixelIconFrame>
  )
}

export function PixelIconChev({ className, size }: IconProps) {
  return (
    <PixelIconFrame className={className} size={size}>
      <path d="M9 5l7 7-7 7" strokeWidth={3} />
    </PixelIconFrame>
  )
}

export type PixelIconName =
  | 'speaker'
  | 'speaker-off'
  | 'check'
  | 'x'
  | 'lock'
  | 'play'
  | 'pause'
  | 'mic'
  | 'gear'
  | 'arrow'
  | 'back'
  | 'map'
  | 'book'
  | 'sword'
  | 'ear'
  | 'keyboard'
  | 'puzzle'
  | 'eye'
  | 'bug'
  | 'reorder'
  | 'cloze'
  | 'skull'
  | 'home'
  | 'redo'
  | 'flag'
  | 'warn'
  | 'info'
  | 'timer'
  | 'chev'

const ICON_MAP = {
  speaker: PixelIconSpeaker,
  'speaker-off': PixelIconSpeakerOff,
  check: PixelIconCheck,
  x: PixelIconX,
  lock: PixelIconLock,
  play: PixelIconPlay,
  pause: PixelIconPause,
  mic: PixelIconMic,
  gear: PixelIconGear,
  arrow: PixelIconArrow,
  back: PixelIconBack,
  map: PixelIconMap,
  book: PixelIconBook,
  sword: PixelIconSword,
  ear: PixelIconEar,
  keyboard: PixelIconKeyboard,
  puzzle: PixelIconPuzzle,
  eye: PixelIconEye,
  bug: PixelIconBug,
  reorder: PixelIconReorder,
  cloze: PixelIconCloze,
  skull: PixelIconSkull,
  home: PixelIconHome,
  redo: PixelIconRedo,
  flag: PixelIconFlag,
  warn: PixelIconWarn,
  info: PixelIconInfo,
  timer: PixelIconTimer,
  chev: PixelIconChev,
} as const

export function PixelIcon({ name, ...props }: IconProps & { name: PixelIconName }) {
  const Comp = ICON_MAP[name]
  return <Comp {...props} />
}