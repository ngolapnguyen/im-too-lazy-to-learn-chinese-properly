import { expect, type Page } from '@playwright/test'

/** Panels with overflow:hidden must not clip children (scrollHeight ≤ clientHeight). */
export async function assertLessonPanelsNotClipping(page: Page) {
  const problems = await page.evaluate(() => {
    const out: string[] = []
    const check = (el: Element, label: string) => {
      if (!(el instanceof HTMLElement)) return
      const oy = getComputedStyle(el).overflowY
      const o = getComputedStyle(el).overflow
      const clips = o === 'hidden' || oy === 'hidden' || o === 'clip' || oy === 'clip'
      if (!clips) return
      if (el.scrollHeight > el.clientHeight + 1) {
        out.push(`${label}: scroll ${el.scrollHeight} > client ${el.clientHeight}`)
      }
    }
    const stage = document.querySelector('.lesson-stage')
  if (stage) check(stage, '.lesson-stage')
    document.querySelectorAll('.lesson-stage__body').forEach((el, i) => check(el, `.lesson-stage__body[${i}]`))
    document.querySelectorAll('.lesson-deck-panel').forEach((el, i) => check(el, `.lesson-deck-panel[${i}]`))
    return out
  })
  expect(problems, problems.join('; ')).toEqual([])
}

/** Every interactive control in the lesson stage fits inside the stage box and viewport. */
export async function assertLessonStageInteractives(page: Page) {
  const viewport = page.viewportSize()
  expect(viewport).toBeTruthy()
  const bad = await page.evaluate(
    ({ vw, vh }) => {
      const stage = document.querySelector('.lesson-stage')
      if (!stage) return ['missing .lesson-stage']
      const sr = stage.getBoundingClientRect()
      const out: string[] = []
      const isVisible = (el: HTMLElement) => {
        const r = el.getBoundingClientRect()
        if (r.width < 0.5 || r.height < 0.5) return false
        const st = getComputedStyle(el)
        return st.visibility !== 'hidden' && st.display !== 'none' && st.opacity !== '0'
      }
      const labelOf = (el: HTMLElement) =>
        el.getAttribute('data-testid') ??
        el.getAttribute('aria-label') ??
        el.getAttribute('title') ??
        (el.textContent ?? '').trim().slice(0, 28) ??
        el.tagName

      stage
        .querySelectorAll<HTMLElement>(
          'button, input, select, textarea, a[href], [role="button"], [role="tab"], .spk',
        )
        .forEach((el) => {
          if (!isVisible(el)) return
          const r = el.getBoundingClientRect()
          const lab = labelOf(el)
          if (r.top < sr.top - 1) out.push(`${lab}: above stage`)
          if (r.bottom > sr.bottom + 1) out.push(`${lab}: below stage (${Math.round(r.bottom)}>${Math.round(sr.bottom)})`)
          if (r.left < sr.left - 1) out.push(`${lab}: left of stage`)
          if (r.right > sr.right + 1) out.push(`${lab}: right of stage`)
          if (r.bottom > vh + 1) out.push(`${lab}: below viewport`)
          if (r.right > vw + 1) out.push(`${lab}: past viewport width`)
        })
      return out
    },
    { vw: viewport!.width, vh: viewport!.height },
  )
  expect(bad, bad.join('; ')).toEqual([])
}