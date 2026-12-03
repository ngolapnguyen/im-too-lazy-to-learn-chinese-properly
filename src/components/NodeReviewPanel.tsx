import { forwardRef } from 'react'
import type { NodeAttemptRecord, NodeType, PuzzleNode } from '../types/game'
import { nodeTypeLabel } from '../lib/nodeMeta'
import { SpeakerButton } from '../ds/SpeakerButton'

export const NodeReviewPanel = forwardRef<
  HTMLElement,
  { node: PuzzleNode; attempt?: NodeAttemptRecord }
>(function NodeReviewPanel({ node, attempt }, ref) {
  return (
    <section
      ref={ref}
      tabIndex={-1}
      className="panel inset stack"
      data-testid="node-review-panel"
      style={{ gap: '.75rem', outline: 'none' }}
    >
      <div className="t-cap faint">Xem lại · chỉ đọc — không đổi đáp án</div>
      <div className="t-h3">{node.prompt.meaningVi ?? nodeTypeLabel(node.type as NodeType)}</div>
      {node.prompt.hanzi ? (
        <div className="row" style={{ gap: '1rem', alignItems: 'center' }}>
          <span className="hanzi t-hanzi-l">{node.prompt.hanzi}</span>
          <SpeakerButton
            hanzi={node.prompt.hanzi}
            pinyin={node.prompt.pinyin}
            rawPinyin={node.prompt.rawPinyin}
            audioUrl={node.prompt.audioUrl}
            label={node.prompt.pinyin ?? node.prompt.hanzi}
          />
        </div>
      ) : null}
      {attempt ? (
        <div className={`callout ${attempt.success ? 'jade' : 'red'} t-body`}>
          <b>{attempt.success ? 'Đã trả lời đúng' : 'Đã trả lời sai'}</b>
          <p style={{ marginTop: '.35rem' }}>{attempt.detail}</p>
          {attempt.correctHint ? (
            <p className="t-small muted" style={{ marginTop: '.25rem' }}>
              Đáp án: {attempt.correctHint}
            </p>
          ) : null}
        </div>
      ) : (
        <p className="t-small muted">Chưa có kết quả lưu cho câu này.</p>
      )}
      <p className="t-small faint">
        <kbd className="key inline">←</kbd> câu trước · <kbd className="key inline">→</kbd> về hiện tại
      </p>
    </section>
  )
})