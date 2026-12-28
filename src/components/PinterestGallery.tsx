import { useState } from 'react'
import Reveal from './Reveal'

// These pins are published by other Pinterest users, not by Cara Crochets.
const PINS = [
  { id: '1146025436469149316', title: 'Crochet rose bouquet video, published by Thomasallard' },
  { id: '1139481143255899125', title: 'Crochet flower curtain video, published by Honey Loop Studio' },
  { id: '1066930967986832113', title: 'Crochet floral wall hanging video, published by Princy Princy' },
  { id: '928374910701408771', title: 'Crochet bumblebee video, published by bundleartsvg' },
]

function Pin({ id, title }: { id: string; title: string }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className="rounded-[1.75rem] border border-neutral-200 bg-white p-2 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-pink/50 hover:shadow-xl hover:shadow-pink/15">
      <div className={`pin-frame rounded-3xl ${loaded ? '' : 'skeleton'}`}>
        {/* The sandbox leaves out pop-ups and top navigation, so clicks inside the embed cannot take
            visitors to Pinterest. Scripts and same-origin are what the player needs to run. */}
        <iframe
          src={`https://assets.pinterest.com/ext/embed.html?id=${id}`}
          title={title}
          loading="lazy"
          sandbox="allow-scripts allow-same-origin"
          allow="autoplay; encrypted-media; fullscreen"
          onLoad={() => setLoaded(true)}
          className="block w-full border-0"
        />
      </div>
    </div>
  )
}

export default function PinterestGallery() {
  return (
    <section aria-labelledby="videos" className="wrap mt-20">
      <Reveal className="text-center">
        <h2 id="videos">Watch Our Handmade Creations</h2>
        <p className="mt-2">A little inspiration, a lot of handmade love.</p>
        <p className="mt-1 text-sm text-neutral-600">Videos shared by their creators on Pinterest.</p>
      </Reveal>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        {PINS.map((pin, i) => (
          <li key={pin.id} className="mx-auto w-full max-w-sm">
            <Reveal delay={i * 100}><Pin {...pin} /></Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
