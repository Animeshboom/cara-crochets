import type { PointerEvent } from 'react'

const allowed = (e: PointerEvent) => e.pointerType === 'mouse' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches

function follow(apply: (el: HTMLElement, x: number, y: number) => void) {
  return {
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      if (!allowed(e)) return
      const r = e.currentTarget.getBoundingClientRect()
      apply(e.currentTarget, (e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5)
    },
    onPointerLeave: (e: PointerEvent<HTMLElement>) => apply(e.currentTarget, 0, 0),
  }
}

/** Sets --mx and --my (-0.5 to 0.5) from the mouse; CSS decides what moves. Touch is ignored. */
export const pointerVars = follow((el, x, y) => {
  el.style.setProperty('--mx', x.toFixed(3))
  el.style.setProperty('--my', y.toFixed(3))
})

/** A button that leans a few pixels toward the mouse. */
export const magnetic = follow((el, x, y) => {
  el.style.translate = `${x * 10}px ${y * 8}px`
})
