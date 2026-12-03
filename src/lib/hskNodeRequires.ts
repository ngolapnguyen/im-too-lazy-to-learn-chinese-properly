/** Filled when lazy hsk1-bundle loads (avoid static import in app shell). */
let hsk1NodeRequires: Record<string, string[]> = {}

export function registerHsk1NodeRequires(map: Record<string, string[]>) {
  hsk1NodeRequires = map
}

export function getHsk1NodeRequires(nodeId: string): string[] | undefined {
  const req = hsk1NodeRequires[nodeId]
  return req?.length ? req : undefined
}