import type { PuzzleNode } from '../../types/game'

export function StubNode({ node }: { node: PuzzleNode }) {
  return (
    <div className="panel">
      <p className="t-h3">Loại nút (mockup có, dữ liệu chưa gán)</p>
      <p className="t-cap faint">{node.type}</p>
      <p className="t-body faint" style={{ marginTop: '0.75rem' }}>
        UI theo mockup trong docs/design/mockups — chờ nội dung chương.
      </p>
    </div>
  )
}