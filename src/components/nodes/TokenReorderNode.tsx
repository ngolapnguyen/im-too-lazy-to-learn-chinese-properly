import { useCallback, useEffect, useMemo, useState } from 'react'
import type { PuzzleNode } from '../../types/game'
import { playCorrectAnswerForNode } from '../../lib/nodeResolution'
import { sfxError, sfxKeyClick, sfxSuccess } from '../../lib/sfx'
import { useGameStore } from '../../store/gameStore'
import { useKeyboardController } from '../../hooks/useKeyboardController'
import { useSettingsStore } from '../../store/settingsStore'
import { KeyBadge } from '../../ds/KeyBadge'

export function TokenReorderNode({
  node,
  paused = false,
}: {
  node: PuzzleNode
  timeLimitSec?: number
  paused?: boolean
}) {
  const data = node.tokens
  const slotCount = data?.slots ?? 0
  const [tray, setTray] = useState<(string | null)[]>([])
  const nodeResolved = useGameStore((s) => s.nodeResolved)
  const setShortcutMode = useGameStore((s) => s.setShortcutMode)
  const onSuccess = useGameStore((s) => s.onNodeSuccess)
  const onFail = useGameStore((s) => s.onNodeFail)
  const keyStyle = useSettingsStore((s) => s.keyStyle)

  const bankByKey = useMemo(() => {
    const m = new Map<string, NonNullable<typeof data>['bank'][number]>()
    data?.bank.forEach((t) => m.set(t.key, t))
    return m
  }, [data])

  useEffect(() => {
    setShortcutMode('quick_pick')
    setTray(Array.from({ length: slotCount }, () => null))
    return () => setShortcutMode('menu')
  }, [node.id, setShortcutMode, slotCount])

  const usedIds = new Set(tray.filter(Boolean) as string[])

  const place = useCallback(
    (key: string) => {
      if (nodeResolved || paused || !data) return
      const tok = bankByKey.get(key)
      if (!tok || usedIds.has(tok.id)) return
      sfxKeyClick()
      setTray((prev) => {
        const idx = prev.findIndex((x) => x === null)
        if (idx === -1) return prev
        const next = [...prev]
        next[idx] = tok.id
        return next
      })
    },
    [bankByKey, data, nodeResolved, paused, usedIds],
  )

  const pop = useCallback(() => {
    if (nodeResolved || paused) return
    setTray((prev) => {
      const next = [...prev]
      let idx = -1
      for (let i = next.length - 1; i >= 0; i--) {
        if (next[i]) {
          idx = i
          break
        }
      }
      if (idx === -1) return prev
      next[idx] = null
      return next
    })
  }, [nodeResolved, paused])

  const submit = () => {
    if (nodeResolved || !data) return
    const answer = tray.map((id) => id ?? '')
    const ok =
      answer.length === data.solution.length && answer.every((id, i) => id === data.solution[i])
    if (ok) {
      sfxSuccess()
      onSuccess()
    } else {
      sfxError()
      void playCorrectAnswerForNode(node)
      onFail(node, 'token_reorder')
    }
  }

  useKeyboardController(
    'quick_pick',
    {
      onQuickPick: place,
      onConfirm: submit,
    },
    { answerLocked: nodeResolved || paused },
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (nodeResolved || paused) return
      if (e.key === 'Backspace') {
        e.preventDefault()
        pop()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [nodeResolved, paused, pop])

  if (!data) {
    return (
      <MotionPanel>
        <p className="t-body">Thiếu dữ liệu tokens.</p>
      </MotionPanel>
    )
  }

  const idToTok = new Map(data.bank.map((t) => [t.id, t]))

  return (
    <div className="stack" data-testid="quiz-body">
      <section className="panel prompt">
        <div className="t-cap faint">Sắp xếp thành câu</div>
        <div className="t-h2">{data.translationVi}</div>
      </section>

      <div>
        <div className="t-cap">Câu của bạn</div>
        <div className="tray" aria-label="Khay đáp án">
          {tray.map((id, i) => (
            <div key={i} style={{ display: 'contents' }}>
              <span className="num">{i + 1}</span>
              {id ? (
                <button
                  type="button"
                  className="tok"
                  onClick={pop}
                  disabled={nodeResolved || paused}
                >
                  <span className="col">
                    <span>{idToTok.get(id)!.hanzi}</span>
                    <span className="py">{idToTok.get(id)!.pinyin}</span>
                  </span>
                </button>
              ) : (
                <span className="hole">trống</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="t-cap">Kho từ — nhấn số để đặt vào ô trống kế tiếp</div>
        <div className="bank" role="group" data-testid="answer-area">
          {data.bank.map((t) => {
            const used = usedIds.has(t.id)
            return (
              <button
                key={t.id}
                type="button"
                className={`tok ${used ? 'used' : ''}`}
                disabled={used || nodeResolved || paused}
                onClick={() => place(t.key)}
              >
                <KeyBadge binding={t.key} keyStyle={keyStyle} className="sm" />
                <span className="col">
                  <span>{t.hanzi}</span>
                  <span className="py">{t.pinyin}</span>
                </span>
                {used ? <span className="chip">Đã đặt</span> : null}
              </button>
            )
          })}
        </div>
      </div>

      <p className="t-small faint">1–4 (H J K L) đặt từ · Backspace gỡ · Enter nộp</p>
    </div>
  )
}

function MotionPanel({ children }: { children: React.ReactNode }) {
  return <section className="panel">{children}</section>
}