import { useEffect, useRef } from 'react'
import type { PuzzleNode } from '../types/game'
import { playNodeAudio, preloadNodePrompt } from '../lib/audio'
import { useGameStore } from '../store/gameStore'
import { useSettingsStore } from '../store/settingsStore'

/**
 * Preload prompt audio, then start the puzzle timer (no countdown during load).
 */
export function useNodeAudioGate(node: PuzzleNode | null, paused: boolean, nodeResolved: boolean) {
  const startTimer = useGameStore((s) => s.startTimer)
  const clearTimer = useGameStore((s) => s.clearTimer)
  const autoReplay = useSettingsStore((s) => s.autoReplayAudio)
  const gateRef = useRef(0)

  useEffect(() => {
    if (!node || paused || nodeResolved) return
    const gen = ++gateRef.current
    clearTimer()

    const run = async () => {
      const hasClip = !!(node.prompt.audioUrl || node.prompt.hanzi || node.prompt.pinyin)
      const needsAudio = node.type === 'AUDIO_MINIMAL_PAIR' || (autoReplay && hasClip)
      if (needsAudio) {
        await preloadNodePrompt(node)
        if (autoReplay && hasClip) await playNodeAudio(node.prompt)
      }
      if (gateRef.current !== gen) return
      const s = useGameStore.getState()
      if (!s.nodeResolved && !s.paused && s.timerStartedAt == null) startTimer()
    }

    void run()
  }, [node?.id, paused, nodeResolved, autoReplay, clearTimer, startTimer, node])
}