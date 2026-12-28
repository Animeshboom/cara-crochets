import { useState, type ReactNode } from 'react'
import { COLLECTIONS } from '../data/collections'
import { inr } from '../lib/money'
import type { StoreProduct } from '../state/store'
import Icon from './Icons'

export interface Filters { collections: string[]; min: number; max: number; stock: string[] }

const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value])

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details open className="sp-group">
      <summary>{title}</summary>
      {children}
    </details>
  )
}

/** Choices are held here until "Apply Filters". The parent re-keys this when the address changes. */
export default function ShopFilters({ products, applied, bounds, onApply }: {
  products: StoreProduct[]; applied: Filters; bounds: [number, number]; onApply: (f: Filters) => void
}) {
  const [draft, setDraft] = useState(applied)
  const [low, high] = bounds
  const at = (v: number) => ((v - low) / (high - low || 1)) * 100
  const soldOut = products.filter((p) => p.soldOut).length

  const check = (checked: boolean, label: string, count: number, onChange: () => void) => (
    <label key={label} className="sp-check">
      <input type="checkbox" checked={checked} onChange={onChange} />
      {label} ({count})
    </label>
  )

  return (
    <form className="sp-filters" aria-label="Filters" onSubmit={(e) => { e.preventDefault(); onApply(draft) }}>
      <h2><Icon name="filter" className="size-4" />Filters</h2>
      <Group title="Category">
        {COLLECTIONS.map((c) => check(draft.collections.includes(c.slug), c.label, products.filter((p) => c.ids.includes(p.id)).length,
          () => setDraft((d) => ({ ...d, collections: toggle(d.collections, c.slug) }))))}
      </Group>
      <Group title="Price Range">
        <div className="sp-range" style={{ background: `linear-gradient(90deg, #f4cbdc ${at(draft.min)}%, var(--color-pink) ${at(draft.min)}% ${at(draft.max)}%, #f4cbdc ${at(draft.max)}%)` }}>
          <input type="range" aria-label="Lowest price" min={low} max={high} step={50} value={draft.min}
            onChange={(e) => setDraft((d) => ({ ...d, min: Math.min(Number(e.target.value), d.max) }))} />
          <input type="range" aria-label="Highest price" min={low} max={high} step={50} value={draft.max}
            onChange={(e) => setDraft((d) => ({ ...d, max: Math.max(Number(e.target.value), d.min) }))} />
        </div>
        <p className="sp-range-text">{inr(draft.min)} – {inr(draft.max)}</p>
      </Group>
      <Group title="Availability">
        {check(draft.stock.includes('in'), 'In Stock', products.length - soldOut, () => setDraft((d) => ({ ...d, stock: toggle(d.stock, 'in') })))}
        {check(draft.stock.includes('out'), 'Out of Stock', soldOut, () => setDraft((d) => ({ ...d, stock: toggle(d.stock, 'out') })))}
      </Group>
      <button type="submit" className="sp-apply">Apply Filters</button>
    </form>
  )
}
