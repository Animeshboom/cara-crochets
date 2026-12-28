import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { PRODUCTS, type Product } from '../data/products'
import { addLine, removeLine, setQty, type CartLine } from '../lib/cart'

export const ORDER_STATUSES = ['Received', 'Being made', 'Shipped', 'Delivered'] as const
export type OrderStatus = (typeof ORDER_STATUSES)[number]
export interface Order { id: string; date: string; name: string; city: string; items: number; total: number; status: OrderStatus }
type Override = { price?: number; soldOut?: boolean }

export type StoreProduct = Product & { soldOut: boolean }

function useStored<T>(key: string, initial: T, valid: (v: unknown) => boolean) {
  const [value, setValue] = useState<T>(() => {
    try {
      const v: unknown = JSON.parse(localStorage.getItem(key) ?? 'null')
      return valid(v) ? (v as T) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* private mode: keep in memory */ }
  }, [key, value])
  return [value, setValue] as const
}

function useStoreValue() {
  const [storedCart, setCart] = useStored<CartLine[]>('cara.cart', [], Array.isArray)
  const [orders, setOrders] = useStored<Order[]>('cara.orders', [], Array.isArray)
  const [storedWishlist, setWishlist] = useStored<string[]>('cara.wishlist', [], Array.isArray)
  const [overrides, setOverrides] = useStored<Record<string, Override>>('cara.products', {}, (v) => !!v && typeof v === 'object')

  const products: StoreProduct[] = PRODUCTS.map((p) => ({ ...p, price: overrides[p.id]?.price ?? p.price, soldOut: !!overrides[p.id]?.soldOut }))
  const byId = new Map(products.map((p) => [p.id, p]))
  // Drop lines for products that no longer exist or were marked sold out.
  const cart = storedCart.filter((l) => byId.get(l.id)?.soldOut === false)
  const prices = Object.fromEntries(products.map((p) => [p.id, p.price]))

  const wishlist = storedWishlist.filter((id) => byId.has(id))

  return {
    products, byId, cart, prices, orders, wishlist,
    toggleWish: (id: string) => setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])),
    add: (id: string, size: string, qty: number) => setCart((c) => addLine(c, id, size, qty)),
    setQuantity: (id: string, size: string, qty: number) => setCart((c) => setQty(c, id, size, qty)),
    remove: (id: string, size: string) => setCart((c) => removeLine(c, id, size)),
    placeOrder: (o: Omit<Order, 'id' | 'date' | 'status'>) => {
      const id = 'DEMO-' + Date.now().toString(36).toUpperCase()
      setOrders((all) => [{ ...o, id, date: new Date().toLocaleDateString('en-IN'), status: 'Received' }, ...all])
      setCart([])
      return id
    },
    setOrderStatus: (id: string, status: OrderStatus) => setOrders((all) => all.map((o) => (o.id === id ? { ...o, status } : o))),
    editProduct: (id: string, patch: Override) => setOverrides((o) => ({ ...o, [id]: { ...o[id], ...patch } })),
    reset: () => { setCart([]); setOrders([]); setOverrides({}); setWishlist([]) },
  }
}

const Ctx = createContext<ReturnType<typeof useStoreValue> | null>(null)
export function StoreProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={useStoreValue()}>{children}</Ctx.Provider>
}
export function useStore() {
  const s = useContext(Ctx)
  if (!s) throw new Error('StoreProvider missing')
  return s
}
