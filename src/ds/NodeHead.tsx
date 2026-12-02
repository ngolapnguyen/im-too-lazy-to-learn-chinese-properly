import type { NodeType } from '../types/game'
import { NodeTypeIcon, nodeTypeLabel } from '../lib/nodeMeta'
import { ProgressPips } from './ProgressPips'

export function NodeHead({
  type,
  done,
  current,
  total,
  chipVariant = 'gold',
  showCode = true,
}: {
  type: NodeType
  done: number
  current: number
  total: number
  chipVariant?: 'gold' | 'sky' | 'red'
  showCode?: boolean
}) {
  return (
    <div className="node-head">
      <span className={`chip ${chipVariant}`}>
        <NodeTypeIcon type={type} />
        {nodeTypeLabel(type)}
      </span>
      {showCode ? <span className="t-cap faint hide-mob">{type}</span> : null}
      <ProgressPips done={done} current={current} total={total} />
    </div>
  )
}