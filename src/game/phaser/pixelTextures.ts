import type Phaser from 'phaser'

/**
 * Pixel art generated from text grids at boot: zero external assets, zero licence risk.
 * '.' = transparent; other chars index PALETTE. Rendered with NEAREST filtering.
 */
const PALETTE: Record<string, number> = {
  k: 0x0d0b14, // outline
  w: 0xf3ead7, // paper
  r: 0xc8423b, // cinnabar
  R: 0x8a2a2a,
  g: 0xe0b44a, // gold
  j: 0x3fa58a, // jade
  J: 0x26705f,
  b: 0x2b3a67, // indigo
  B: 0x1b2444,
  s: 0xe8c39e, // skin
  p: 0x8b6bd6, // violet
  P: 0x5b3fa3,
  o: 0xb07a43, // wood
  K: 0x3a3150, // opponent gi
  O: 0x7a4f27,
}

const GRIDS: Record<string, string[]> = {
  disciple: [
    '....kkkk....',
    '...kbbbbk...',
    '..kbbbbbbk..',
    '..kssssssk..',
    '..kskssksk..',
    '..kssssssk..',
    '...kssssk...',
    '..kwwrrwwk..',
    '.kwwwrrwwwk.',
    'kswwwrrwwwsk',
    'k.kwwwwwwk.k',
    '...kbbbbk...',
    '...kbkkbk...',
    '...kbk.kbk..',
    '..kkk...kkk.',
  ],
  ghost: [
    '...kkkkkk...',
    '..kppppppk..',
    '.kppppppppk.',
    'kppwwppwwppk',
    'kppwkppwkppk',
    'kppppppppppk',
    'kpppprrppppk',
    'kppppppppppk',
    'kPppppppppPk',
    'kPPppppppPPk',
    'kPkPPkkPPkPk',
    'k.k.k..k.k.k',
  ],
  lantern: [
    '....kkkk....',
    '...kggggk...',
    '..krrrrrrk..',
    '.krrggggrrk.',
    'krrrwwwwrrrk',
    'krrrwkkwrrrk',
    'krrrwwwwrrrk',
    '.krrggggrrk.',
    '..krrrrrrk..',
    '...kggggk...',
    '....k..k....',
    '....g..g....',
  ],
  disciplePunch: [
    '....kkkk......',
    '...kbbbbk.....',
    '..kbbbbbbk....',
    '..kssssssk....',
    '..ksskssk.....',
    '..kssssssk....',
    '...kssssk.....',
    '..kwwrrwwkkkkk',
    '.kwwwrrwwwssss',
    'kswwwrrwwkkkkk',
    'k.kwwwwwwk....',
    '...kbbbbk.....',
    '..kbbkkbbk....',
    '.kbbk..kbbk...',
    'kkk......kkk..',
  ],
  chip: ['oO', 'Oo'],
  // ---- fighters (16 wide, padded) — placeholder art, see ARCHITECTURE §Art pipeline ----
  f_idle: [
    '.....kkkk',
    '....kbbbbk',
    '...kbbbbbbk',
    '...kssssssk',
    '...ksskssk',
    '...kssssssk',
    '....ksssk',
    '...kkwwwwkk',
    '..kwwwrwwwwk',
    '.kswwwrwwwskk',
    '.kskwwrwwkssk',
    '..k.kwwwwk.kk',
    '....krrrrk',
    '....kwwwwk',
    '...kwwkkwwk',
    '...kwwk.kwwk',
    '..kwwk...kwwk',
    '..kkkk...kkkk',
  ],
  f_punch: [
    '.....kkkk',
    '....kbbbbk',
    '...kbbbbbbk',
    '...kssssssk',
    '...ksskssk',
    '...kssssssk',
    '....ksssk',
    '...kkwwwwkkkkkk',
    '..kwwwrwwwwwsssk',
    '.kswwwrwwkkkkkk',
    '..kkwwrwwk',
    '....kwwwwk',
    '....krrrrk',
    '....kwwwwk',
    '...kwwkkwwk',
    '..kwwk..kwwk',
    '.kwwk....kwwk',
    '.kkk......kkk',
  ],
  f_block: [
    '.....kkkk',
    '....kbbbbk',
    '...kbbbbbbk',
    '...ksskwwkk',
    '...kskwwwwk',
    '...kswwkwwk',
    '....kwwssk',
    '...kkwwwwkk',
    '..kwwwrwwwk',
    '..kwwwrwwwk',
    '...kwwrwwk',
    '....kwwwwk',
    '....krrrrk',
    '....kwwwwk',
    '...kwwkkwwk',
    '..kwwk..kwwk',
    '.kwwk....kwwk',
    '.kkkk....kkkk',
  ],
  heart: ['.kk.kk.', 'krrkrrk', 'krrrrrk', '.krrrk.', '..krk..', '...k...'],
  heartEmpty: ['.kk.kk.', 'kBBkBBk', 'kBBBBBk', '.kBBBk.', '..kBk..', '...k...'],
  spark: ['.g.', 'gwg', '.g.'],
  ink: ['kk', 'kk'],
}

/** Opponent = same skeleton, different gi/hair (palette swap). Real art: separate sheets. */
const AI_SWAP: Record<string, string> = { w: 'K', b: 'k', r: 'g' }
for (const k of ['f_idle', 'f_punch', 'f_block']) {
  GRIDS[`${k}_ai`] = GRIDS[k]!.map((row) => [...row].map((c) => AI_SWAP[c] ?? c).join(''))
}

export function generatePixelTextures(scene: Phaser.Scene, px = 4): void {
  for (const [key, rows] of Object.entries(GRIDS)) {
    if (scene.textures.exists(key)) continue
    const h = rows.length
    const w = Math.max(...rows.map((r) => r.length))
    const g = scene.make.graphics({ x: 0, y: 0 }, false)
    rows.forEach((row, y) => {
      ;[...row].forEach((ch, x) => {
        const c = PALETTE[ch]
        if (c === undefined) return
        g.fillStyle(c, 1)
        g.fillRect(x * px, y * px, px, px)
      })
    })
    g.generateTexture(key, w * px, h * px)
    g.destroy()
  }
}
