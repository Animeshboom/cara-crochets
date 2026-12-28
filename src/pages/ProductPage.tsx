import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Gallery from '../components/Gallery'
import ProductCard, { Price } from '../components/ProductCard'
import Reveal from '../components/Reveal'
import WishButton from '../components/WishButton'
import { imageOf } from '../data/products'
import { magnetic } from '../hooks/motion'
import { SITE_URL, useSeo } from '../hooks/seo'
import { MAX_QTY } from '../lib/cart'
import { useStore, type StoreProduct } from '../state/store'
import { useUI } from '../state/ui'
import NotFound from './NotFound'

export default function ProductPage() {
  const { id = '' } = useParams()
  const product = useStore().byId.get(id)
  // key resets size and quantity when moving between products
  return product ? <Detail key={id} product={product} /> : <NotFound />
}

function Detail({ product }: { product: StoreProduct }) {
  const { products, add } = useStore()
  const [size, setSize] = useState('')
  const [qty, setQty] = useState(1)
  const [message, setMessage] = useState('')
  const { toast } = useUI()
  useSeo({
    title: product.name,
    description: `${product.description} Handmade by Cara Crochets.`,
    path: `/product/${product.id}`,
    image: imageOf(product.id),
    // No offers, availability or ratings: this is a demo with demo prices.
    jsonLd: { '@context': 'https://schema.org', '@type': 'Product', name: product.name, description: product.description, image: SITE_URL + imageOf(product.id), category: product.category, brand: { '@type': 'Brand', name: 'Cara Crochets' } },
  })
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  const addToCart = () => {
    if (product.sizes && !size) return setMessage('Choose a size first.')
    add(product.id, size, qty)
    setMessage('Added to cart.')
    toast(`${product.name} added to cart`)
  }

  return (
    <div className="wrap py-8">
      <Link to="/shop" className="text-sm font-semibold text-pink underline">Back to shop</Link>
      <div className="mt-5 grid gap-8 md:grid-cols-2">
        <Gallery id={product.id} name={product.name} />
        <div>
          <nav aria-label="Breadcrumb" className="mb-3 text-sm text-neutral-600"><Link to="/shop" className="nav-link">Shop</Link> / <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="nav-link">{product.category}</Link></nav>
          <h1>{product.name}</h1>
          <Price product={product} className="mt-3 text-2xl" />
          <p className="mt-4 max-w-prose">{product.description}</p>

          {product.sizes ? (
            <fieldset className="mt-6">
              <legend className="text-sm font-semibold">Size</legend>
              <div className="mt-2 flex gap-2">
                {product.sizes.map((s) => (
                  <button key={s} type="button" aria-pressed={size === s} onClick={() => { setSize(s); setMessage('') }}
                    className={`size-11 cursor-pointer rounded-full border font-semibold ${size === s ? 'border-pink bg-pink text-white' : 'border-neutral-300'}`}>{s}</button>
                ))}
              </div>
            </fieldset>
          ) : product.category === 'Cardigans' ? (
            <p className="mt-6 text-sm text-neutral-600">Size is confirmed with you after ordering.</p>
          ) : null}

          <div className="mt-6 flex flex-wrap items-end gap-3">
            <label className="text-sm font-semibold">Quantity
              <select value={qty} onChange={(e) => setQty(Number(e.target.value))} className="mt-1 w-24! font-normal">
                {Array.from({ length: MAX_QTY }, (_, i) => <option key={i}>{i + 1}</option>)}
              </select>
            </label>
            <button {...magnetic} type="button" className="btn" disabled={product.soldOut} onClick={addToCart}>{product.soldOut ? 'Sold out' : 'Add to cart'}</button>
            <WishButton product={product} className="border border-neutral-300" />
          </div>
          <p className="mt-3 min-h-6 text-sm font-semibold text-pink-dark">
            {message} {message === 'Added to cart.' && <Link to="/cart" className="underline">View cart</Link>}
          </p>
          <p className="note mt-4">The current store policy lists items bought on sale as final sale. Delivery charges and any applicable taxes are not included in this price.</p>
        </div>
      </div>
      <h2 className="mt-14">More in {product.category.toLowerCase()}</h2>
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">{related.map((p, i) => <Reveal key={p.id} delay={i * 80}><ProductCard product={p} /></Reveal>)}</div>
    </div>
  )
}
