import { mirror, type PixelPalette } from './pix'

export const HEART = ['.oo.oo.', 'offoffo', 'offfffo', 'offfffo', '.offfo.', '..ofo..', '...o...']

export const STAR = [
  '....o....',
  '...oso...',
  '...oso...',
  'ooosssooo',
  '.osssssso'.slice(0, 9),
  '..ossso..',
  '..ososo..',
  '.oso.oso.',
  'oo.....oo',
]

export const PAL: PixelPalette = {
  h: '#E8E3F0',
  H: '#A9A3BD',
  s: '#F2C79B',
  S: '#D49A6A',
  k: '#1A0A06',
  r: '#E8503A',
  R: '#8C2A17',
  g: '#F6C445',
  w: '#FFFFFF',
  t: '#2EC4B6',
  T: '#1D8A80',
  p: '#7A57C8',
  P: '#4A3380',
  y: '#F6C445',
  m: '#1A0A06',
  e: '#FF6A4D',
  b: '#3B2A66',
}

export const MASTER = mirror([
  '......hh',
  '.....hhh',
  '......hh',
  '....hhhh',
  '...hhhhh',
  '..hhssss',
  '..hsssss',
  '..hsksss',
  '..hsssss',
  '..hwwwss',
  '...hwwww',
  '...hwwwH',
  '....wwww',
  '...rrwwH',
  '..rrrrwH',
  '.rrrrrrw',
  '.rrrrrrr',
  '.rrggggg',
  '.rrrrrrr',
  '.RRRRRRR',
])

export const PLAYER = mirror([
  '....kkkk',
  '...kkkkk',
  '..kkkkkk',
  '..rrrrrr',
  '..ksssss',
  '..ksksss',
  '..sssssS',
  '...ssSSS',
  '..tttttt',
  '.ttttttt',
  'sttttTtt',
  'sttwwwww',
  '.tttttTt',
  '.tttttTt',
  '..tttt..',
  '..tttt..',
  '..kkkk..',
])

export const BOSS = mirror([
  '..e.......',
  '..ee......',
  '...epppppp',
  '..pppppppp',
  '.pppppppyy',
  'ppppppyykk',
  'ppppppyykk',
  'pppppppyyy',
  'pppppppppp',
  'ppPpppppwp',
  'ppPppppwwm',
  'pppPpppmmm',
  'pppppppwmm',
  'PpppppppPp',
  'PPpppPPPPP',
  '.PPPP.PPPP',
])

export const TONE_PATH: Record<1 | 2 | 3 | 4 | 5, [number, number][]> = {
  1: [
    [0, 5],
    [1, 5],
  ],
  2: [
    [0, 3],
    [1, 5],
  ],
  3: [
    [0, 2],
    [0.45, 1],
    [1, 4],
  ],
  4: [
    [0, 5],
    [1, 1],
  ],
  5: [
    [0, 3],
    [1, 3],
  ],
}

export const TONE_SHAPE: Record<1 | 2 | 3 | 4 | 5, 'circle' | 'square' | 'diamond' | 'triangle' | 'ring'> = {
  1: 'circle',
  2: 'square',
  3: 'diamond',
  4: 'triangle',
  5: 'ring',
}

export const STAR_FULL_ROWS = [
  '....o....',
  '...ofo...',
  '...ofo...',
  'ooofffooo',
  'offfffffo',
  '.offfffo.',
  '..offfo..',
  '.offoffo.',
  '.oo...oo.',
]

export const STAR_FULL_PAL: PixelPalette = { o: '#6A4A00', f: '#F6C445' }
export const STAR_LOST_PAL: PixelPalette = { o: '#7E70B8', f: '#1E1830' }

export function heartArt(full: boolean): { rows: string[]; palette: PixelPalette } {
  if (full) {
    const rows = [...HEART]
    rows[1] = 'ohfoffo'
    return { rows, palette: { o: '#2A0A10', f: '#FF6A4D', h: '#FFC2B5' } }
  }
  return { rows: [...HEART], palette: { o: '#7E70B8', f: '#1E1830' } }
}

export function starArt(full: boolean): { rows: string[]; palette: PixelPalette } {
  return {
    rows: STAR_FULL_ROWS,
    palette: full ? STAR_FULL_PAL : STAR_LOST_PAL,
  }
}

export function spriteArt(name: 'master' | 'player' | 'boss'): { rows: string[]; palette: PixelPalette } {
  const rows = { master: MASTER, player: PLAYER, boss: BOSS }[name]
  return { rows, palette: PAL }
}