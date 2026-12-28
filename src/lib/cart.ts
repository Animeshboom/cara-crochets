export interface CartLine { id: string; size: string; qty: number }

export const MAX_QTY = 10
const clamp = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.floor(n) || 1))
const same = (l: CartLine, id: string, size: string) => l.id === id && l.size === size

export function addLine(cart: CartLine[], id: string, size: string, qty: number): CartLine[] {
  return cart.some((l) => same(l, id, size))
    ? cart.map((l) => (same(l, id, size) ? { ...l, qty: clamp(l.qty + qty) } : l))
    : [...cart, { id, size, qty: clamp(qty) }]
}
export const setQty = (cart: CartLine[], id: string, size: string, qty: number) =>
  cart.map((l) => (same(l, id, size) ? { ...l, qty: clamp(qty) } : l))
export const removeLine = (cart: CartLine[], id: string, size: string) => cart.filter((l) => !same(l, id, size))
export const cartCount = (cart: CartLine[]) => cart.reduce((n, l) => n + l.qty, 0)
export const cartTotal = (cart: CartLine[], prices: Record<string, number>) =>
  cart.reduce((n, l) => n + (prices[l.id] ?? 0) * l.qty, 0)
