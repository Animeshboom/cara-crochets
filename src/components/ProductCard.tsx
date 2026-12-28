import { Link } from 'react-router-dom'
import { LABELS } from '../data/collections'
import { photosOf } from '../data/products'
import { pointerVars } from '../hooks/motion'
import { inr } from '../lib/money'
import type { StoreProduct } from '../state/store'
import Img from './Img'
import WishButton from './WishButton'

export function Price({ product, className = '' }: { product: StoreProduct; className?: string }) {
  return (
    <p className={`flex flex-wrap items-baseline gap-x-2 ${className}`}>
      <span className="font-bold text-pink">{inr(product.price)}</span>
      {product.listPrice > product.price && <s className="text-sm text-neutral-500">{inr(product.listPrice)}</s>}
    </p>
  )
}

export function Badges({ product }: { product: StoreProduct }) {
  const off = Math.round((1 - product.price / product.listPrice) * 100)
  const label = product.soldOut ? 'Sold out' : LABELS[product.id]
  return (
    <span className="pointer-events-none absolute top-3 left-3 z-10 flex flex-col items-start gap-1 text-xs font-bold">
      {label && <span className="rounded-full bg-plum px-3 py-1 text-white">{label}</span>}
      {off > 0 && <span className="badge-sale rounded-full bg-pink px-3 py-1 text-white">{off}% off</span>}
    </span>
  )
}

export default function ProductCard({ product }: { product: StoreProduct }) {
  const hasSecond = photosOf(product.id).length > 1
  return (
    <article className="group relative">
      <Link to={`/product/${product.id}`} className="block">
        <div {...pointerVars} className="tilt relative aspect-4/5 overflow-hidden rounded-2xl bg-mist">
          <Img id={product.id} alt={product.name} className="size-full object-cover transition duration-500 group-hover:scale-105" />
          {hasSecond && <Img id={product.id} n={2} className="hover-photo absolute inset-0 size-full object-cover" />}
          <Badges product={product} />
        </div>
        <h3 className="mt-3 text-base! group-hover:text-pink">{product.name}</h3>
        <Price product={product} />
      </Link>
      <WishButton product={product} className="absolute top-3 right-3 z-10" />
    </article>
  )
}
