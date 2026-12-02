import { useState } from 'react'
import { IconSpeaker, IconSpeakerOff } from './icons'
import { playNodeAudio, playOptionAudio } from '../lib/audio'
import { useSettingsStore } from '../store/settingsStore'

export function SpeakerButton({
  size = 'sm',
  locked = false,
  label,
  audioUrl,
  hanzi,
  pinyin,
  rawPinyin,
  slow = false,
  className = '',
}: {
  size?: 'sm' | 'lg' | 'xl'
  locked?: boolean
  label?: string
  audioUrl?: string
  hanzi?: string
  pinyin?: string
  rawPinyin?: string
  slow?: boolean
  className?: string
}) {
  const [playing, setPlaying] = useState(false)
  const voiceRate = useSettingsStore((s) => s.voiceRate)
  const aria = label ? `Nghe ${label}` : 'Nghe'

  const play = async (isSlow: boolean) => {
    if (locked) return
    setPlaying(true)
    const rate = isSlow ? Math.min(0.75, voiceRate * 0.75) : voiceRate
    try {
      if (label && !hanzi && !pinyin) {
        await playOptionAudio(audioUrl, label, { playbackRate: rate })
      } else {
        await playNodeAudio({
          audioUrl,
          hanzi,
          pinyin,
          rawPinyin,
          label,
          playbackRate: rate,
        })
      }
    } finally {
      setPlaying(false)
    }
  }

  const sizeCls = size === 'lg' ? 'lg' : size === 'xl' ? 'xl' : 'sm'

  return (
    <button
      type="button"
      className={`spk ${sizeCls} ${playing ? 'playing' : ''} ${locked ? 'locked' : ''} ${className}`}
      aria-label={aria}
      disabled={locked}
      aria-disabled={locked}
      onClick={(e) => {
        void play(e.shiftKey || slow)
      }}
      data-ui-chrome
    >
      {locked ? <IconSpeakerOff /> : <IconSpeaker />}
    </button>
  )
}