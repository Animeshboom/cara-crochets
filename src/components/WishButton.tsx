import { useStore, type StoreProduct } from '../state/store'
import { useUI } from '../state/ui'
import { Heart } from './Art'

export default function WishButton({ product, className = '' }: { product: StoreProduct; className?: string }) {
  const { wishlist, toggleWish } = useStore()
  const { toast } = useUI()
  const saved = wishlist.includes(product.id)
  return (
    <button type="button" aria-pressed={saved} aria-label={`Save ${product.name} to wishlist`}
      onClick={() => { toggleWish(product.id); toast(saved ? 'Removed from wishlist' : 'Saved to wishlist') }}
      className={`grid size-11 cursor-pointer place-items-center rounded-full bg-white/95 text-pink shadow-sm transition-transform active:scale-90 ${saved ? 'pop' : ''} ${className}`}>
      <Heart filled={saved} />
    </button>
  )
}
