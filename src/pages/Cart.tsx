import { Link } from 'react-router-dom'
import { imageOf } from '../data/products'
import { cartTotal, MAX_QTY } from '../lib/cart'
import { inr } from '../lib/money'
import { useSeo } from '../hooks/seo'
import { useStore } from '../state/store'

export default function Cart() {
  const { cart, byId, prices, setQuantity, remove } = useStore()
  useSeo({ title: 'Your cart', description: 'Items in your demo cart.', path: '/cart' })
  if (!cart.length)
    return (
      <div className="wrap py-16 text-center">
        <h1>Your cart is empty</h1>
        <Link to="/shop" className="btn mt-6">Browse the shop</Link>
      </div>
    )
  const total = cartTotal(cart, prices)
  return (
    <div className="wrap py-10">
      <h1>Your cart</h1>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
        <ul className="divide-y divide-neutral-200">
          {cart.map((l) => {
            const p = byId.get(l.id)!
            return (
              <li key={l.id + l.size} className="flex gap-4 py-4">
                <img src={imageOf(l.id, 1, true)} alt={p.name} className="size-24 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <Link to={`/product/${l.id}`} className="font-semibold">{p.name}</Link>
                  <p className="text-sm text-neutral-600">{l.size && `Size ${l.size}, `}{inr(p.price)} each</p>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <select aria-label={`Quantity of ${p.name} ${l.size}`} value={l.qty} onChange={(e) => setQuantity(l.id, l.size, Number(e.target.value))} className="w-20!">
                      {Array.from({ length: MAX_QTY }, (_, i) => <option key={i}>{i + 1}</option>)}
                    </select>
                    <button type="button" className="min-h-11 cursor-pointer text-sm font-semibold text-pink underline" onClick={() => remove(l.id, l.size)}>Remove</button>
                    <span className="ml-auto font-bold">{inr(p.price * l.qty)}</span>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
        <aside className="panel">
          <h2 className="text-xl!">Order summary</h2>
          <p className="mt-4 flex justify-between font-bold"><span>Items total</span><span>{inr(total)}</span></p>
          <p className="mt-2 text-sm text-neutral-600">Delivery charges and any applicable taxes are not included. They are yet to be confirmed.</p>
          <Link to="/checkout" className="btn mt-5 w-full">Go to demo checkout</Link>
        </aside>
      </div>
    </div>
  )
}
