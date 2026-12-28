import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { cartTotal } from '../lib/cart'
import { inr } from '../lib/money'
import { useStore } from '../state/store'
import { useUI } from '../state/ui'
import Img from './Img'

export default function CartDrawer() {
  const { cart, byId, prices, remove } = useStore()
  const { cartOpen, setCartOpen } = useUI()
  const ref = useRef<HTMLDialogElement>(null)
  const close = () => setCartOpen(false)

  useEffect(() => {
    const d = ref.current
    if (cartOpen && !d?.open) d?.showModal()
    if (!cartOpen && d?.open) d.close()
  }, [cartOpen])

  return (
    // <dialog> supplies focus trapping and Escape; a click on the backdrop targets the dialog itself.
    <dialog ref={ref} className="drawer" aria-label="Your cart" onClose={close} onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-neutral-200 p-4">
          <h2 className="text-xl!">Your cart</h2>
          <button type="button" className="btn-ghost" onClick={close}>Close</button>
        </div>
        {cart.length === 0 ? (
          <div className="p-6 text-center">
            <p>Your cart is empty.</p>
            <Link to="/shop" className="btn mt-4" onClick={close}>Browse the shop</Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-neutral-200 overflow-y-auto px-4">
              {cart.map((l) => (
                <li key={l.id + l.size} className="flex gap-3 py-3">
                  <Img id={l.id} sizes="80px" className="size-20 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1 text-sm">
                    <p className="font-semibold">{byId.get(l.id)!.name}</p>
                    <p className="text-neutral-600">{l.size && `Size ${l.size}, `}{l.qty} × {inr(prices[l.id])}</p>
                    <button type="button" className="min-h-9 cursor-pointer font-semibold text-pink underline" onClick={() => remove(l.id, l.size)}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-neutral-200 p-4">
              <p className="flex justify-between font-bold"><span>Items total</span><span>{inr(cartTotal(cart, prices))}</span></p>
              <p className="mt-1 text-xs text-neutral-600">Delivery and any applicable taxes not included.</p>
              <Link to="/checkout" className="btn mt-3 w-full" onClick={close}>Go to demo checkout</Link>
              <Link to="/cart" className="btn-ghost mt-2 w-full justify-center" onClick={close}>View full cart</Link>
            </div>
          </>
        )}
      </div>
    </dialog>
  )
}
