import type { GameToShellEvent, ShellToGameCommand } from './contract'

type Listener<T> = (e: T) => void

/** Tiny typed emitter. One instance per mounted game. No Phaser dependency. */
export class Channel<T extends { type: string }> {
  private ls = new Set<Listener<T>>()
  on(fn: Listener<T>): () => void {
    this.ls.add(fn)
    return () => this.ls.delete(fn)
  }
  emit(e: T): void {
    for (const fn of [...this.ls]) fn(e)
  }
  clear(): void {
    this.ls.clear()
  }
}

export interface GameBridge {
  toShell: Channel<GameToShellEvent>
  toGame: Channel<ShellToGameCommand>
}

export function createBridge(): GameBridge {
  return { toShell: new Channel(), toGame: new Channel() }
}
