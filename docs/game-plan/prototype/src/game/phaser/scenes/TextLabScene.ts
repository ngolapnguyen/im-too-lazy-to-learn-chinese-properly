import Phaser from 'phaser'
import { FONT } from '../fonts'
import { TEXT_LAB_LINES } from '../../textLabLines'

/** Same strings as the DOM column, rendered as Phaser Text, for crispness comparison. */
export class TextLabScene extends Phaser.Scene {
  constructor() {
    super('textlab')
  }
  create(data: { dpr: number }) {
    const dpr = data.dpr
    this.cameras.main.setOrigin(0, 0).setZoom(dpr)
    this.cameras.main.setBackgroundColor('#141022')
    let y = 16
    for (const l of TEXT_LAB_LINES) {
      const t = this.add.text(16, y, l.text, {
        fontFamily: FONT[l.font],
        fontSize: `${l.size}px`,
        color: '#f3ead7',
        resolution: dpr,
      })
      y += t.height + 10
    }
    // Same as above but WITHOUT resolution (what you get by default): blurry on HiDPI
    const t = this.add.text(16, y + 8, 'resolution=1 (mặc định): Sai thanh · sān nǚ · 三二', {
      fontFamily: FONT.VI_BODY,
      fontSize: '20px',
      color: '#ff6b5e',
    })
    void t
  }
}
