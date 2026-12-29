import { useEffect, useRef, useState } from 'react'
import '../styles/youtube.css'

export const YOUTUBE_URL = 'https://www.youtube.com/@CARACROCHET-l6w'

// Shorts from the shop's channel, chosen in December 2026. Add or swap IDs here.
const SHORTS: [string, string][] = [
  ['FIyTZaFTUps', 'Crochet cardigan stock'],
  ['PBTTvYa1vUY', 'Crochet butterfly cardigan'],
  ['q6O35RuE2J4', 'Crochet rose'],
  ['l7TtULphcOk', 'Crochet granny squares'],
  ['vpAWOtECkfA', 'Crochet jacket'],
  ['-p0Q4CbXqlI', 'Knitting a muffler'],
  ['tpLoWMIy0uU', 'Yarn stock'],
  ['HN4ZOTpmIQY', 'Happy Nabarati'],
]

/** YouTube only allows autoplay without sound. */
const embed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&playsinline=1&rel=0`

function Short({ id, title, playing }: { id: string; title: string; playing: boolean }) {
  const ref = useRef<HTMLLIElement>(null)
  const [onScreen, setOnScreen] = useState(false)
  // The player is only loaded while its card is on screen, so hidden videos use no data.
  useEffect(() => {
    const watch = new IntersectionObserver(([e]) => setOnScreen(e.intersectionRatio >= 0.6), { threshold: 0.6 })
    watch.observe(ref.current!)
    return () => watch.disconnect()
  }, [])
  return (
    <li ref={ref}>
      <div className="yt-frame">
        {playing && onScreen
          ? <iframe src={embed(id)} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
          : <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />}
      </div>
      <p>{title}</p>
    </li>
  )
}

export default function YouTubeShorts() {
  const list = useRef<HTMLUListElement>(null)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const scroll = (direction: number) => list.current!.scrollBy({ left: direction * list.current!.clientWidth * 0.8, behavior: 'smooth' })
  return (
    <section aria-labelledby="shorts" className="wrap mt-20">
      <div className="yt-head">
        <div>
          <h2 id="shorts">Watch Us on YouTube</h2>
          <p className="mt-1 text-sm text-neutral-600">Shorts from the CARA CROCHET channel. They play without sound; use the player to turn it on.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn-ghost" onClick={() => setPlaying(!playing)}>{playing ? 'Stop videos' : 'Play videos'}</button>
          <a className="btn" href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">Visit the channel</a>
        </div>
      </div>
      <ul ref={list} className="yt-rail">{SHORTS.map(([id, title]) => <Short key={id} id={id} title={title} playing={playing} />)}</ul>
      <div className="mt-3 flex justify-center gap-3">
        <button type="button" className="btn-ghost" onClick={() => scroll(-1)}>Previous</button>
        <button type="button" className="btn-ghost" onClick={() => scroll(1)}>Next</button>
      </div>
    </section>
  )
}
