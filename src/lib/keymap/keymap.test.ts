import { describe, expect, it } from 'vitest'
import { KEYMAP_CATALOG, keyToVerbInContext, validateFullKeymap } from './catalog'

describe('keymap catalog', () => {
  it('has no duplicate key→verb bindings within each context', () => {
    const errors = validateFullKeymap()
    for (const doc of KEYMAP_CATALOG) {
      expect(() => keyToVerbInContext(doc.id)).not.toThrow()
    }
    expect(errors).toEqual([])
  })

  it('lesson.slide does not use arrow keys (deck owns them)', () => {
    const slide = keyToVerbInContext('lesson.slide')
    expect(slide.has('arrowleft')).toBe(false)
    expect(slide.has('arrowright')).toBe(false)
    expect(slide.get(']')).toBe('slide.next')
  })

  it('menu review uses Y not R', () => {
    const menu = keyToVerbInContext('menu')
    expect(menu.get('y')).toBe('menu.review-today')
    expect(menu.has('r')).toBe(false)
  })

  it('stroke replay uses R only in stroke context', () => {
    const stroke = keyToVerbInContext('lesson.stroke')
    expect(stroke.get('r')).toBe('stroke.replay')
    expect(keyToVerbInContext('playing.quiz').has('r')).toBe(false)
    expect(keyToVerbInContext('menu').has('r')).toBe(false)
  })
})