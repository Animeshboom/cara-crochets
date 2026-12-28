import { Link, useParams } from 'react-router-dom'
import { inr } from '../lib/money'
import { useSeo } from '../hooks/seo'
import { useStore } from '../state/store'
import NotFound from './NotFound'

export default function OrderPlaced() {
  const { id } = useParams()
  const order = useStore().orders.find((o) => o.id === id)
  useSeo({ title: 'Demo order placed', description: 'Confirmation for a simulated order.', path: `/order/${id}` })
  if (!order) return <NotFound />
  return (
    <div className="wrap max-w-xl! py-16 text-center">
      <h1>Demo order placed</h1>
      <p className="mt-4">Thank you, {order.name}. Your reference is <strong>{order.id}</strong>: {order.items} {order.items === 1 ? 'item' : 'items'}, {inr(order.total)}.</p>
      <p className="note mt-5">No payment was taken and nothing will be delivered.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to="/shop" className="btn">Keep browsing</Link>
        <Link to="/admin" className="btn-ghost">See it in the admin demo</Link>
      </div>
    </div>
  )
}
