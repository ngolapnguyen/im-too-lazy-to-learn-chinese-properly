import { useId, useState, type ButtonHTMLAttributes } from 'react'
import { playNodeAudio } from '../../lib/audio'

type Props = {
  hanzi?: string
  pinyin?: string
  rawPinyin?: string
  audioUrl?: string
  label?: string
  /** aria prefix, e.g. Nghe */
  speakLabel?: string
  className?: string
  hotkeyHint?: string
} & Pick<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'>

export function SpeakButton({
  hanzi,
  pinyin,
  rawPinyin,
  audioUrl,
  label,
  speakLabel = 'Nghe',
  className = '',
  hotkeyHint,
  onClick,
}: Props) {
  const [playing, setPlaying] = useState(false)
  const id = useId()
  const aria =
    label ?? (hanzi && pinyin ? `${hanzi} ${pinyin}` : hanzi ?? pinyin ?? 'âm mẫu')

  const play = async () => {
    setPlaying(true)
    await playNodeAudio({ audioUrl, hanzi, pinyin, rawPinyin, label })
    setPlaying(false)
  }

  return (
    <button
      type="button"
      data-ui-chrome=""
      id={id}
      className={`speak-btn ${playing ? 'speak-btn-playing' : ''} ${className}`}
      aria-label={`${speakLabel}: ${aria}`}
      title={hotkeyHint ? `${speakLabel} (${hotkeyHint})` : speakLabel}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) void play()
      }}
    >
      <span className="speak-btn-icon" aria-hidden>
        {playing ? '◉' : '🔊'}
      </span>
      <span className="sr-only">{speakLabel}</span>
    </button>
  )
}