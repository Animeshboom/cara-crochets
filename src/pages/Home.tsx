import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Flower, Yarn } from '../components/Art'
import CategoryGallery from '../components/CategoryGallery'
import Img from '../components/Img'
import MotionReels from '../components/MotionReels'
import PinterestGallery from '../components/PinterestGallery'
import ProductCard, { Price } from '../components/ProductCard'
import Reveal from '../components/Reveal'
import Showcase from '../components/Showcase'
import { BEST_SELLERS, NEW_ARRIVALS, SEASONAL } from '../data/collections'
import { magnetic } from '../hooks/motion'
import { SITE_URL, useSeo } from '../hooks/seo'
import { useStore } from '../state/store'

const GALLERY = ['lily', 'butterfly-cardigan-women', 'calla-lily', 'flower-mate', 'sunflower-stem', 'white-flower-cardigan']

export default function Home() {
  useSeo({
    title: 'Handmade crochet cardigans, flowers and gifts',
    description: 'Discover beautiful crochet creations, thoughtfully handmade for life’s special moments.',
    path: '/',
    jsonLd: { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Cara Crochets (demo)', url: SITE_URL + '/' },
  })
  const { byId } = useStore()
  return (
    <>
      <Showcase />

      <section aria-labelledby="best" className="wrap mt-20">
        <Heading id="best" title="Best Sellers" note="A sample selection for this demo, not based on sales data." to="/shop" />
        <ul className="rail mt-6">
          {BEST_SELLERS.map((id, i) => (
            <li key={id} className="w-[62%] shrink-0 sm:w-64"><Reveal delay={i * 60}><ProductCard product={byId.get(id)!} /></Reveal></li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="new" className="mt-20 bg-mist py-14">
        <div className="wrap">
          <Heading id="new" title="New Arrivals" note="Fresh picks shown for the demo." to="/shop" />
          <div className="mt-6 grid gap-6 md:grid-cols-[1.25fr_1fr]">
            <Reveal className="h-full"><Feature id={NEW_ARRIVALS[0]} /></Reveal>
            <div className="grid grid-cols-2 content-start gap-4 md:gap-6">
              {NEW_ARRIVALS.slice(1).map((id, i) => <Reveal key={id} delay={120 * (i + 1)} className={i ? 'md:mt-16' : ''}><ProductCard product={byId.get(id)!} /></Reveal>)}
            </div>
          </div>
        </div>
      </section>

      <CategoryGallery />

      <section aria-labelledby="season" className="wrap mt-20">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-pink px-6 py-10 text-white sm:px-12">
          <Flower color="#b80062" className="spin absolute -top-12 -right-12 w-48 opacity-70" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_1.4fr]">
            <Reveal>
              <h2 id="season" className="text-white! sm:text-4xl!">Seasonal Collection</h2>
              <p className="mt-3 text-lg">Winter layers: a granny square shawl and flower-covered cardigans.</p>
              <Link {...magnetic} to="/shop?category=Cardigans" className="btn mt-6 bg-white! text-pink!">Shop winter layers</Link>
            </Reveal>
            <ul className="grid grid-cols-3 gap-3">
              {SEASONAL.map((id, i) => (
                <li key={id} className={i === 1 ? 'mt-8' : ''}>
                  <Reveal delay={i * 120}>
                    <Link to={`/product/${id}`} className="block overflow-hidden rounded-t-full rounded-b-2xl border-4 border-white">
                      <Img id={id} alt={byId.get(id)!.name} sizes="(min-width: 1024px) 18vw, 30vw" className="aspect-3/5 w-full object-cover transition duration-500 hover:scale-105" />
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="story" aria-labelledby="craft" className="mt-20 scroll-mt-20">
        <div className="wrap"><h2 id="craft" className="text-center">Our Craftsmanship</h2></div>
        <Yarn className="mt-4 h-20 w-full" />
        <ol className="wrap grid gap-8 md:grid-cols-3">
          {[['mini-sunflower', 'Shape the motif', 'Petals, hearts and squares are each worked as small pieces.'],
            ['granny-square-shawl', 'Join the pieces', 'Motifs are linked edge to edge until they become a garment or shawl.'],
            ['rose-cardigan', 'Finish by hand', 'Borders, cuffs and raised flowers complete the piece.']].map(([id, title, text], i) => (
            <li key={title}>
              <Reveal delay={i * 120} className="text-center">
                <Img id={id} sizes="160px" className={`mx-auto size-40 rounded-[40%_60%_55%_45%] object-cover ${i === 1 ? 'md:rounded-[60%_40%_45%_55%]' : ''}`} />
                <h3 className="mt-4">{i + 1}. {title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm">{text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <MotionReels />

      <PinterestGallery />

      <section aria-labelledby="reviews" className="wrap mt-20">
        <Reveal className="rounded-3xl border-2 border-dashed border-pink/50 bg-blush/50 px-6 py-10 text-center">
          <h2 id="reviews">Customer Testimonials</h2>
          <p className="mx-auto mt-3 max-w-md">No reviews are shown yet. Real customer words will appear here once they have been collected with permission.</p>
        </Reveal>
      </section>

      <section aria-labelledby="gallery" className="wrap mt-20">
        <h2 id="gallery">Instagram Gallery</h2>
        <p className="mt-1 text-sm text-neutral-600">Preview using product photos. The Instagram feed is not connected.</p>
        <ul className="mt-6 grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] md:grid-cols-4">
          {GALLERY.map((id, i) => (
            <li key={id} className={i === 1 || i === 3 ? 'col-span-2' : ''}>
              <Link to={`/product/${id}`} className="group block h-full overflow-hidden rounded-2xl">
                <Img id={id} alt={byId.get(id)!.name} className="size-full object-cover transition duration-700 group-hover:scale-110" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Newsletter />
    </>
  )
}

function Heading({ id, title, note, to }: { id: string; title: string; note: string; to: string }) {
  return (
    <Reveal className="flex items-end justify-between gap-4">
      <div>
        <h2 id={id}>{title}</h2>
        <p className="mt-1 text-sm text-neutral-600">{note}</p>
      </div>
      <Link to={to} className="nav-link active shrink-0 py-1 text-sm font-semibold text-pink">View all</Link>
    </Reveal>
  )
}

function Feature({ id }: { id: string }) {
  const product = useStore().byId.get(id)!
  return (
    <Link to={`/product/${id}`} className="group relative block h-full min-h-105 overflow-hidden rounded-3xl">
      <Img id={id} alt={product.name} sizes="(min-width: 768px) 55vw, 100vw" className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105" />
      <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/95 p-4">
        <h3 className="group-hover:text-pink">{product.name}</h3>
        <Price product={product} />
      </div>
    </Link>
  )
}

function Newsletter() {
  const [done, setDone] = useState(false)
  const submit = (e: FormEvent) => { e.preventDefault(); setDone(true) }
  return (
    <section aria-labelledby="news" className="wrap mt-20">
      <div className="grid items-center gap-6 rounded-3xl bg-mist p-6 sm:p-10 md:grid-cols-2">
        <div>
          <h2 id="news">Newsletter</h2>
          <p className="mt-2">Hear about new pieces and seasonal collections.</p>
          <p className="mt-1 text-sm text-neutral-600">Demo form: nothing is sent or saved.</p>
        </div>
        {done ? <p role="status" className="note">Thank you. This is a demo, so your address was not stored.</p> : (
          <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
            <input type="email" required aria-label="Email address" placeholder="you@example.com" autoComplete="off" />
            <button type="submit" className="btn shrink-0">Subscribe</button>
          </form>
        )}
      </div>
    </section>
  )
}
