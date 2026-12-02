import { gridRects, gridViewBox, type PixelPalette } from './pix'
import { heartArt, spriteArt, starArt } from './data'
import { SPRITE_GRIDS, SPRITE_PALETTE, STAR_ROWS, type SpriteName } from './grids'
import { renderPixelSvg } from './renderPixelSvg'

const STAR_FULL_PAL: Record<string, string> = {
  o: '#6A4A00',
  f: '#F6C445',
  '.': 'transparent',
}

const STAR_EMPTY_PAL: Record<string, string> = {
  o: '#7E70B8',
  f: '#1E1830',
  '.': 'transparent',
}

export type PixelArtByGrid = {
  grid: string[]
  palette: PixelPalette
  className?: string
  scale?: number
  viewBox?: string
  ariaHidden?: boolean
  name?: never
  full?: never
}

export type PixelArtByName = {
  name: SpriteName | 'star' | 'heart'
  className?: string
  full?: boolean
  grid?: never
  palette?: never
  scale?: never
}

export type PixelArtProps = PixelArtByGrid | PixelArtByName

function PixelArtSvg({
  grid,
  palette,
  className,
  scale = 1,
  viewBox,
  ariaHidden = true,
}: PixelArtByGrid) {
  const { w, h } = gridViewBox(grid)
  const rects = gridRects(grid, palette)
  const vb = viewBox ?? `0 0 ${w} ${h}`

  return (
    <svg
      className={className}
      viewBox={vb}
      width={w * scale}
      height={h * scale}
      shapeRendering="crispEdges"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={ariaHidden || undefined}
    >
      {rects.map((rect, i) => (
        <rect key={i} x={rect.x} y={rect.y} width={rect.width} height={rect.height} fill={rect.fill} />
      ))}
    </svg>
  )
}

export function PixelArt(props: PixelArtProps) {
  if ('grid' in props && props.grid) {
    return <PixelArtSvg {...props} />
  }

  const { name, className = 'sprite', full = true } = props
  if (name === 'star') {
    return renderPixelSvg(STAR_ROWS, full ? STAR_FULL_PAL : STAR_EMPTY_PAL, className)
  }
  if (name === 'heart') {
    const art = heartArt(full)
    return <PixelArtSvg grid={art.rows} palette={art.palette} className={className} scale={2} />
  }
  if (name === 'master' || name === 'player' || name === 'boss') {
    const art = spriteArt(name)
    return <PixelArtSvg grid={art.rows} palette={art.palette} className={className} />
  }
  return renderPixelSvg(SPRITE_GRIDS[name], SPRITE_PALETTE, className)
}

export function PixelStar({ full = true, className = '' }: { full?: boolean; className?: string }) {
  const art = starArt(full)
  return <PixelArtSvg grid={art.rows} palette={art.palette} className={className} />
}

export function PixelHeart({ full = true, className = 'heart' }: { full?: boolean; className?: string }) {
  const art = heartArt(full)
  return <PixelArtSvg grid={art.rows} palette={art.palette} className={className} scale={2} />
}

export { renderPixelSvg, mirrorRows } from './renderPixelSvg'
export type { SpriteName } from './grids'