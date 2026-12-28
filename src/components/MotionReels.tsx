import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { imageOf } from '../data/products'
import '../styles/reels.css'

// Moving clips made from the shop's own product photos. They are not video files.
const REELS = [
  { slug: 'cardigans', label: 'Cardigans', photos: [['sunflower-cardigan', 1], ['rose-cardigan', 1], ['daisy-cardigan', 1]] },
  { slug: 'flowers', label: 'Crochet Flowers', photos: [['mini-sunflower', 1], ['red-rose', 1], ['lily', 1]] },
  { slug: 'sweaters', label: 'Sweaters', photos: [['heart-sweater', 1], ['heart-sweater', 2], ['heart-sweater', 3]] },
  { slug: 'accessories', label: 'Accessories', photos: [['granny-square-shawl', 1], ['flower-mate', 1], ['granny-square-shawl', 1]] },
] as const

export default function MotionReels() {
  const [paused, setPaused] = useState(false)
  return (
    <section aria-labelledby="reels" className="wrap mt-20">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 id="reels">See Our Pieces in Motion</h2>
          <p className="mt-1 text-sm text-neutral-600">Moving product photos, not video.</p>
        </div>
        <button type="button" className="shrink-0 cursor-pointer rounded-full border border-pink px-4 py-2 text-sm font-semibold text-pink" aria-pressed={paused} onClick={() => setPaused(!paused)}>
          {paused ? 'Play' : 'Pause'}
        </button>
      </div>
      <ul className={`reels ${paused ? 'is-paused' : ''}`}>
        {REELS.map((reel, r) => (
          <li key={reel.slug}>
            <Link to={`/shop?collection=${reel.slug}`} className="reel">
              {reel.photos.map(([id, n], i) => (
                // Each photo holds for 3s; the negative delay puts them in turn from the first frame.
                <img key={i} src={imageOf(id, n)} alt="" loading="lazy" style={{ '--delay': `${i * 3 - 9 - r * 0.7}s` } as CSSProperties} />
              ))}
              <span>{reel.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
