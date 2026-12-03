import Phaser from 'phaser'
import { generatePixelTextures } from '../pixelTextures'

/** Generates textures, then hands off to the requested scene with its init data. */
export class BootScene extends Phaser.Scene {
  constructor() {
    super('boot')
  }
  create(data: { next?: string; payload?: unknown }) {
    if (!data?.next) return // auto-start without data: wait for postBoot
    generatePixelTextures(this, 4)
    this.scene.start(data.next, (data.payload ?? {}) as object)
  }
}
