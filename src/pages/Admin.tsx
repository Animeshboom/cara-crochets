import { useState } from 'react'
import { CATEGORY_SHARE, MONTHLY_SALES, SAMPLE_ORDERS } from '../data/sampleAnalytics'
import { useSeo } from '../hooks/seo'
import { inr } from '../lib/money'
import { ORDER_STATUSES, useStore, type OrderStatus } from '../state/store'

const TABS = ['Overview', 'Orders', 'Products'] as const

export default function Admin() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Overview')
  const { orders, products, setOrderStatus, editProduct, reset } = useStore()
  useSeo({ title: 'Admin demo', description: 'A preview dashboard with sample analytics.', path: '/admin' })

  return (
    <div className="wrap py-10">
      <h1>Admin demo</h1>
      <p className="note mt-4">A preview with no login. Changes are saved only in this browser. A live version would need secure sign-in and a server.</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {TABS.map((t) => <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)} className={tab === t ? 'btn' : 'btn-ghost'}>{t}</button>)}
      </div>
      <div className="mt-6">
        {tab === 'Overview' && <Overview />}

        {tab === 'Orders' && (orders.length ? (
          <ul className="grid gap-3">
            {orders.map((o) => (
              <li key={o.id} className="panel flex flex-wrap items-center justify-between gap-3">
                <div><p className="font-semibold">{o.id}</p><p className="text-sm text-neutral-600">{o.date}, {o.name}, {o.city}. Items: {o.items}</p></div>
                <p className="font-bold">{inr(o.total)}</p>
                <select aria-label={`Status of ${o.id}`} value={o.status} onChange={(e) => setOrderStatus(o.id, e.target.value as OrderStatus)} className="w-40!">
                  {ORDER_STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </li>
            ))}
          </ul>
        ) : <p className="panel">No demo orders yet. Place one through the checkout and it will appear here.</p>)}

        {tab === 'Products' && (
          <ul className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200">
            {products.map((p) => (
              <li key={p.id} className="flex flex-wrap items-center gap-3 p-3">
                <span className="min-w-40 flex-1 font-semibold">{p.name}</span>
                <label className="flex items-center gap-2 text-sm">Price ₹
                  <input type="number" min={1} max={100000} key={p.price} defaultValue={p.price} aria-label={`Price of ${p.name}`} className="w-28!"
                    onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur() }}
                    onBlur={(e) => {
                      const n = Math.floor(Number(e.target.value))
                      if (n >= 1 && n <= 100000) editProduct(p.id, { price: n })
                      else e.target.value = String(p.price)
                    }} />
                </label>
                <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" checked={p.soldOut} onChange={(e) => editProduct(p.id, { soldOut: e.target.checked })} />Sold out</label>
              </li>
            ))}
          </ul>
        )}
      </div>
      <button type="button" className="mt-8 min-h-11 cursor-pointer text-sm font-semibold text-pink underline" onClick={() => { if (confirm('Clear the cart, demo orders and product edits in this browser?')) reset() }}>Reset demo data</button>
    </div>
  )
}

function Overview() {
  const total = MONTHLY_SALES.reduce((n, m) => n + m.revenue, 0)
  const max = Math.max(...MONTHLY_SALES.map((m) => m.revenue))
  const [active, setActive] = useState(MONTHLY_SALES.length - 1)
  const stats = [['Revenue, 6 months', inr(total)], ['Orders, 6 months', String(SAMPLE_ORDERS)], ['Average order', inr(Math.round(total / SAMPLE_ORDERS))]]
  return (
    <>
      <p className="text-sm font-semibold text-pink-dark">Sample analytics with invented figures, not real sales.</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {stats.map(([label, value]) => <div key={label} className="panel"><p className="text-sm text-neutral-600">{label}</p><p className="mt-1 text-3xl font-semibold">{value}</p></div>)}
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[2fr_1fr]">
        <figure className="panel">
          <figcaption className="font-semibold">Sample monthly revenue</figcaption>
          <p className="mt-1 text-sm" aria-live="polite">{MONTHLY_SALES[active].month}: {inr(MONTHLY_SALES[active].revenue)}</p>
          <div className="mt-4 flex h-48 items-end gap-2 border-b border-neutral-300">
            {MONTHLY_SALES.map((m, i) => (
              <button key={m.month} type="button" aria-label={`${m.month}: ${inr(m.revenue)}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} className="flex h-full flex-1 cursor-pointer items-end justify-center">
                <span className={`w-full max-w-10 rounded-t ${i === active ? 'bg-plum' : 'bg-pink'}`} style={{ height: `${(m.revenue / max) * 100}%` }} />
              </button>
            ))}
          </div>
          <div className="mt-1 flex gap-2 text-center text-xs text-neutral-600">{MONTHLY_SALES.map((m) => <span key={m.month} className="flex-1">{m.month}</span>)}</div>
        </figure>
        <div className="panel">
          <p className="font-semibold">Sample sales by category</p>
          {CATEGORY_SHARE.map((c) => (
            <div key={c.label} className="mt-4 text-sm">
              <p className="flex justify-between"><span>{c.label}</span><span>{c.percent}%</span></p>
              <div className="mt-1 h-2 rounded bg-mist"><div className="h-2 rounded bg-pink" style={{ width: `${c.percent}%` }} /></div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
