import { useState } from 'react'
import { imageOf, photosOf } from '../data/products'
import { pointerVars } from '../hooks/motion'
import Img from './Img'

/** Main photo with mouse-following zoom (tap to zoom on touch) and thumbnails when there are more photos. */
export default function Gallery({ id, name }: { id: string; name: string }) {
  const photos = photosOf(id)
  const [n, setN] = useState(1)
  const [zoom, setZoom] = useState(false)
  return (
    <div>
      <div {...pointerVars} className="tilt tilt-soft rounded-3xl">
        <button type="button" aria-pressed={zoom} aria-label={zoom ? 'Zoom out' : `Zoom in on ${name}`} onClick={() => setZoom(!zoom)}
          className={`zoom block aspect-4/5 w-full overflow-hidden rounded-3xl bg-mist ${zoom ? 'zoomed cursor-zoom-out' : 'cursor-zoom-in'}`}>
          <Img key={n} id={id} n={n} eager alt={`${name}, photo ${n} of ${photos.length}`} sizes="(min-width: 768px) 50vw, 100vw" className="fade size-full object-contain" />
        </button>
      </div>
      <p className="mt-2 text-xs text-neutral-600">Select the photo to zoom.</p>
      {photos.length > 1 && (
        <div className="mt-3 flex gap-3">
          {photos.map((p) => (
            <button key={p} type="button" aria-label={`Show photo ${p}`} aria-pressed={n === p} onClick={() => { setN(p); setZoom(false) }}
              className={`size-20 cursor-pointer overflow-hidden rounded-xl border-2 transition ${n === p ? 'scale-105 border-pink' : 'border-transparent opacity-70 hover:opacity-100'}`}>
              <img src={imageOf(id, p, true)} alt="" loading="lazy" className="size-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
