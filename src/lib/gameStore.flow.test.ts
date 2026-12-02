import { beforeEach, describe, expect, it, vi } from 'vitest'

const ls: Record<string, string> = {}
vi.stubGlobal('localStorage', {
  getItem: (k: string) => ls[k] ?? null,
  setItem: (k: string, v: string) => {
    ls[k] = v
  },
  removeItem: (k: string) => {
    delete ls[k]
  },
  clear: () => {
    Object.keys(ls).forEach((k) => delete ls[k])
  },
})
import { useGameStore } from '../store/gameStore'
import { useSettingsStore } from '../store/settingsStore'

describe('gameStore timeout / fail flow', () => {
  beforeEach(() => {
    useSettingsStore.setState({
      ...useSettingsStore.getState(),
      practiceMode: false,
      hp: 5,
      bossHp: 3,
      difficulty: 'hard',
    })
    useGameStore.setState({
      screen: 'playing',
      selectedChapterId: 'ch1-zh-z-tones',
      nodeIndex: 0,
      hp: 5,
      bossHp: 3,
      combo: 2,
      nodeResolved: false,
      timerStartedAt: Date.now(),
      explanationUnlocked: false,
      lastMessage: null,
    })
  })

  it('onNodeFail resolves node, unlocks explanation, stops timer', () => {
    const node = useGameStore.getState().currentNode()
    expect(node).toBeTruthy()
    useGameStore.getState().onNodeFail(node!, 'timeout')
    const s = useGameStore.getState()
    expect(s.nodeResolved).toBe(true)
    expect(s.explanationUnlocked).toBe(true)
    expect(s.timerStartedAt).toBeNull()
    expect(s.combo).toBe(0)
    expect(s.lastMessage).toContain('[Enter]')
    expect(s.hp).toBe(4)
  })

  it('practice mode does not deduct HP on fail', () => {
    useSettingsStore.setState({ practiceMode: true })
    const node = useGameStore.getState().currentNode()
    useGameStore.getState().onNodeFail(node!, 'timeout')
    expect(useGameStore.getState().hp).toBe(5)
  })

  it('resetCurrentNode re-enables play', () => {
    const node = useGameStore.getState().currentNode()
    useGameStore.getState().onNodeFail(node!, 'timeout')
    useGameStore.getState().resetCurrentNode()
    const s = useGameStore.getState()
    expect(s.nodeResolved).toBe(false)
    expect(s.timerStartedAt).not.toBeNull()
  })
})