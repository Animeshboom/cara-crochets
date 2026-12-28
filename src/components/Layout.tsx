import { Suspense, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { COLLECTIONS } from '../data/collections'
import { CATEGORIES } from '../data/products'
import { cartCount } from '../lib/cart'
import { useStore } from '../state/store'
import { useUI } from '../state/ui'
import CartDrawer from './CartDrawer'
import Icon from './Icons'
import '../styles/header.css'

const NAV = [['/', 'Home'], ['/shop', 'Shop'], ['/web-development', 'Web Development'], ['/admin', 'Admin Demo']] as const

const MENUS = {
  shop: { label: 'Shop', items: [['/shop', 'All products'], ...CATEGORIES.map((c) => [`/shop?category=${encodeURIComponent(c)}`, c])] },
  collections: { label: 'Collections', items: COLLECTIONS.map((c) => [`/shop?collection=${c.slug}`, c.label]) },
}

export default function Layout() {
  const { cart, wishlist } = useStore()
  const { setCartOpen } = useUI()
  const { pathname, hash, key, state } = useLocation()
  const [open, setOpen] = useState(false)
  const [drop, setDrop] = useState<keyof typeof MENUS | null>(null)
  const count = cartCount(cart)

  useEffect(() => { setOpen(false); setDrop(null); setCartOpen(false) }, [key, setCartOpen])
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    // Shop filters change the address but should leave the page where it is.
    else if (!state?.keepScroll) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])

  const link = ({ isActive }: { isActive: boolean }) => `nav-link ${isActive ? 'active text-pink' : 'hover:text-pink'}`

  const menu = (id: keyof typeof MENUS) => (
    <div className="relative flex items-center gap-[0.5em]"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setDrop(id)} onPointerLeave={(e) => e.pointerType === 'mouse' && setDrop(null)}
      onKeyDown={(e) => e.key === 'Escape' && setDrop(null)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setDrop((d) => (d === id ? null : d))}>
      {id === 'shop' && <NavLink to="/shop" className={link}>Shop</NavLink>}
      <button type="button" aria-label={id === 'shop' ? 'Show shop categories' : 'Show collections'} aria-expanded={drop === id}
        onClick={() => setDrop(drop === id ? null : id)} className="hover:text-pink">
        {id === 'collections' && 'Collections'}
        <span className={`hd-caret transition-transform ${drop === id ? 'rotate-180' : ''}`} aria-hidden="true">▼</span>
      </button>
      {drop === id && (
        <div className="dropdown absolute top-full -left-3 w-52 pt-3 text-sm font-normal">
          <ul className="rounded-2xl border border-neutral-200 bg-white p-2 shadow-xl">
            {MENUS[id].items.map(([to, label]) => <li key={to}><Link to={to} className="block rounded-lg px-3 py-2 hover:bg-blush hover:text-pink">{label}</Link></li>)}
          </ul>
        </div>
      )}
    </div>
  )

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:p-3">Skip to content</a>
      <p className="hd-bar"><Icon name="heart" />Demo Website. No Real Orders or Payments are Taken.</p>
      <header className="hd">
        <div className="hd-row">
          <Link to="/" className="hd-logo shrink-0"><img src="/images/logo.webp" alt="Cara Crochets home" width="87" height="48" /></Link>
          <nav aria-label="Main" className="hd-nav">
            <NavLink to="/" end className={link}>Home</NavLink>
            {menu('shop')}
            {menu('collections')}
            <NavLink to="/web-development" className={link}>Web Development</NavLink>
            <NavLink to="/admin" className={link}>Admin Demo</NavLink>
          </nav>
          <div className="hd-actions">
            <Link to="/shop" state={{ focusSearch: true }} aria-label="Search products" className="hd-icon"><Icon name="search" /></Link>
            <Link to="/shop?saved=1" aria-label={`Wishlist, ${wishlist.length} saved`} className="hd-icon">
              <Icon name="heart" filled={wishlist.length > 0} />
              {wishlist.length > 0 && <span className="hd-count">{wishlist.length}</span>}
            </Link>
            <button type="button" className="hd-cart" aria-label={`Cart (${count})`} aria-haspopup="dialog" onClick={() => setCartOpen(true)}>
              <Icon name="cart" />
              <span key={count} className={count ? 'bump inline-block' : 'inline-block'}><span className="hd-cart-word">Cart </span>({count})</span>
            </button>
            <button type="button" className="hd-menu" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label="Main mobile" className="dropdown wrap flex max-h-[70vh] flex-col overflow-y-auto border-t border-neutral-200 pb-3 lg:hidden">
            {NAV.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className={(s) => `py-3 text-sm font-semibold ${link(s)}`}>{label}</NavLink>)}
            <div className="mt-2 flex flex-wrap gap-2">
              {COLLECTIONS.map((c) => <Link key={c.slug} to={`/shop?collection=${c.slug}`} className="rounded-full bg-mist px-3 py-2 text-sm">{c.label}</Link>)}
            </div>
          </nav>
        )}
      </header>
      <main id="main" className="min-h-screen flex-1">
        <Suspense fallback={<div className="wrap py-10" aria-busy="true"><div className="skeleton h-10 w-64 rounded" /><div className="skeleton mt-6 h-96 rounded-2xl" /></div>}>
          <div key={pathname} className="page"><Outlet /></div>
        </Suspense>
      </main>
      <CartDrawer />
      <div className="scallop mt-16 rotate-180" style={{ ['--edge' as string]: 'var(--color-plum)' }} aria-hidden="true" />
      <footer className="bg-plum text-sm text-blush">
        <div className="wrap grid gap-8 py-10 sm:grid-cols-3">
          <div>
            <p className="font-display text-xl text-white">Cara Crochets</p>
            <p className="mt-2">Handcrafted with love.</p>
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
              <Link to="/shop" className="nav-link py-1">Shop</Link>
              <Link to="/#story" className="nav-link py-1">Our story</Link>
              <Link to="/web-development" className="nav-link py-1">Web development</Link>
            </p>
          </div>
          <div>
            <p className="font-semibold text-white">Contact, as listed on caracrochets.com</p>
            <p className="mt-2">Bhubaneswar<br />7846948818<br /><span className="break-all">caracrochet1@gmail.com</span></p>
          </div>
          <div>
            <p className="font-semibold text-white">About this demo</p>
            <p className="mt-2">A design preview by Animesh Ray. Demo prices, sample analytics, simulated checkout.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
