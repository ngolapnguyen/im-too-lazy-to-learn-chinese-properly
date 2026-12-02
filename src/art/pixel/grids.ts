export const HEART_ROWS = [
  '.oo.oo.',
  'offoffo',
  'offfffo',
  'offfffo',
  '.offfo.',
  '..ofo..',
  '...o...',
]

export const STAR_ROWS = [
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

export const SPRITE_PALETTE: Record<string, string> = {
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
  '.': 'transparent',
}

const MASTER_HALF = [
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
]

const PLAYER_HALF = [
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
]

const BOSS_HALF = [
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
]

function mirror(half: string[]): string[] {
  return half.map((r) => r + [...r].reverse().join(''))
}

export const SPRITE_GRIDS = {
  master: mirror(MASTER_HALF),
  player: mirror(PLAYER_HALF),
  boss: mirror(BOSS_HALF),
} as const

export type SpriteName = keyof typeof SPRITE_GRIDS