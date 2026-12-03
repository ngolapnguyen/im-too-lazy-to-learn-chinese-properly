import { useCallback, useEffect, useRef, useState } from 'react'
import type { PuzzleNode } from '../../types/game'
import { playNodeAudio } from '../../lib/audio'
import { playCorrectAnswerForNode } from '../../lib/nodeResolution'
import {
  comparePitchSimilarity,
  normalizePitchSamples,
  PITCH_PASS_THRESHOLD,
  sampleToneEnvelope,
} from '../../lib/pitchCompare'
import { sfxError, sfxSuccess } from '../../lib/sfx'
import { useGameStore } from '../../store/gameStore'
import { useKeyboardController } from '../../hooks/useKeyboardController'
import { SpeakerButton } from '../../ds/SpeakerButton'
import { DsButton } from '../../ds/Button'
import { FocusInput } from '../FocusInput'
import { ToneContourChart } from './ToneContourChart'
import { IconSpeaker } from '../../ds/icons'

export function ToneSpeakingNode({
  node,
  paused = false,
}: {
  node: PuzzleNode
  timeLimitSec?: number
  paused?: boolean
}) {
  const targetTone = node.toneSpeaking?.tone ?? 3
  const maxAttempts = node.toneSpeaking?.maxAttempts ?? 3

  const nodeResolved = useGameStore((s) => s.nodeResolved)
  const setShortcutMode = useGameStore((s) => s.setShortcutMode)
  const onSuccess = useGameStore((s) => s.onNodeSuccess)
  const onFail = useGameStore((s) => s.onNodeFail)
  const setMessage = useGameStore((s) => s.setMessage)
  const lastMessage = useGameStore((s) => s.lastMessage)

  const [recording, setRecording] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const [similarity, setSimilarity] = useState<number | null>(null)
  const [userContour, setUserContour] = useState<[number, number][] | undefined>()
  const [micDenied, setMicDenied] = useState(false)
  const [devTone, setDevTone] = useState('')

  const streamRef = useRef<MediaStream | null>(null)
  const ctxRef = useRef<AudioContext | null>(null)
  const samplesRef = useRef<number[]>([])

  const replay = async () => {
    await playNodeAudio({
      audioUrl: node.prompt.audioUrl,
      hanzi: node.prompt.hanzi,
      pinyin: node.prompt.pinyin,
      rawPinyin: node.prompt.rawPinyin,
    })
  }

  useEffect(() => {
    setShortcutMode('menu')
    setAttempts(0)
    setSimilarity(null)
    setUserContour(undefined)
    setMessage(null)
    return () => {
      setShortcutMode('menu')
      streamRef.current?.getTracks().forEach((t) => t.stop())
    }
  }, [node.id, setShortcutMode, setMessage])

  const ensureMic = useCallback(async () => {
    if (streamRef.current) return streamRef.current
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream
      setMicDenied(false)
      return stream
    } catch {
      setMicDenied(true)
      return null
    }
  }, [])

  const startRec = useCallback(async () => {
    if (nodeResolved || paused) return
    const stream = await ensureMic()
    if (!stream) return
    const ctx = ctxRef.current ?? new AudioContext()
    ctxRef.current = ctx
    const analyser = ctx.createAnalyser()
    analyser.fftSize = 2048
    const src = ctx.createMediaStreamSource(stream)
    src.connect(analyser)
    samplesRef.current = []
    const buf = new Float32Array(analyser.fftSize)
    const tick = () => {
      analyser.getFloatTimeDomainData(buf)
      let rms = 0
      for (const v of buf) rms += v * v
      rms = Math.sqrt(rms / buf.length)
      const pitch = estimatePitch(buf, ctx.sampleRate)
      if (rms > 0.02) samplesRef.current.push(pitch > 0 ? pitch : 120 * (1 + rms))
    }
    const id = window.setInterval(tick, 120)
    ;(startRec as { _id?: number })._id = id
    setRecording(true)
  }, [ensureMic, nodeResolved, paused])

  const gradeAttempt = useCallback(
    (pct: number) => {
      setAttempts((prev) => {
        const nextTry = prev + 1
        if (pct >= PITCH_PASS_THRESHOLD) {
          sfxSuccess()
          onSuccess()
          setMessage(`Đạt ${pct}%! [Enter] tiếp`)
        } else {
          sfxError()
          if (nextTry >= maxAttempts) {
            void playCorrectAnswerForNode(node)
            onFail(node, 'tone_speaking', `Chưa đạt (${pct}% · cần ${PITCH_PASS_THRESHOLD}%)`)
          } else {
            setMessage(`Thử lại (${nextTry}/${maxAttempts}) · ${pct}%`)
          }
        }
        return nextTry
      })
    },
    [maxAttempts, node, onFail, onSuccess, setMessage],
  )

  const stopRec = useCallback(() => {
    const id = (startRec as { _id?: number })._id
    if (id) window.clearInterval(id)
    setRecording(false)
    const raw = samplesRef.current
    if (raw.length < 3) return
    const step = Math.max(1, Math.floor(raw.length / 8))
    const spaced = raw.filter((_, i) => i % step === 0).slice(0, 8)
    const env = normalizePitchSamples(spaced.length ? spaced : raw.slice(0, 8))
    setUserContour(env)
    const pct = comparePitchSimilarity(env, targetTone)
    setSimilarity(pct)
    gradeAttempt(pct)
  }, [gradeAttempt, startRec, targetTone])

  const submitDevFallback = () => {
    if (!micDenied) return
    const n = Number(devTone)
    if (n === targetTone) {
      sfxSuccess()
      setSimilarity(100)
      setUserContour(sampleToneEnvelope(targetTone))
      onSuccess()
      setMessage('Đạt (chế độ dev — không có mic)')
    } else {
      sfxError()
      onFail(node, 'tone_speaking', 'Sai thanh (chế độ dev)')
    }
  }

  useKeyboardController(
    'menu',
    {
      onReplay: () => void replay(),
      onSpaceDown: () => void startRec(),
      onSpaceUp: () => stopRec(),
      onConfirm: () => {
        if (micDenied) submitDevFallback()
      },
    },
    { answerLocked: nodeResolved || paused },
  )

  const meterOn = Math.min(20, Math.round(((similarity ?? 0) / 100) * 20))

  return (
    <div className="stack" data-testid="quiz-body">
      <section className="panel mic-row">
        <MotionPrompt node={node} targetTone={targetTone} />
        <MotionChart tone={targetTone as 1 | 2 | 3 | 4} user={userContour} />
      </section>

      <section
        className="panel inset row"
        data-testid="answer-area"
        style={{ gap: '1.5rem', padding: '1rem 1.5rem', flexWrap: 'wrap', width: '100%' }}
      >
        <div className="mic">
          <button
            type="button"
            className={`mic-btn ${recording ? 'rec' : 'idle'}`}
            aria-label="Giữ Space để nói"
            onMouseDown={() => void startRec()}
            onMouseUp={stopRec}
            onMouseLeave={() => recording && stopRec()}
            disabled={nodeResolved || paused || micDenied}
          >
            <IconSpeaker />
          </button>
          <span className="t-small faint">Giữ Space</span>
        </div>

        <div className="stack" style={{ flex: 1, gap: '.5rem', minWidth: 200 }}>
          <div className="row">
            <b>Độ khớp đường cong</b>
            <span style={{ flex: 1 }} />
            <span className="px t-h2" style={{ color: similarity !== null && similarity >= PITCH_PASS_THRESHOLD ? 'var(--jade)' : 'var(--t-1)' }}>
              {similarity !== null ? `${similarity}%` : '—'}
            </span>
          </div>
          <div className="scorebar" aria-hidden>
            {Array.from({ length: 20 }, (_, i) => (
              <i key={i} className={i < meterOn ? '' : 'off'} />
            ))}
            <span className="thr" style={{ left: 'calc(75% + 1px)' }} />
          </div>
          <p className="t-small muted">
            Ngưỡng đạt: {PITCH_PASS_THRESHOLD}% (vạch vàng)
          </p>
        </div>

        <div className="stack" style={{ gap: '.4rem' }}>
          <span className="chip jade">Lần thử {attempts}/{maxAttempts}</span>
        </div>
      </section>

      {micDenied ? (
        <section className="panel inset">
          <p className="t-body" style={{ marginBottom: '0.75rem' }}>
            Trình duyệt chưa cho phép micro. Bật quyền micro rồi tải lại, hoặc (chỉ khi dev) gõ số thanh đúng
            và nhấn Enter.
          </p>
          <FocusInput
            value={devTone}
            onChange={(e) => setDevTone(e.target.value.replace(/\D/g, '').slice(0, 1))}
            placeholder={`Thanh đúng: ${targetTone}`}
            focusLock={!nodeResolved && !paused}
            disabled={nodeResolved || paused}
            onKeyDown={(e) => e.key === 'Enter' && submitDevFallback()}
          />
        </section>
      ) : null}

      {lastMessage ? (
        <div className="fb bad">
          <span className="fb-t">{lastMessage}</span>
        </div>
      ) : null}

      <div className="row hide-mob">
        <DsButton variant="ghost" onClick={() => void replay()} keyHint="Space">
          Nghe mẫu
        </DsButton>
      </div>
    </div>
  )
}

function MotionPrompt({ node, targetTone }: { node: PuzzleNode; targetTone: number }) {
  return (
    <div className="stack" style={{ alignItems: 'center', textAlign: 'center', gap: '.5rem', flex: 1 }}>
      <div className="t-cap faint">Đọc to</div>
      {node.prompt.hanzi ? <div className="hanzi t-hanzi-xl">{node.prompt.hanzi}</div> : null}
      <div className="row" style={{ gap: '.6rem' }}>
        <span className="t-pinyin" style={{ fontSize: '2.25rem' }}>
          {node.prompt.pinyin}
        </span>
        <SpeakerButton
          hanzi={node.prompt.hanzi}
          pinyin={node.prompt.pinyin}
          rawPinyin={node.prompt.rawPinyin}
          audioUrl={node.prompt.audioUrl}
          label={node.prompt.pinyin}
        />
      </div>
      <div className="muted">
        {node.prompt.meaningVi} · thanh {targetTone}
      </div>
    </div>
  )
}

function MotionChart({ tone, user }: { tone: 1 | 2 | 3 | 4; user?: [number, number][] }) {
  return (
    <div className="stack" style={{ gap: '.6rem', flex: 1.4, minWidth: 280 }}>
      <div className="row">
        <span className="t-h3">Đường cao độ</span>
        <span style={{ flex: 1 }} />
        <span className="chip sky">Mẫu</span>
        <span className="chip gold">Giọng bạn</span>
      </div>
      <ToneContourChart tone={tone} user={user} />
    </div>
  )
}

/** Autocorrelation pitch estimate (Hz); 0 if silence. */
function estimatePitch(buf: Float32Array, sampleRate: number): number {
  const SIZE = buf.length
  let rms = 0
  for (let i = 0; i < SIZE; i++) rms += buf[i]! * buf[i]!
  rms = Math.sqrt(rms / SIZE)
  if (rms < 0.01) return 0

  let bestLag = 0
  let bestCorr = 0
  const minLag = Math.floor(sampleRate / 500)
  const maxLag = Math.floor(sampleRate / 80)
  for (let lag = minLag; lag < maxLag; lag++) {
    let corr = 0
    for (let i = 0; i < SIZE - lag; i++) corr += buf[i]! * buf[i + lag]!
    if (corr > bestCorr) {
      bestCorr = corr
      bestLag = lag
    }
  }
  if (bestLag <= 0) return 0
  return sampleRate / bestLag
}