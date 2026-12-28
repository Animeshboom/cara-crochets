import { Link } from 'react-router-dom'
import { inr } from '../lib/money'
import type { StoreProduct } from '../state/store'
import { useStore } from '../state/store'
import { useUI } from '../state/ui'
import Icon from './Icons'
import Img from './Img'
import { Badges } from './ProductCard'
import WishButton from './WishButton'

export default function ShopCard({ product }: { product: StoreProduct }) {
  const { add } = useStore()
  const { toast } = useUI()
  const addOne = () => {
    add(product.id, '', 1)
    toast(`${product.name} added to cart`)
  }
  return (
    <article className="sp-card">
      <Link to={`/product/${product.id}`} className="sp-photo" tabIndex={-1} aria-hidden="true">
        <Img id={product.id} sizes="(min-width: 1180px) 240px, 45vw" className="size-full object-cover" />
      </Link>
      <Badges product={product} />
      <WishButton product={product} className="sp-wish" />
      <div className="sp-info">
        <h3><Link to={`/product/${product.id}`}>{product.name}</Link></h3>
        <p className="sp-price">
          <strong>{inr(product.price)}</strong>
          {product.listPrice > product.price && <s>{inr(product.listPrice)}</s>}
        </p>
        {product.soldOut ? <button type="button" className="sp-add" disabled>Sold out</button>
          : product.sizes ? <Link to={`/product/${product.id}`} className="sp-add">Choose size</Link>
          : <button type="button" className="sp-add" onClick={addOne}><Icon name="cart" className="size-4" />Add to Cart</button>}
      </div>
    </article>
  )
}
