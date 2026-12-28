import { useEffect, useRef, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import Icon, { type IconName } from '../components/Icons'
import ShopCard from '../components/ShopCard'
import ShopDecor from '../components/ShopDecor'
import ShopFilters, { type Filters } from '../components/ShopFilters'
import { COLLECTIONS } from '../data/collections'
import { useSeo } from '../hooks/seo'
import { useStore } from '../state/store'
import '../styles/shop.css'

const ICONS: Record<string, IconName> = { flowers: 'flower', sweaters: 'shirt', cardigans: 'cardigan', gifts: 'gift', accessories: 'ring' }
/** The header menu links by catalogue category; each one matches a collection. */
const BY_CATEGORY: Record<string, string> = { Flowers: 'flowers', Cardigans: 'cardigans', 'Shawls and mats': 'accessories' }

export default function Shop() {
  const { products, wishlist } = useStore()
  const [params, setParams] = useSearchParams()
  const { state, key } = useLocation()
  const searchBox = useRef<HTMLInputElement>(null)
  const [panel, setPanel] = useState(() => window.matchMedia('(min-width: 900px)').matches)
  // The header search icon lands here and puts the cursor in the search box.
  useEffect(() => { if (state?.focusSearch) requestAnimationFrame(() => searchBox.current?.focus()) }, [state, key])

  const q = params.get('q') ?? ''
  const sort = params.get('sort') ?? ''
  const view = params.get('view') === 'list' ? 'list' : 'grid'
  const saved = params.get('saved') === '1'
  const fromCategory = BY_CATEGORY[params.get('category') ?? '']
  const chosen = (params.get('collection') ?? fromCategory ?? '').split(',').filter((s) => COLLECTIONS.some((c) => c.slug === s))
  const single = chosen.length === 1 ? COLLECTIONS.find((c) => c.slug === chosen[0]) : undefined

  const prices = products.map((p) => p.price)
  const bounds: [number, number] = [Math.floor(Math.min(...prices) / 50) * 50, Math.ceil(Math.max(...prices) / 50) * 50]
  const price = (name: string, fallback: number) => Math.min(bounds[1], Math.max(bounds[0], Number(params.get(name) ?? fallback) || fallback))
  const applied: Filters = { collections: chosen, min: price('min', bounds[0]), max: price('max', bounds[1]), stock: (params.get('stock') ?? '').split(',').filter(Boolean) }

  useSeo({
    title: saved ? 'Your wishlist' : single ? single.label : 'Shop crochet cardigans, flowers and gifts',
    description: single ? `Browse ${single.label.toLowerCase()} from Cara Crochets, made by hand.` : 'Browse handmade crochet cardigans, shawls and flowers from Cara Crochets.',
    path: single ? `/shop?collection=${single.slug}` : '/shop',
  })

  /** Updates the address without jumping to the top. */
  const set = (changes: Record<string, string>) => {
    const next = new URLSearchParams(params)
    if ('collection' in changes) next.delete('category')
    for (const [name, value] of Object.entries(changes)) {
      if (value) next.set(name, value)
      else next.delete(name)
    }
    setParams(next, { replace: true, state: { keepScroll: true } })
  }

  const ids = new Set(COLLECTIONS.filter((c) => chosen.includes(c.slug)).flatMap((c) => c.ids))
  const list = products.filter((p) =>
    (!chosen.length || ids.has(p.id)) &&
    (!saved || wishlist.includes(p.id)) &&
    p.price >= applied.min && p.price <= applied.max &&
    (!applied.stock.length || applied.stock.includes(p.soldOut ? 'out' : 'in')) &&
    p.name.toLowerCase().includes(q.trim().toLowerCase()))
  if (sort === 'low') list.sort((a, b) => a.price - b.price)
  if (sort === 'high') list.sort((a, b) => b.price - a.price)


  const pill = (active: boolean, label: string, icon: IconName, onClick: () => void) => (
    <button key={label} type="button" aria-pressed={active} onClick={onClick} className="sp-pill"><Icon name={icon} className="size-5" />{label}</button>
  )

  return (
    <div className="sp">
      <ShopDecor />
      <div className="sp-inner">
        <header className="sp-banner">
          {(['l', 'r'] as const).map((side) => (
            <svg key={side} className={`sp-thread sp-thread-${side}`} viewBox="0 0 150 60" fill="none" stroke="#e5487f" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M2 46C30 58 56 46 74 34C60 26 50 14 62 10C70 8 74 14 76 20C80 10 92 8 94 17C96 26 82 32 74 34C100 30 120 40 148 34" />
            </svg>
          ))}
          <h1>{saved ? <>Your <em>Wishlist</em></> : <>Shop Our Crochet <em>Collection</em></>}</h1>
          <p>Handmade with love, crafted for every occasion.</p>
        </header>

        <div className="sp-pills" role="group" aria-label="Collections">
          {pill(!chosen.length && !saved, 'All Products', 'grid', () => set({ collection: '', saved: '' }))}
          {COLLECTIONS.map((c) => pill(single?.slug === c.slug, c.label, ICONS[c.slug], () => set({ collection: c.slug, saved: '' })))}
        </div>

        <div className="sp-tools">
          <label className="sp-search">
            <Icon name="search" className="size-5" />
            <input ref={searchBox} type="search" aria-label="Search" placeholder="Search for crochet products..." value={q} onChange={(e) => set({ q: e.target.value })} />
          </label>
          <button type="button" className="sp-filter-btn" aria-expanded={panel} aria-controls="shop-filters" onClick={() => setPanel(!panel)}>
            <Icon name="filter" className="size-4" />Filter
          </button>
          <label className="sp-sort">Sort by:
            <select value={sort} onChange={(e) => set({ sort: e.target.value })}>
              <option value="">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </label>
          <div className="sp-views" role="group" aria-label="View">
            {(['grid', 'list'] as const).map((v) => (
              <button key={v} type="button" aria-label={`${v === 'grid' ? 'Grid' : 'List'} view`} aria-pressed={view === v} onClick={() => set({ view: v === 'list' ? v : '' })}>
                <Icon name={v} className="size-5" />
              </button>
            ))}
          </div>
        </div>

        <div className={`sp-body ${panel ? 'has-panel' : ''}`}>
          <aside id="shop-filters" hidden={!panel}>
            <ShopFilters key={JSON.stringify(applied)} products={products} applied={applied} bounds={bounds}
              onApply={(f) => set({
                collection: f.collections.join(','), saved: saved ? '1' : '',
                min: f.min > bounds[0] ? String(f.min) : '', max: f.max < bounds[1] ? String(f.max) : '', stock: f.stock.join(','),
              })} />
          </aside>
          <div>
            <h2 className="sr-only">Products</h2>
            {list.length ? (
              <div className={`sp-grid ${view === 'list' ? 'is-list' : ''}`}>
                {list.map((p) => <ShopCard key={p.id} product={p} />)}
              </div>
            ) : (
              <div className="panel text-center">
                <p>{saved && !wishlist.length ? 'Tap the heart on a product to save it here.' : 'Nothing matches those filters.'}</p>
                <button type="button" className="btn mt-4" onClick={() => setParams({})}>{saved ? 'Browse all products' : 'Clear filters'}</button>
              </div>
            )}
          </div>
        </div>

        <p className="sp-count" aria-live="polite">{list.length} {list.length === 1 ? 'product' : 'products'}</p>
        <p className="sp-note">Demo prices, copied from caracrochets.com in December 2026.</p>
      </div>
    </div>
  )
}
