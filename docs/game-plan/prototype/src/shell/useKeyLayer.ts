import { useEffect, useRef } from 'react'
import { registerKeyLayer, type KeyLayerHandler } from './keyRouter'
export function useKeyLayer(id: string, priority: number, handler: KeyLayerHandler, active = true) {
  const ref = useRef(handler)
  ref.current = handler
  useEffect(() => (active ? registerKeyLayer(id, priority, (e) => ref.current(e)) : undefined), [id, priority, active])
}
