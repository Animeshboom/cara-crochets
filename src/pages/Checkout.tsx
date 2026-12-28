import { useRef, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { cartCount, cartTotal } from '../lib/cart'
import { inr } from '../lib/money'
import { useSeo } from '../hooks/seo'
import { useStore } from '../state/store'

const FIELDS = [
  { name: 'name', label: 'Full name', type: 'text', pattern: '.*\\S.*' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'phone', label: 'Phone (10 digits)', type: 'tel', pattern: '[0-9]{10}' },
  { name: 'address', label: 'Address', type: 'text', pattern: '.*\\S.*' },
  { name: 'city', label: 'City', type: 'text', pattern: '.*\\S.*' },
  { name: 'pin', label: 'PIN code (6 digits)', type: 'text', pattern: '[0-9]{6}' },
]

export default function Checkout() {
  const { cart, byId, prices, placeOrder } = useStore()
  const navigate = useNavigate()
  useSeo({ title: 'Demo checkout', description: 'A simulated checkout. No payment is taken.', path: '/checkout' })
  // Placing an order empties the cart before the route changes; do not redirect to the cart then.
  const placed = useRef(false)
  if (!cart.length) return placed.current ? null : <Navigate to="/cart" replace />
  const total = cartTotal(cart, prices)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    // Only name and city are kept (in this browser) so the admin demo can list the order.
    placed.current = true
    const id = placeOrder({ name: String(data.get('name')).trim(), city: String(data.get('city')).trim(), items: cartCount(cart), total })
    navigate(`/order/${id}`, { replace: true })
  }

  return (
    <div className="wrap py-10">
      <h1>Demo checkout</h1>
      <p className="note mt-4">This is a simulation. No money is charged and nothing is sent anywhere. Please use made-up details.</p>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
        <form onSubmit={submit} className="panel grid gap-4 sm:grid-cols-2">
          {FIELDS.map((f) => (
            <label key={f.name} className={`text-sm font-semibold ${f.name === 'address' ? 'sm:col-span-2' : ''}`}>
              {f.label}
              <input name={f.name} type={f.type} pattern={f.pattern} required maxLength={f.name === 'address' ? 200 : 80} autoComplete="off" className="mt-1 font-normal" />
            </label>
          ))}
          <fieldset className="sm:col-span-2">
            <legend className="text-sm font-semibold">Payment (simulated)</legend>
            {['Simulated online payment', 'Simulated cash on delivery'].map((m, i) => (
              <label key={m} className="mt-2 flex items-center gap-2"><input type="radio" name="payment" value={m} defaultChecked={i === 0} />{m}</label>
            ))}
          </fieldset>
          <button type="submit" className="btn sm:col-span-2">Place demo order</button>
        </form>
        <aside className="panel">
          <h2 className="text-xl!">Your items</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {cart.map((l) => (
              <li key={l.id + l.size} className="flex justify-between gap-3">
                <span>{byId.get(l.id)!.name}{l.size && ` (${l.size})`} × {l.qty}</span><span>{inr(prices[l.id] * l.qty)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex justify-between border-t border-neutral-200 pt-3 font-bold"><span>Items total</span><span>{inr(total)}</span></p>
          <p className="mt-2 text-sm text-neutral-600">Delivery and any applicable taxes not included.</p>
        </aside>
      </div>
    </div>
  )
}
