import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../state/store'
import Img from './Img'
import '../styles/instagram.css'

export const INSTAGRAM_URL = 'https://www.instagram.com/sandhya.behera744'
export const INSTAGRAM_HANDLE = '@sandhya.behera744'

// Videos and photos saved into src/assets/instagram appear here by file name, with no code change.
const MEDIA = Object.entries(import.meta.glob<string>('../assets/instagram/*.{mp4,webm,jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' }))
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, url]) => url)
/** Shown, clearly labelled, until real posts are added. */
const STAND_INS = ['lily', 'butterfly-cardigan-women', 'calla-lily', 'flower-mate', 'sunflower-stem', 'white-flower-cardigan', 'turquoise-daisy-cardigan', 'red-rose']

export default function InstagramGallery() {
  const { byId } = useStore()
  const list = useRef<HTMLUListElement>(null)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  // Videos play only while on screen and not paused.
  useEffect(() => {
    const videos = [...(list.current?.querySelectorAll('video') ?? [])]
    if (paused) { videos.forEach((v) => v.pause()); return }
    const watch = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
      const video = target as HTMLVideoElement
      if (isIntersecting) video.play().catch(() => {})
      else video.pause()
    }), { threshold: 0.25 })
    videos.forEach((v) => watch.observe(v))
    return () => watch.disconnect()
  }, [paused])

  return (
    <section aria-labelledby="gallery" className="wrap mt-20">
      <div className="ig-head">
        <div>
          <h2 id="gallery">Instagram Gallery</h2>
          <p className="mt-1 text-sm text-neutral-600">{MEDIA.length ? `From ${INSTAGRAM_HANDLE}.` : 'Preview using product photos. Instagram posts have not been added yet.'}</p>
        </div>
        <div className="flex gap-3">
          <button type="button" className="btn-ghost" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button>
          <a className="btn" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Follow {INSTAGRAM_HANDLE}</a>
        </div>
      </div>
      <ul ref={list} className={`ig-grid ${paused ? 'is-paused' : ''}`}>
        {MEDIA.length
          ? MEDIA.map((url, i) => (
            <li key={url}>
              {/\.(mp4|webm)$/i.test(url)
                ? <video src={url} muted loop playsInline preload="metadata" aria-label={`Instagram video ${i + 1}`} />
                : <img src={url} alt={`Instagram photo ${i + 1}`} loading="lazy" />}
            </li>
          ))
          : STAND_INS.map((id) => <li key={id}><Link to={`/product/${id}`}><Img id={id} alt={byId.get(id)!.name} sizes="(min-width: 768px) 25vw, 50vw" /></Link></li>)}
      </ul>
    </section>
  )
}
