import { describe, expect, it } from 'vitest'
import { addLine, cartCount, cartTotal, removeLine, setQty, MAX_QTY } from './cart'

describe('cart', () => {
  it('merges the same product and size, keeps sizes apart', () => {
    let c = addLine([], 'a', 'M', 1)
    c = addLine(c, 'a', 'M', 2)
    c = addLine(c, 'a', 'L', 1)
    expect(c).toEqual([{ id: 'a', size: 'M', qty: 3 }, { id: 'a', size: 'L', qty: 1 }])
    expect(cartCount(c)).toBe(4)
  })
  it('clamps quantity', () => {
    expect(addLine([], 'a', '', 99)[0].qty).toBe(MAX_QTY)
    expect(setQty(addLine([], 'a', '', 2), 'a', '', 0)[0].qty).toBe(1)
    expect(setQty(addLine([], 'a', '', 2), 'a', '', NaN)[0].qty).toBe(1)
  })
  it('removes and totals, ignoring unknown products', () => {
    const c = addLine(addLine([], 'a', '', 2), 'gone', '', 1)
    expect(cartTotal(c, { a: 150 })).toBe(300)
    expect(removeLine(c, 'a', '')).toHaveLength(1)
  })
})
