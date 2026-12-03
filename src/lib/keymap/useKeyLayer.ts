import { useEffect, useRef } from 'react'
import { registerKeyLayer, type KeyLayerHandler } from './router'

export function useKeyLayer(id: string, priority: number, handler: KeyLayerHandler, active = true) {
  const handlerRef = useRef(handler)
  handlerRef.current = handler
  useEffect(() => {
    if (!active) return
    return registerKeyLayer(id, priority, (e) => handlerRef.current(e))
  }, [id, priority, active])
}